/**
 * FIRST HOUR — UI Rendering Helpers & Screen Templates (Victim-First Redesign)
 *
 * Security: ALL user-entered text and dynamic strings pass through escapeHtml()
 * before being inserted into HTML templates. Icons are rendered inline as local
 * SVG markup so zero external fetches happen on file://.
 */
(function (root) {
  'use strict';

  var ICONS = {
    'arrow-left': '<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>',
    'arrow-right': '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
    'image': '<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>',
    'alert': '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    'message': '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    'user-x': '<path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="18" y1="8" x2="23" y2="13"/><line x1="23" y1="8" x2="18" y2="13"/>',
    'lock': '<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    'help': '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    'check': '<polyline points="20 6 9 17 4 12"/>',
    'x-circle': '<circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>',
    'phone': '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
    'download': '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
    'printer': '<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
    'copy': '<rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    'external': '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',
    'clock': '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    'trash': '<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/>',
    'info': '<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>',
    'wind': '<path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2"/>',
    'rotate-ccw': '<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>',
    'arrow-down': '<line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/>'
  };

  function icon(name, extraClass) {
    var body = ICONS[name] || ICONS.info;
    var cls = 'icon' + (extraClass ? ' ' + extraClass : '');
    return '<svg class="' + cls + '" viewBox="0 0 24 24" aria-hidden="true">' + body + '</svg>';
  }

  function escapeHtml(value) {
    return String(value === null || value === undefined ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function t(key) {
    return root.FH.i18n.t(key);
  }

  function pick(obj) {
    return root.FH.i18n.pick(obj);
  }

  function getSituation(id) {
    var list = (root.FH.situationsData && root.FH.situationsData.situations) || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
    }
    return list[0] || null;
  }

  function getCategoryLabel(category) {
    switch (category) {
      case 'authority': return t('help.filterAuthority');
      case 'support': return t('help.filterSupport');
      case 'child': return t('help.filterChild');
      case 'mental_health': return t('help.filterMental');
      case 'removal': return t('help.filterRemoval');
      case 'platform': return t('help.filterPlatform');
      default: return t('help.filterAll');
    }
  }

  function renderHelplineCard(entry, isPriority) {
    var name = escapeHtml(pick(entry.name));
    var summary = escapeHtml(pick(entry.summary));
    var catLabel = escapeHtml(getCategoryLabel(entry.category));
    var countryLabel = entry.country === 'PK' ? 'Pakistan' : 'Global';
    var checkedVal = entry.lastChecked ? escapeHtml(entry.lastChecked) : escapeHtml(t('help.notCheckedYet'));
    var statusText = entry.verified ? escapeHtml(t('help.verifiedTag')) : escapeHtml(t('help.unverifiedTag'));

    var contactBlock = '';
    if (entry.phone) {
      var safeTel = escapeHtml(entry.phone.replace(/[^\d+]/g, ''));
      contactBlock += '<a class="helpline-phone" href="tel:' + safeTel + '">' + escapeHtml(entry.phone) + '</a>';
    } else {
      contactBlock += '<p class="field-hint">' + escapeHtml(t('help.phoneMissingNote')) + '</p>';
    }

    var metaParts = [catLabel, countryLabel];
    if (entry.hours) metaParts.push(escapeHtml(entry.hours));
    if (entry.languages) metaParts.push(escapeHtml(entry.languages));

    var actionsHtml = '';
    if (entry.phone) {
      var telHref = escapeHtml(entry.phone.replace(/[^\d+]/g, ''));
      actionsHtml += '<a class="btn ' + (isPriority ? 'btn-crisis' : 'btn-primary') + '" href="tel:' + telHref + '">' +
        icon('phone') + '<span>' + escapeHtml(t('actions.callNow')) + ' ' + escapeHtml(entry.phone) + '</span></a>';
    }
    if (entry.url && /^https?:\/\//i.test(entry.url)) {
      actionsHtml += '<a class="btn btn-secondary" href="' + escapeHtml(entry.url) + '" target="_blank" rel="noopener noreferrer">' +
        '<span>' + escapeHtml(t('actions.visitSite')) + '</span>' + icon('external') + '</a>';
    }

    return '' +
      '<article class="surface-card helpline-card' + (isPriority ? ' helpline-card--priority' : '') + '">' +
        '<div>' +
          '<div class="meta-row">' + metaParts.join(' <span class="meta-sep" aria-hidden="true">·</span> ') + '</div>' +
          '<h3 class="helpline-name">' + name + '</h3>' +
        '</div>' +
        '<p class="helpline-desc">' + summary + '</p>' +
        contactBlock +
        (actionsHtml ? '<div class="helpline-actions">' + actionsHtml + '</div>' : '') +
        '<div class="unverified-note">' +
          statusText + ' <span aria-hidden="true">·</span> ' +
          escapeHtml(t('help.lastCheckedLabel')) + ': ' + checkedVal +
        '</div>' +
      '</article>';
  }

  function renderFilteredHelplines(state) {
    var list = root.FH.helplines || [];
    var filter = state.helpFilter || 'all';
    var q = (state.helpSearch || '').trim().toLowerCase();

    var matches = [];
    for (var i = 0; i < list.length; i++) {
      var item = list[i];
      if (filter !== 'all' && item.category !== filter) continue;
      if (q) {
        var hay = [
          pick(item.name),
          pick(item.summary),
          item.phone || '',
          item.category || '',
          item.country || '',
          item.id || ''
        ].join(' ').toLowerCase();
        if (hay.indexOf(q) === -1) continue;
      }
      matches.push(item);
    }

    if (matches.length === 0) {
      return '' +
        '<div class="empty-state">' +
          '<h3>' + escapeHtml(t('help.emptyTitle')) + '</h3>' +
          '<p>' + escapeHtml(t('help.emptyBody')) + '</p>' +
        '</div>';
    }

    var cards = [];
    for (var j = 0; j < matches.length; j++) {
      cards.push(renderHelplineCard(matches[j], false));
    }
    return '<div class="helpline-grid">' + cards.join('') + '</div>';
  }

  /* ---------- Screen A: Homepage = Support Chat First + Compact 2-Row Situation Grid ---------- */
  function renderStartScreen(state) {
    var config = root.FH.config || {};
    var isLive = config.assistantMode === 'live';
    var prompts = (root.FH.flows && pick(root.FH.flows.quickPrompts)) || [];
    var situations = (root.FH.situationsData && root.FH.situationsData.situations) || [];

    // Inline breathing panel expands right above the chat box when toggled
    var breathPanel = state.breathingActive
      ? '<div class="breath-box" id="breath-panel" aria-live="polite">' +
          '<div class="breath-left">' +
            '<div class="breath-circle" id="breath-circle">1/3</div>' +
            '<p id="breath-label" class="breath-label">' + escapeHtml(t('start.breatheIn')) + '</p>' +
          '</div>' +
          '<button type="button" class="btn btn-quiet" data-action="toggle-breathe">' + escapeHtml(t('actions.breatheStop')) + '</button>' +
        '</div>'
      : '';

    var msgsHtml = state.chatMessages.map(function (m) {
      var isUser = m.role === 'user';
      var actionsHtml = '';
      if (!isUser && Array.isArray(m.actions) && m.actions.length > 0) {
        actionsHtml = '<div class="chat-actions-row">' + m.actions.map(function (act) {
          var sitAttr = act.situation ? ' data-situation-target="' + escapeHtml(act.situation) + '"' : '';
          return '<button type="button" class="chat-link-btn" data-nav="' + escapeHtml(act.target) + '"' + sitAttr + '>' +
            escapeHtml(act.label) + '</button>';
        }).join('') + '</div>';
      }
      var fallbackNote = m.fallbackNote
        ? '<p class="field-hint">' + escapeHtml(m.fallbackNote) + '</p>'
        : '';

      return '' +
        '<div class="chat-msg ' + (isUser ? 'chat-msg--user' : 'chat-msg--assistant') + '">' +
          '<span class="chat-author">' + escapeHtml(isUser ? t('chat.youLabel') : t('chat.guideLabel')) + '</span>' +
          '<div class="chat-bubble">' + escapeHtml(m.text) + '</div>' +
          fallbackNote +
          actionsHtml +
        '</div>';
    }).join('');

    var typingHtml = state.chatTyping
      ? '<div class="chat-msg chat-msg--assistant"><span class="chat-typing">' + escapeHtml(t('chat.typing')) + '</span></div>'
      : '';

    var promptPills = prompts.map(function (p) {
      return '<button type="button" class="prompt-pill" data-prompt="' + escapeHtml(p) + '">' + escapeHtml(p) + '</button>';
    }).join('');

    var situationCardsHtml = situations.map(function (s) {
      return '' +
        '<button type="button" class="situation-card-compact" data-situation="' + escapeHtml(s.id) + '">' +
          '<span class="situation-card-left">' +
            '<span class="situation-card-icon">' + icon(s.icon) + '</span>' +
            '<span class="situation-card-title">' + escapeHtml(pick(s.title)) + '</span>' +
          '</span>' +
          '<span class="situation-card-arrow">' + icon('arrow-right') + '</span>' +
        '</button>';
    }).join('');

    return '' +
      '<section class="screen" aria-labelledby="home-greeting">' +
        '<div class="home-hero-center">' +
          '<h1 class="home-greeting" id="home-greeting">' + escapeHtml(t('start.greeting')) + '</h1>' +
          '<p class="chat-disclaimer-inline">' + escapeHtml(t('chat.disclaimerOnce')) + '</p>' +
          '<div class="home-actions-center">' +
            '<button type="button" class="btn btn-quiet" data-action="toggle-breathe" aria-expanded="' + (state.breathingActive ? 'true' : 'false') + '">' +
              icon('wind') + '<span>' + escapeHtml(state.breathingActive ? t('actions.breatheStop') : t('actions.breatheStart')) + '</span>' +
            '</button>' +
            '<button type="button" class="btn btn-secondary" data-scroll="situation-section">' +
              '<span>' + escapeHtml(t('actions.yourSituation')) + '</span>' + icon('arrow-down') +
            '</button>' +
          '</div>' +
        '</div>' +

        breathPanel +

        '<div class="surface-card chat-shell">' +
          '<div class="chat-header-bar">' +
            '<span class="meta-row">' + escapeHtml(isLive ? t('chat.modeLiveLabel') : t('chat.modeDemoLabel')) + '</span>' +
            '<button type="button" class="chat-reset-link" data-action="reset-chat">' +
              icon('rotate-ccw') + '<span>' + escapeHtml(t('actions.resetChat')) + '</span>' +
            '</button>' +
          '</div>' +

          '<div class="chat-messages" id="chat-messages" role="log" aria-live="polite" aria-relevant="additions">' +
            msgsHtml +
            typingHtml +
          '</div>' +

          '<form id="chat-form" class="chat-composer" novalidate>' +
            '<div class="composer-box">' +
              '<label for="chat-input" class="sr-only">' + escapeHtml(t('chat.inputLabel')) + '</label>' +
              '<textarea id="chat-input" class="composer-input" rows="1" placeholder="' + escapeHtml(t('chat.inputPlaceholder')) + '">' + escapeHtml(state.chatDraft || '') + '</textarea>' +
              '<button type="submit" class="composer-send-pill">' + escapeHtml(t('actions.send')) + '</button>' +
            '</div>' +
            (state.chatError ? '<p class="field-hint text-crisis">' + escapeHtml(state.chatError) + '</p>' : '') +
          '</form>' +

          '<div class="chat-prompts" role="group" aria-label="Quick starters">' + promptPills + '</div>' +
        '</div>' +

        '<section id="situation-section" aria-labelledby="browse-title">' +
          '<div class="situation-section-head">' +
            '<h2 class="section-heading" id="browse-title">' + escapeHtml(t('start.browseHeading')) + '</h2>' +
            '<span class="section-sub">' + escapeHtml(t('start.browseSub')) + '</span>' +
          '</div>' +
          '<div class="situation-grid-compact">' + situationCardsHtml + '</div>' +
        '</section>' +
      '</section>';
  }

  /* ---------- Screen B: Crisis Override ---------- */
  function renderCrisisScreen(state) {
    var cats = (state.crisis && state.crisis.categories) || [];
    var reasonLines = [];
    if (cats.indexOf('self_harm') !== -1) reasonLines.push(t('crisis.reasonSelfHarm'));
    if (cats.indexOf('immediate_danger') !== -1) reasonLines.push(t('crisis.reasonDanger'));
    if (cats.indexOf('minor_under_18') !== -1) reasonLines.push(t('crisis.reasonMinor'));
    if (reasonLines.length === 0) reasonLines.push(t('crisis.lead'));

    var all = root.FH.helplines || [];
    var priorityIds = [];
    if (cats.indexOf('minor_under_18') !== -1) priorityIds.push('madadgaar-1098', 'take-it-down');
    if (cats.indexOf('self_harm') !== -1) priorityIds.push('umang-mental-health');
    priorityIds.push('fia-cybercrime', 'drf-helpline');
    if (priorityIds.indexOf('madadgaar-1098') === -1) priorityIds.push('madadgaar-1098');
    if (priorityIds.indexOf('umang-mental-health') === -1) priorityIds.push('umang-mental-health');

    var picked = [];
    var seen = {};
    for (var i = 0; i < priorityIds.length; i++) {
      for (var j = 0; j < all.length; j++) {
        if (all[j].id === priorityIds[i] && !seen[all[j].id]) {
          seen[all[j].id] = true;
          picked.push(all[j]);
        }
      }
    }

    var cardsHtml = picked.map(function (entry) {
      return renderHelplineCard(entry, true);
    }).join('');

    return '' +
      '<section class="screen" role="alert" aria-live="assertive" aria-labelledby="crisis-title">' +
        '<div class="crisis-banner">' +
          '<p class="crisis-kicker">' + escapeHtml(t('crisis.kicker')) + '</p>' +
          '<h1 class="crisis-title" id="crisis-title">' + escapeHtml(t('crisis.title')) + '</h1>' +
          '<p class="crisis-lead">' + escapeHtml(t('crisis.lead')) + '</p>' +
          reasonLines.map(function (line) {
            return '<p class="step-body">' + escapeHtml(line) + '</p>';
          }).join('') +
          '<div class="crisis-steps">' +
            '<div class="crisis-step"><strong>' + escapeHtml(t('crisis.step1Title')) + '</strong>' + escapeHtml(t('crisis.step1Text')) + '</div>' +
            '<div class="crisis-step"><strong>' + escapeHtml(t('crisis.step2Title')) + '</strong>' + escapeHtml(t('crisis.step2Text')) + '</div>' +
            '<div class="crisis-step"><strong>' + escapeHtml(t('crisis.step3Title')) + '</strong>' + escapeHtml(t('crisis.step3Text')) + '</div>' +
          '</div>' +
        '</div>' +

        '<div class="notice-bar notice-bar--slim">' +
          icon('alert') +
          '<span>' + escapeHtml(t('help.unverifiedBanner')) + '</span>' +
        '</div>' +

        '<section aria-labelledby="crisis-help-heading">' +
          '<h2 class="section-heading" id="crisis-help-heading">' + escapeHtml(t('crisis.helplinesHeading')) + '</h2>' +
          '<div class="crisis-help-grid mt-3">' + cardsHtml + '</div>' +
        '</section>' +

        '<div class="surface-card">' +
          '<p class="field-hint mb-3">' + escapeHtml(t('crisis.safeReturnNote')) + '</p>' +
          '<button type="button" class="btn btn-secondary" data-action="exit-crisis">' +
            icon('arrow-left') + '<span>' + escapeHtml(t('actions.returnSafe')) + '</span>' +
          '</button>' +
        '</div>' +
      '</section>';
  }

  /* ---------- Screen C: Action Plan (Top Pill Selector + Punchy Bullets + 2 Bottom Buttons) ---------- */
  function renderPlanScreen(state) {
    var situations = (root.FH.situationsData && root.FH.situationsData.situations) || [];
    var active = getSituation(state.situationId);
    if (!active) return '';

    var pillRowHtml = situations.map(function (s) {
      var selected = s.id === active.id;
      return '<button type="button" class="filter-tab" data-situation="' + escapeHtml(s.id) + '" aria-pressed="' + (selected ? 'true' : 'false') + '">' +
        escapeHtml(pick(s.title)) + '</button>';
    }).join('');

    function renderStepList(items) {
      return '<ol class="step-list">' + items.map(function (step, idx) {
        return '<li class="step-item">' +
          '<span class="step-num" aria-hidden="true">' + (idx + 1) + '</span>' +
          '<div class="step-body"><strong>' + escapeHtml(step.title) + '</strong> ' + escapeHtml(step.text) + '</div>' +
        '</li>';
      }).join('') + '</ol>';
    }

    return '' +
      '<section class="screen" aria-labelledby="plan-title">' +
        '<div class="pill-scroll-row no-print" role="group" aria-label="' + escapeHtml(t('actions.switchSituation')) + '">' +
          pillRowHtml +
        '</div>' +

        '<div class="screen-header">' +
          '<h1 class="screen-title" id="plan-title">' + escapeHtml(pick(active.title)) + '</h1>' +
          '<p class="screen-lead">' + escapeHtml(pick(active.reassurance)) + '</p>' +
        '</div>' +

        '<div class="plan-columns">' +
          '<div class="surface-card plan-card--do">' +
            '<h2 class="plan-card-title">' + icon('check') + '<span>' + escapeHtml(t('plan.doNowTitle')) + '</span></h2>' +
            renderStepList(pick(active.doNow) || []) +
          '</div>' +
          '<div class="surface-card plan-card--dont">' +
            '<h2 class="plan-card-title">' + icon('x-circle') + '<span>' + escapeHtml(t('plan.doNotTitle')) + '</span></h2>' +
            renderStepList(pick(active.doNot) || []) +
          '</div>' +
        '</div>' +

        '<div class="plan-cta-pair no-print">' +
          '<button type="button" class="btn btn-primary" data-nav="evidence">' + icon('check') + '<span>' + escapeHtml(t('actions.openEvidence')) + '</span></button>' +
          '<button type="button" class="btn btn-secondary" data-nav="help">' + icon('phone') + '<span>' + escapeHtml(t('actions.openHelp')) + '</span></button>' +
        '</div>' +

        '<div class="surface-card">' +
          '<h2 class="plan-card-title">' + icon('clock') + '<span>' + escapeHtml(t('plan.within24Title')) + '</span></h2>' +
          renderStepList(pick(active.within24Hours) || []) +
        '</div>' +
      '</section>';
  }

  /* ---------- Screen D: Evidence Checklist & Live .txt Preview ---------- */
  function renderEvidenceScreen(state) {
    var items = (root.FH.situationsData && root.FH.situationsData.evidenceItems) || [];
    var checks = state.evidenceChecks || {};
    var doneCount = 0;
    for (var i = 0; i < items.length; i++) {
      if (checks[items[i].id]) doneCount += 1;
    }
    var summaryText = root.FH.evidence.buildSummaryText(state, state.lang);
    var notes = state.evidenceNotes || {};

    var listHtml = items.map(function (item) {
      var isDone = Boolean(checks[item.id]);
      return '' +
        '<div class="check-item' + (isDone ? ' is-done' : '') + '" data-ev-row="' + escapeHtml(item.id) + '">' +
          '<input type="checkbox" class="check-box" id="' + escapeHtml(item.id) + '" data-ev-check="' + escapeHtml(item.id) + '"' + (isDone ? ' checked' : '') + ' />' +
          '<div>' +
            '<label class="check-label" for="' + escapeHtml(item.id) + '">' + escapeHtml(pick(item.title)) + '</label>' +
            '<span class="check-desc">' + escapeHtml(pick(item.desc)) + '</span>' +
          '</div>' +
        '</div>';
    }).join('');

    return '' +
      '<section class="screen" aria-labelledby="ev-title">' +
        '<div class="screen-header">' +
          '<h1 class="screen-title" id="ev-title">' + escapeHtml(t('evidence.title')) + '</h1>' +
          '<p class="screen-lead">' + escapeHtml(t('evidence.lead')) + '</p>' +
        '</div>' +

        '<div class="evidence-layout">' +
          '<div class="stack-gap-5">' +
            '<div class="surface-card">' +
              '<div class="evidence-progress-header">' +
                '<h2 class="section-heading">' + escapeHtml(t('evidence.checklistHeading')) + '</h2>' +
                '<span class="meta-row tabular-nums" id="ev-progress-text">' + doneCount + ' / ' + items.length + '</span>' +
              '</div>' +
              '<progress class="progress-native" id="ev-progress-bar" max="' + items.length + '" value="' + doneCount + '" aria-label="' + escapeHtml(t('evidence.progressLabel')) + '"></progress>' +
              '<div class="mt-3">' + listHtml + '</div>' +
            '</div>' +

            '<div class="surface-card no-print">' +
              '<h2 class="section-heading">' + escapeHtml(t('evidence.notesHeading')) + '</h2>' +
              '<p class="field-hint mb-4">' + escapeHtml(t('evidence.notesPrivacy')) + '</p>' +
              '<div class="evidence-fields">' +
                '<div>' +
                  '<label class="field-label" for="ev-platform">' + escapeHtml(t('evidence.fieldPlatform')) + '</label>' +
                  '<input type="text" id="ev-platform" class="text-input" data-ev-note="platform" value="' + escapeHtml(notes.platform) + '" placeholder="' + escapeHtml(t('evidence.fieldPlatformPh')) + '" />' +
                '</div>' +
                '<div>' +
                  '<label class="field-label" for="ev-account">' + escapeHtml(t('evidence.fieldAccount')) + '</label>' +
                  '<input type="text" id="ev-account" class="text-input" data-ev-note="account" value="' + escapeHtml(notes.account) + '" placeholder="' + escapeHtml(t('evidence.fieldAccountPh')) + '" />' +
                '</div>' +
                '<div>' +
                  '<label class="field-label" for="ev-datetime">' + escapeHtml(t('evidence.fieldDateTime')) + '</label>' +
                  '<input type="text" id="ev-datetime" class="text-input" data-ev-note="dateTime" value="' + escapeHtml(notes.dateTime) + '" placeholder="' + escapeHtml(t('evidence.fieldDateTimePh')) + '" />' +
                '</div>' +
                '<div>' +
                  '<label class="field-label" for="ev-details">' + escapeHtml(t('evidence.fieldNotes')) + '</label>' +
                  '<textarea id="ev-details" class="text-area" data-ev-note="details" placeholder="' + escapeHtml(t('evidence.fieldNotesPh')) + '">' + escapeHtml(notes.details) + '</textarea>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +

          '<div class="surface-card">' +
            '<h2 class="section-heading">' + escapeHtml(t('evidence.exportHeading')) + '</h2>' +
            '<div class="notice-bar notice-bar--slim mt-3">' + icon('alert') + '<span>' + escapeHtml(t('evidence.exportSafetyWarning')) + '</span></div>' +
            '<pre class="export-preview" id="ev-preview">' + escapeHtml(summaryText) + '</pre>' +
            '<div class="export-actions">' +
              '<button type="button" class="btn btn-primary" data-action="download-summary">' + icon('download') + '<span>' + escapeHtml(t('actions.downloadTxt')) + '</span></button>' +
              '<button type="button" class="btn btn-secondary" data-action="copy-summary">' + icon('copy') + '<span>' + escapeHtml(t('actions.copySummary')) + '</span></button>' +
              '<button type="button" class="btn btn-secondary" data-action="print-summary">' + icon('printer') + '<span>' + escapeHtml(t('actions.printSummary')) + '</span></button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>';
  }

  /* ---------- Screen E: Report & Help Directory ---------- */
  function renderHelpScreen(state) {
    var filters = [
      { id: 'all', label: t('help.filterAll') },
      { id: 'authority', label: t('help.filterAuthority') },
      { id: 'support', label: t('help.filterSupport') },
      { id: 'child', label: t('help.filterChild') },
      { id: 'mental_health', label: t('help.filterMental') },
      { id: 'removal', label: t('help.filterRemoval') },
      { id: 'platform', label: t('help.filterPlatform') }
    ];

    var tabsHtml = filters.map(function (f) {
      var active = (state.helpFilter || 'all') === f.id;
      return '<button type="button" class="filter-tab" data-help-filter="' + escapeHtml(f.id) + '" aria-pressed="' + (active ? 'true' : 'false') + '">' +
        escapeHtml(f.label) + '</button>';
    }).join('');

    return '' +
      '<section class="screen" aria-labelledby="help-title">' +
        '<div class="screen-header">' +
          '<h1 class="screen-title" id="help-title">' + escapeHtml(t('help.title')) + '</h1>' +
          '<p class="screen-lead">' + escapeHtml(t('help.lead')) + '</p>' +
        '</div>' +

        '<div class="notice-bar notice-bar--slim">' +
          icon('info') +
          '<span>' + escapeHtml(t('help.unverifiedBanner')) + '</span>' +
        '</div>' +

        '<div class="directory-toolbar no-print">' +
          '<div class="filter-bar" role="group" aria-label="' + escapeHtml(t('help.title')) + '">' + tabsHtml + '</div>' +
          '<div class="directory-search w-full">' +
            '<label for="help-search-input" class="sr-only">' + escapeHtml(t('help.searchLabel')) + '</label>' +
            '<input type="search" id="help-search-input" class="text-input" value="' + escapeHtml(state.helpSearch) + '" placeholder="' + escapeHtml(t('help.searchPlaceholder')) + '" />' +
          '</div>' +
        '</div>' +

        '<div id="helpline-results">' + renderFilteredHelplines(state) + '</div>' +
      '</section>';
  }

  /* ---------- Screen F: Privacy & Clear Everything ---------- */
  function renderPrivacyScreen(state) {
    var confirmHtml = state.confirmingClear
      ? '<div class="confirm-panel" role="alertdialog" aria-labelledby="confirm-clear-title">' +
          '<strong id="confirm-clear-title">' + escapeHtml(t('privacy.clearConfirmTitle')) + '</strong>' +
          '<p class="field-hint mt-2">' + escapeHtml(t('privacy.clearConfirmBody')) + '</p>' +
          '<div class="confirm-actions">' +
            '<button type="button" class="btn btn-crisis" data-action="confirm-clear">' + icon('trash') + '<span>' + escapeHtml(t('actions.confirmClear')) + '</span></button>' +
            '<button type="button" class="btn btn-secondary" data-action="cancel-clear">' + escapeHtml(t('actions.cancel')) + '</button>' +
          '</div>' +
        '</div>'
      : '<div class="mt-4">' +
          '<button type="button" class="btn btn-danger-outline" data-action="ask-clear">' + icon('trash') + '<span>' + escapeHtml(t('actions.clearEverything')) + '</span></button>' +
        '</div>';

    return '' +
      '<section class="screen" aria-labelledby="privacy-title">' +
        '<div class="screen-header">' +
          '<h1 class="screen-title" id="privacy-title">' + escapeHtml(t('privacy.title')) + '</h1>' +
          '<p class="screen-lead">' + escapeHtml(t('privacy.lead')) + '</p>' +
        '</div>' +

        '<div class="privacy-grid">' +
          '<div class="surface-card">' +
            '<h2 class="section-heading mb-3">' + escapeHtml(t('privacy.storedTitle')) + '</h2>' +
            '<ul class="privacy-list">' +
              '<li>' + escapeHtml(t('privacy.storedItem1')) + '</li>' +
              '<li>' + escapeHtml(t('privacy.storedItem2')) + '</li>' +
              '<li>' + escapeHtml(t('privacy.storedItem3')) + '</li>' +
            '</ul>' +
          '</div>' +
          '<div class="surface-card">' +
            '<h2 class="section-heading mb-3">' + escapeHtml(t('privacy.notDoneTitle')) + '</h2>' +
            '<ul class="privacy-list">' +
              '<li>' + escapeHtml(t('privacy.notDoneItem1')) + '</li>' +
              '<li>' + escapeHtml(t('privacy.notDoneItem2')) + '</li>' +
              '<li>' + escapeHtml(t('privacy.notDoneItem3')) + '</li>' +
              '<li>' + escapeHtml(t('privacy.notDoneItem4')) + '</li>' +
            '</ul>' +
          '</div>' +
        '</div>' +

        '<div class="surface-card">' +
          '<h2 class="section-heading">' + escapeHtml(t('privacy.clearTitle')) + '</h2>' +
          '<p class="section-sub mt-2">' + escapeHtml(t('privacy.clearBody')) + '</p>' +
          confirmHtml +
        '</div>' +
      '</section>';
  }

  function renderNavItems(currentScreen, isCrisis, mobile) {
    var items = [
      { id: 'start', label: t('nav.start') },
      { id: 'plan', label: t('nav.plan') },
      { id: 'evidence', label: t('nav.evidence') },
      { id: 'help', label: t('nav.help') },
      { id: 'privacy', label: t('nav.privacy') }
    ];
    var cls = mobile ? 'mobile-nav-btn' : 'nav-link';
    return items.map(function (item) {
      var active = !isCrisis && currentScreen === item.id;
      return '<button type="button" class="' + cls + '" data-nav="' + item.id + '"' +
        (active ? ' aria-current="page"' : '') + '>' + escapeHtml(item.label) + '</button>';
    }).join('');
  }

  function renderFooter() {
    return '' +
      '<div class="footer-inner">' +
        '<div class="footer-links">' +
          '<button type="button" class="footer-link" data-nav="help">' + escapeHtml(t('nav.help')) + '</button>' +
          '<button type="button" class="footer-link" data-nav="privacy">' + escapeHtml(t('nav.privacy')) + '</button>' +
          '<button type="button" class="footer-link" data-action="go-clear">' + escapeHtml(t('actions.clearEverything')) + '</button>' +
        '</div>' +
        '<p class="footer-note">' + escapeHtml(t('footer.privacyNote')) + '</p>' +
      '</div>';
  }

  var api = {
    icon: icon,
    escapeHtml: escapeHtml,
    renderNavItems: renderNavItems,
    renderFooter: renderFooter,
    renderFilteredHelplines: renderFilteredHelplines,
    screens: {
      start: renderStartScreen,
      crisis: renderCrisisScreen,
      plan: renderPlanScreen,
      evidence: renderEvidenceScreen,
      help: renderHelpScreen,
      privacy: renderPrivacyScreen
    }
  };

  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  root.FH = root.FH || {};
  root.FH.ui = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));
