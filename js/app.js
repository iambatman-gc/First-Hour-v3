/**
 * FIRST HOUR — Main Entry Point
 * Wires rendering, theme toggle, language switch, navigation, safety checks,
 * homepage support chat, evidence export, inline breathing guide, Quick Exit,
 * and keyboard shortcuts together.
 */
(function (root) {
  'use strict';

  var toastTimer = null;
  var breathTimer = null;
  var lastEscTime = 0;

  function showToast(message) {
    var host = document.getElementById('toast-host');
    if (!host) return;
    host.innerHTML = '';
    var div = document.createElement('div');
    div.className = 'toast';
    div.setAttribute('role', 'status');
    div.textContent = message;
    host.appendChild(div);
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      host.innerHTML = '';
    }, 3200);
  }

  function stopBreathing() {
    if (breathTimer) {
      clearTimeout(breathTimer);
      breathTimer = null;
    }
  }

  function runBreathingCycle(step) {
    var state = root.FH.state.get();
    if (!state.breathingActive) {
      stopBreathing();
      return;
    }
    var circle = document.getElementById('breath-circle');
    var label = document.getElementById('breath-label');
    if (!circle || !label) {
      stopBreathing();
      return;
    }
    var t = root.FH.i18n.t;
    var phases = [
      { cls: 'is-inhale', text: t('start.breatheIn'), ms: 3800 },
      { cls: 'is-hold', text: t('start.breatheHold'), ms: 2000 },
      { cls: 'is-exhale', text: t('start.breatheOut'), ms: 4000 }
    ];
    var cycleIdx = Math.floor(step / phases.length);
    if (cycleIdx >= 3) {
      circle.className = 'breath-circle';
      circle.textContent = '✓';
      label.textContent = t('start.breatheDone');
      stopBreathing();
      return;
    }
    var phase = phases[step % phases.length];
    circle.className = 'breath-circle ' + phase.cls;
    circle.textContent = String(cycleIdx + 1) + '/3';
    label.textContent = phase.text;
    breathTimer = setTimeout(function () {
      runBreathingCycle(step + 1);
    }, phase.ms);
  }

  function ensureChatGreeting() {
    var state = root.FH.state.get();
    if (state.chatMessages.length === 0) {
      var greeting = root.FH.i18n.pick(root.FH.flows.greeting);
      state.chatMessages.push({
        id: 'welcome',
        role: 'assistant',
        text: greeting,
        actions: []
      });
    }
  }

  function updateHeaderAndFooter(state) {
    var t = root.FH.i18n.t;
    root.FH.i18n.applyDocumentLang(state.lang);
    root.FH.state.applyDocumentTheme(state.theme);
    document.title = t('meta.pageTitle');
    document.body.classList.toggle('is-crisis', state.screen === 'crisis');

    var skip = document.getElementById('skip-link');
    if (skip) skip.textContent = t('meta.skipLink');

    var themeBtn = document.getElementById('theme-toggle-btn');
    if (themeBtn) {
      var isDark = state.theme === 'dark';
      themeBtn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
      themeBtn.setAttribute('aria-label', isDark ? t('theme.toLight') : t('theme.toDark'));
      themeBtn.setAttribute('title', isDark ? t('theme.toLight') : t('theme.toDark'));
    }

    var exitBtn = document.getElementById('quick-exit-btn');
    var exitLabel = document.getElementById('quick-exit-label');
    if (exitLabel) exitLabel.textContent = t('actions.quickExit');
    if (exitBtn) exitBtn.setAttribute('aria-label', t('actions.quickExitAria'));

    var langGroup = document.getElementById('lang-switch');
    if (langGroup) {
      langGroup.setAttribute('aria-label', t('meta.langLabel'));
      var langBtns = langGroup.querySelectorAll('.lang-btn');
      for (var i = 0; i < langBtns.length; i++) {
        var btnLang = langBtns[i].getAttribute('data-lang');
        langBtns[i].setAttribute('aria-pressed', btnLang === state.lang ? 'true' : 'false');
      }
    }

    var desktopNav = document.getElementById('desktop-nav');
    if (desktopNav) {
      desktopNav.innerHTML = root.FH.ui.renderNavItems(state.screen, state.screen === 'crisis', false);
    }
    var mobileNav = document.getElementById('mobile-nav');
    if (mobileNav) {
      mobileNav.innerHTML = root.FH.ui.renderNavItems(state.screen, state.screen === 'crisis', true);
    }
    var footer = document.getElementById('site-footer');
    if (footer) {
      footer.innerHTML = root.FH.ui.renderFooter();
    }
  }

  function render() {
    var state = root.FH.state.get();
    if (state.screen === 'start') {
      ensureChatGreeting();
    }

    updateHeaderAndFooter(state);

    var main = document.getElementById('main-content');
    if (!main) return;

    var renderer = root.FH.ui.screens[state.screen] || root.FH.ui.screens.start;
    main.innerHTML = renderer(state);

    if (state.screen === 'start' && state.breathingActive && !breathTimer) {
      runBreathingCycle(0);
    } else if (!state.breathingActive) {
      stopBreathing();
    }
  }

  /**
   * Handle sending a chat message.
   * SAFETY RULE: safety.evaluateMessage runs FIRST before any demo/live response.
   */
  function handleChatSend(rawText) {
    var state = root.FH.state.get();
    var t = root.FH.i18n.t;
    var text = String(rawText || '').trim();
    if (!text) {
      state.chatError = t('chat.emptyError');
      render();
      var inp = document.getElementById('chat-input');
      if (inp) inp.focus();
      return;
    }

    state.chatError = '';
    state.chatDraft = '';

    // Immediate synchronous safety check BEFORE adding message to chat flow
    var preCheck = root.FH.safety.evaluateMessage(text);
    if (preCheck.isCrisis) {
      showToast(t('chat.crisisRedirectNotice'));
      root.FH.router.triggerCrisis(preCheck, true);
      return;
    }

    state.chatMessages.push({
      id: 'u-' + Date.now(),
      role: 'user',
      text: text
    });
    state.chatTyping = true;
    render();

    root.FH.ai.sendMessage(text, state.chatMessages, state.lang).then(function (reply) {
      if (reply && reply.isCrisis) {
        showToast(t('chat.crisisRedirectNotice'));
        root.FH.router.triggerCrisis(reply.safetyResult, true);
        return;
      }
      state.chatTyping = false;
      state.chatMessages.push({
        id: 'a-' + Date.now(),
        role: 'assistant',
        text: reply.text,
        actions: reply.actions || [],
        fallbackNote: reply.usedFallback ? reply.fallbackNote : ''
      });
      render();
    });
  }

  function updateEvidencePreviewInPlace() {
    var state = root.FH.state.get();
    var items = (root.FH.situationsData && root.FH.situationsData.evidenceItems) || [];
    var doneCount = 0;
    for (var i = 0; i < items.length; i++) {
      if (state.evidenceChecks[items[i].id]) doneCount += 1;
    }

    var progText = document.getElementById('ev-progress-text');
    if (progText) progText.textContent = doneCount + ' / ' + items.length;
    var progBar = document.getElementById('ev-progress-bar');
    if (progBar) {
      progBar.max = items.length || 1;
      progBar.value = doneCount;
    }

    var preview = document.getElementById('ev-preview');
    if (preview) {
      preview.textContent = root.FH.evidence.buildSummaryText(state, state.lang);
    }
  }

  function bindEvents() {
    var stateApi = root.FH.state;
    var router = root.FH.router;

    // Click delegation
    document.addEventListener('click', function (ev) {
      var target = ev.target;
      if (!target || !target.closest) return;

      // Quick exit
      if (target.closest('#quick-exit-btn')) {
        stopBreathing();
        router.quickExit();
        return;
      }

      // Dark / Light theme toggle
      if (target.closest('#theme-toggle-btn')) {
        stateApi.toggleTheme();
        return;
      }

      // Language switch
      var langBtn = target.closest('.lang-btn');
      if (langBtn) {
        var newLang = langBtn.getAttribute('data-lang');
        if (newLang && newLang !== stateApi.get().lang) {
          var st = stateApi.get();
          if (st.chatMessages.length === 1 && st.chatMessages[0].id === 'welcome') {
            st.chatMessages = [];
          }
          stateApi.setLang(newLang);
        }
        return;
      }

      // Smooth scroll jump button (e.g. "Your situation" -> #situation-section)
      var scrollBtn = target.closest('[data-scroll]');
      if (scrollBtn) {
        ev.preventDefault();
        var secId = scrollBtn.getAttribute('data-scroll');
        var sec = document.getElementById(secId);
        if (sec && typeof sec.scrollIntoView === 'function') {
          var reduceMotion = false;
          try {
            reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          } catch (e) {}
          sec.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
        }
        return;
      }

      // Navigation buttons
      var navBtn = target.closest('[data-nav]');
      if (navBtn) {
        var dest = navBtn.getAttribute('data-nav');
        var sitTarget = navBtn.getAttribute('data-situation-target');
        router.go(dest, sitTarget ? { situationId: sitTarget } : undefined);
        return;
      }

      // Situation cards / top action-plan pills
      var sitBtn = target.closest('[data-situation]');
      if (sitBtn) {
        var sitId = sitBtn.getAttribute('data-situation');
        router.go('plan', { situationId: sitId });
        return;
      }

      // Help directory category filter pills
      var filterBtn = target.closest('[data-help-filter]');
      if (filterBtn) {
        var fId = filterBtn.getAttribute('data-help-filter');
        stateApi.get().helpFilter = fId;
        var allTabs = document.querySelectorAll('[data-help-filter]');
        for (var i = 0; i < allTabs.length; i++) {
          allTabs[i].setAttribute('aria-pressed', allTabs[i].getAttribute('data-help-filter') === fId ? 'true' : 'false');
        }
        var resultsEl = document.getElementById('helpline-results');
        if (resultsEl) {
          resultsEl.innerHTML = root.FH.ui.renderFilteredHelplines(stateApi.get());
        }
        return;
      }

      // Chat quick starter pills
      var promptBtn = target.closest('[data-prompt]');
      if (promptBtn) {
        handleChatSend(promptBtn.getAttribute('data-prompt'));
        return;
      }

      // Named actions
      var actionBtn = target.closest('[data-action]');
      if (actionBtn) {
        var act = actionBtn.getAttribute('data-action');
        var stNow = stateApi.get();
        var t = root.FH.i18n.t;

        if (act === 'toggle-breathe') {
          stNow.breathingActive = !stNow.breathingActive;
          if (!stNow.breathingActive) stopBreathing();
          render();
        } else if (act === 'exit-crisis') {
          router.back();
        } else if (act === 'reset-chat') {
          stNow.chatMessages = [];
          stNow.chatTyping = false;
          stNow.chatError = '';
          stNow.chatDraft = '';
          ensureChatGreeting();
          showToast(t('chat.resetToast'));
          render();
        } else if (act === 'download-summary') {
          var summaryTxt = root.FH.evidence.buildSummaryText(stNow, stNow.lang);
          var ok = root.FH.evidence.downloadSummaryTxt(summaryTxt);
          showToast(ok ? t('evidence.downloadedToast') : t('evidence.copyErrorToast'));
        } else if (act === 'copy-summary') {
          var copyTxt = root.FH.evidence.buildSummaryText(stNow, stNow.lang);
          root.FH.evidence.copyText(copyTxt, function (copied) {
            showToast(copied ? t('evidence.copiedToast') : t('evidence.copyErrorToast'));
          });
        } else if (act === 'print-summary') {
          showToast(t('evidence.printToast'));
          if (typeof window.print === 'function') {
            window.print();
          }
        } else if (act === 'ask-clear') {
          stNow.confirmingClear = true;
          render();
        } else if (act === 'cancel-clear') {
          stNow.confirmingClear = false;
          render();
        } else if (act === 'confirm-clear') {
          stopBreathing();
          stateApi.clearAll();
          showToast(t('privacy.clearedToast'));
        } else if (act === 'go-clear') {
          if (!stNow.crisis.active) {
            stNow.confirmingClear = true;
            router.go('privacy');
          }
        }
      }
    });

    // Input delegation (live updates without losing focus)
    document.addEventListener('input', function (ev) {
      var target = ev.target;
      if (!target) return;
      var st = stateApi.get();

      if (target.id === 'chat-input') {
        st.chatDraft = target.value;
        return;
      }

      if (target.id === 'help-search-input') {
        st.helpSearch = target.value;
        var resultsEl = document.getElementById('helpline-results');
        if (resultsEl) {
          resultsEl.innerHTML = root.FH.ui.renderFilteredHelplines(st);
        }
        return;
      }

      var noteKey = target.getAttribute && target.getAttribute('data-ev-note');
      if (noteKey) {
        st.evidenceNotes[noteKey] = target.value;
        updateEvidencePreviewInPlace();
        return;
      }
    });

    // Evidence checkbox delegation
    document.addEventListener('change', function (ev) {
      var target = ev.target;
      if (!target) return;
      var evId = target.getAttribute && target.getAttribute('data-ev-check');
      if (evId) {
        var st = stateApi.get();
        st.evidenceChecks[evId] = Boolean(target.checked);
        var row = document.querySelector('[data-ev-row="' + evId + '"]');
        if (row) {
          row.classList.toggle('is-done', Boolean(target.checked));
        }
        updateEvidencePreviewInPlace();
      }
    });

    // Form submit delegation
    document.addEventListener('submit', function (ev) {
      var form = ev.target;
      if (!form) return;

      if (form.id === 'chat-form') {
        ev.preventDefault();
        var chatInput = document.getElementById('chat-input');
        var msg = chatInput ? chatInput.value : '';
        if (chatInput) chatInput.value = '';
        handleChatSend(msg);
      }
    });

    // Keyboard ergonomics:
    //   - Enter (without Shift) sends chat message
    //   - Single Escape cancels inline clear confirmation
    //   - Double Escape within 650ms triggers discreet Quick Exit
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter' && !ev.shiftKey && ev.target && ev.target.id === 'chat-input') {
        ev.preventDefault();
        var val = ev.target.value;
        ev.target.value = '';
        handleChatSend(val);
        return;
      }

      if (ev.key === 'Escape') {
        var st = stateApi.get();
        if (st.confirmingClear) {
          st.confirmingClear = false;
          render();
          return;
        }
        var now = Date.now();
        if (now - lastEscTime < 650) {
          stopBreathing();
          router.quickExit();
        } else {
          lastEscTime = now;
        }
      }
    });
  }

  function init() {
    root.FH.state.subscribe(render);
    bindEvents();
    render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));
