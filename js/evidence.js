/**
 * FIRST HOUR — Evidence Summary Builder & Safe Local Export
 * Never sends anything to a server. Generates a clean plain-text document the
 * user can save locally, copy, or print/save as PDF.
 */
(function (root) {
  'use strict';

  function buildSummaryText(state, lang) {
    var i18n = root.FH.i18n;
    var situationsData = root.FH.situationsData || { situations: [], evidenceItems: [] };
    var t = function (k) { return i18n.t(k, lang); };
    var pick = function (obj) { return i18n.pick(obj, lang); };

    var activeSituation = null;
    for (var i = 0; i < situationsData.situations.length; i++) {
      if (situationsData.situations[i].id === state.situationId) {
        activeSituation = situationsData.situations[i];
        break;
      }
    }

    var lines = [];
    lines.push(t('evidence.exportHeader'));
    lines.push('=================================================');
    lines.push(t('evidence.exportDisclaimer'));
    lines.push('');
    lines.push(t('evidence.exportDateGenerated') + ': ' + new Date().toLocaleString());
    lines.push(t('evidence.exportSituationLabel') + ': ' + (activeSituation ? pick(activeSituation.title) : t('evidence.exportNotProvided')));
    lines.push('');
    lines.push(t('evidence.exportNotesLabel'));
    lines.push('-------------------------------------------------');
    var notes = state.evidenceNotes || {};
    lines.push(t('evidence.fieldPlatform') + ': ' + (notes.platform && notes.platform.trim() ? notes.platform.trim() : t('evidence.exportNotProvided')));
    lines.push(t('evidence.fieldAccount') + ': ' + (notes.account && notes.account.trim() ? notes.account.trim() : t('evidence.exportNotProvided')));
    lines.push(t('evidence.fieldDateTime') + ': ' + (notes.dateTime && notes.dateTime.trim() ? notes.dateTime.trim() : t('evidence.exportNotProvided')));
    lines.push(t('evidence.fieldNotes') + ':');
    lines.push(notes.details && notes.details.trim() ? notes.details.trim() : t('evidence.exportNotProvided'));
    lines.push('');
    lines.push(t('evidence.exportChecklistLabel'));
    lines.push('-------------------------------------------------');
    var checks = state.evidenceChecks || {};
    var items = situationsData.evidenceItems || [];
    for (var j = 0; j < items.length; j++) {
      var item = items[j];
      var mark = checks[item.id] ? t('evidence.exportChecked') : t('evidence.exportUnchecked');
      lines.push(mark + ' ' + pick(item.title));
    }
    lines.push('');
    lines.push(t('evidence.exportSafetyWarning'));
    return lines.join('\n');
  }

  function downloadSummaryTxt(text) {
    if (typeof document === 'undefined' || typeof Blob === 'undefined') return false;
    try {
      var blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'first-hour-evidence-summary.txt';
      a.className = 'sr-only';
      document.body.appendChild(a);
      a.click();
      setTimeout(function () {
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      }, 250);
      return true;
    } catch (e) {
      return false;
    }
  }

  function copyText(text, onDone) {
    if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        function () { onDone(true); },
        function () { fallbackCopy(text, onDone); }
      );
      return;
    }
    fallbackCopy(text, onDone);
  }

  function fallbackCopy(text, onDone) {
    if (typeof document === 'undefined') {
      onDone(false);
      return;
    }
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.className = 'sr-only';
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      onDone(Boolean(ok));
    } catch (e) {
      onDone(false);
    }
  }

  var api = {
    buildSummaryText: buildSummaryText,
    downloadSummaryTxt: downloadSummaryTxt,
    copyText: copyText
  };

  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  root.FH = root.FH || {};
  root.FH.evidence = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));
