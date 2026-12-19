/**
 * FIRST HOUR — Router & Quick Exit
 * Handles screen navigation, back button, crisis override routing, and instant
 * offline-safe Quick Exit.
 */
(function (root) {
  'use strict';

  var VALID_SCREENS = ['start', 'crisis', 'plan', 'evidence', 'help', 'privacy'];

  function getState() {
    return root.FH.state.get();
  }

  /**
   * Navigate to a valid screen. When leaving crisis screen explicitly,
   * caller passes { exitCrisis: true }.
   */
  function go(screen, opts) {
    var options = opts || {};
    if (screen === 'chat') {
      screen = 'start';
    }
    if (VALID_SCREENS.indexOf(screen) === -1) {
      screen = 'start';
    }

    var state = getState();

    // Crisis override locks navigation until user explicitly confirms safe return
    if (state.crisis.active && screen !== 'crisis' && !options.exitCrisis) {
      return;
    }

    if (screen !== state.screen && state.screen !== 'crisis') {
      state.previousScreen = state.screen;
    }

    if (options.situationId) {
      state.situationId = options.situationId;
      state.hasSelectedSituation = true;
    }

    if (options.exitCrisis) {
      state.crisis.active = false;
      state.crisis.categories = [];
      state.crisis.severity = 'none';
      state.crisis.fromChat = false;
    }

    state.screen = screen;
    state.confirmingClear = false;
    if (screen !== 'start') {
      state.breathingActive = false;
    }

    root.FH.state.notify();

    // Scroll to top and focus main landmark for keyboard/screen reader clarity
    if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    var mainEl = typeof document !== 'undefined' ? document.getElementById('main-content') : null;
    if (mainEl && typeof mainEl.focus === 'function') {
      mainEl.focus({ preventScroll: true });
    }

    // Screen-reader announcement
    var srEl = typeof document !== 'undefined' ? document.getElementById('sr-announcer') : null;
    if (srEl && root.FH.i18n) {
      var labelKey = screen === 'crisis' ? 'crisis.title' : ('nav.' + screen);
      srEl.textContent = root.FH.i18n.t(labelKey);
    }
  }

  /**
   * Immediately switch to the Crisis Override screen regardless of current view.
   */
  function triggerCrisis(safetyResult, fromChat) {
    var state = getState();
    if (state.screen !== 'crisis') {
      state.crisis.fromScreen = state.screen;
    }
    state.crisis.active = true;
    state.crisis.categories = (safetyResult && safetyResult.categories) ? safetyResult.categories.slice() : ['self_harm'];
    state.crisis.severity = (safetyResult && safetyResult.severity) || 'critical';
    state.crisis.fromChat = Boolean(fromChat);
    state.screen = 'crisis';
    state.chatTyping = false;
    state.breathingActive = false;

    root.FH.state.notify();

    if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    var mainEl = typeof document !== 'undefined' ? document.getElementById('main-content') : null;
    if (mainEl && typeof mainEl.focus === 'function') {
      mainEl.focus({ preventScroll: true });
    }
  }

  function back() {
    var state = getState();
    if (state.screen === 'crisis') {
      var dest = state.crisis.fromScreen || 'start';
      if (dest === 'crisis') dest = 'start';
      go(dest, { exitCrisis: true });
      return;
    }
    var target = state.previousScreen && state.previousScreen !== state.screen ? state.previousScreen : 'start';
    go(target);
  }

  /**
   * Instant Quick Exit:
   * 1. Wipes all in-memory state and localStorage.
   * 2. Clears main app DOM so no sensitive content remains visible or searchable in DOM.
   * 3. Replaces page title & history entry with neutral marker.
   * 4. If config.quickExitUrl is set by a deployer, redirects there; otherwise
   *    displays the built-in offline-safe neutral Study Notes cover screen.
   */
  function quickExit() {
    var t = root.FH.i18n ? root.FH.i18n.t : function (k) { return k; };
    var config = root.FH.config || {};
    var neutralCopy = {
      docTitle: t('meta.neutralTitle'),
      title: t('neutral.title'),
      subtitle: t('neutral.subtitle'),
      items: [t('neutral.item1'), t('neutral.item2'), t('neutral.item3'), t('neutral.item4')],
      note: t('neutral.note')
    };

    // Wipe app state + localStorage immediately
    root.FH.state.clearAll();

    // Clear URL hash/query without adding history entries
    try {
      if (typeof window !== 'undefined' && window.history && window.history.replaceState) {
        window.history.replaceState(null, neutralCopy.docTitle, window.location.pathname);
      }
    } catch (e) {
      // Ignore on restricted file:// origins
    }

    // Optional online redirect (empty by default so offline file:// works cleanly)
    if (config.quickExitUrl && typeof window !== 'undefined' && window.location) {
      try {
        window.location.replace(config.quickExitUrl);
        return;
      } catch (e) {
        // Fall through to offline neutral screen
      }
    }

    // Render offline-safe neutral cover screen and remove sensitive DOM
    if (typeof document !== 'undefined') {
      document.title = neutralCopy.docTitle;
      document.body.classList.remove('is-crisis');

      var idsToHide = ['site-header', 'mobile-nav', 'main-content', 'site-footer', 'toast-host', 'skip-link'];
      for (var i = 0; i < idsToHide.length; i++) {
        var el = document.getElementById(idsToHide[i]);
        if (el) {
          el.innerHTML = '';
          el.setAttribute('hidden', 'hidden');
        }
      }

      var neutral = document.getElementById('neutral-screen');
      if (neutral) {
        neutral.removeAttribute('hidden');
        neutral.innerHTML = '';

        var inner = document.createElement('div');
        inner.className = 'neutral-inner';

        var h1 = document.createElement('h1');
        h1.textContent = neutralCopy.title;
        inner.appendChild(h1);

        var sub = document.createElement('p');
        sub.textContent = neutralCopy.subtitle;
        inner.appendChild(sub);

        var ul = document.createElement('ul');
        ul.className = 'neutral-list';
        for (var j = 0; j < neutralCopy.items.length; j++) {
          var li = document.createElement('li');
          li.textContent = neutralCopy.items[j];
          ul.appendChild(li);
        }
        inner.appendChild(ul);

        var tip = document.createElement('p');
        tip.textContent = neutralCopy.note;
        inner.appendChild(tip);

        neutral.appendChild(inner);
      }
    }
  }

  var api = {
    VALID_SCREENS: VALID_SCREENS,
    go: go,
    back: back,
    triggerCrisis: triggerCrisis,
    quickExit: quickExit
  };

  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  root.FH = root.FH || {};
  root.FH.router = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));
