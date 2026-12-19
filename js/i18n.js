/**
 * FIRST HOUR — Internationalization (i18n) Helper
 * Loads strings from window.FH.strings[lang] with safe fallback so "undefined"
 * never appears in the interface. Prepared for future RTL Urdu script ('ur').
 */
(function (root) {
  'use strict';

  function getDictionaries() {
    return (root.FH && root.FH.strings) || {};
  }

  function getByPath(obj, path) {
    if (!obj || typeof path !== 'string') return undefined;
    var parts = path.split('.');
    var curr = obj;
    for (var i = 0; i < parts.length; i++) {
      if (curr && Object.prototype.hasOwnProperty.call(curr, parts[i])) {
        curr = curr[parts[i]];
      } else {
        return undefined;
      }
    }
    return curr;
  }

  /**
   * Translate a dot-separated key (e.g. 'start.title').
   * Falls back to English if missing in the active language.
   */
  function t(key, langOverride) {
    var dicts = getDictionaries();
    var stateApi = root.FH && root.FH.state;
    var lang = langOverride || (stateApi ? stateApi.get().lang : 'en');
    var value = getByPath(dicts[lang], key);
    if (typeof value === 'string') return value;

    // Fallback to English dictionary
    var fallback = getByPath(dicts.en, key);
    if (typeof fallback === 'string') {
      if (typeof console !== 'undefined' && console.warn) {
        console.warn('[i18n] Missing key "' + key + '" for lang "' + lang + '" — used English fallback.');
      }
      return fallback;
    }

    if (typeof console !== 'undefined' && console.warn) {
      console.warn('[i18n] Missing key "' + key + '" in all dictionaries.');
    }
    return '[' + key + ']';
  }

  /**
   * Resolve a bilingual field object { en: '...', 'roman-ur': '...' }
   */
  function pick(localizedObj, langOverride) {
    if (typeof localizedObj === 'string') return localizedObj;
    if (!localizedObj || typeof localizedObj !== 'object') return '';
    var stateApi = root.FH && root.FH.state;
    var lang = langOverride || (stateApi ? stateApi.get().lang : 'en');
    if (localizedObj[lang] !== undefined && localizedObj[lang] !== null) {
      return localizedObj[lang];
    }
    if (localizedObj.en !== undefined && localizedObj.en !== null) {
      return localizedObj.en;
    }
    return '';
  }

  /**
   * Keep <html lang> and <html dir> synchronized (ready for future RTL 'ur').
   */
  function applyDocumentLang(lang) {
    if (typeof document === 'undefined' || !document.documentElement) return;
    var config = (root.FH && root.FH.config) || { languages: [] };
    var dir = 'ltr';
    var langs = config.languages || [];
    for (var i = 0; i < langs.length; i++) {
      if (langs[i].code === lang && langs[i].dir) {
        dir = langs[i].dir;
        break;
      }
    }
    document.documentElement.setAttribute('lang', lang === 'roman-ur' ? 'ur-Latn' : lang);
    document.documentElement.setAttribute('dir', dir);
  }

  var api = {
    t: t,
    pick: pick,
    applyDocumentLang: applyDocumentLang
  };

  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  root.FH = root.FH || {};
  root.FH.i18n = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));
