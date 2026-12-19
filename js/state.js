/**
 * FIRST HOUR — Application State (Privacy-First)
 *
 * ONLY two preferences are kept in localStorage:
 *   - 'fh_lang'  -> chosen language ('en' or 'roman-ur')
 *   - 'fh_theme' -> chosen theme ('light' or 'dark') when toggled manually
 *
 * On first visit (no saved 'fh_theme'), theme follows the device's
 * prefers-color-scheme setting automatically.
 *
 * Situations, evidence checklist ticks, notes, and chat history stay strictly
 * in browser RAM for the current tab session and vanish on refresh, Clear
 * Everything, or Quick Exit.
 */
(function (root) {
  'use strict';

  var config = (root.FH && root.FH.config) || {
    defaultLang: 'en',
    storageKeys: { language: 'fh_lang', theme: 'fh_theme' }
  };

  function getLangKey() {
    return (config.storageKeys && config.storageKeys.language) || 'fh_lang';
  }

  function getThemeKey() {
    return (config.storageKeys && config.storageKeys.theme) || 'fh_theme';
  }

  function safeGetItem(key) {
    try {
      return (root.localStorage && root.localStorage.getItem(key)) || null;
    } catch (e) {
      return null;
    }
  }

  function safeSetItem(key, val) {
    try {
      if (root.localStorage) {
        root.localStorage.setItem(key, val);
      }
    } catch (e) {
      // Fail quietly if localStorage is blocked
    }
  }

  function safeRemoveItem(key) {
    try {
      if (root.localStorage) {
        root.localStorage.removeItem(key);
      }
    } catch (e) {
      // Fail quietly
    }
  }

  function safeReadLang() {
    var saved = safeGetItem(getLangKey());
    if (saved === 'en' || saved === 'roman-ur') {
      return saved;
    }
    return config.defaultLang || 'en';
  }

  function detectSystemTheme() {
    try {
      if (typeof root.matchMedia === 'function') {
        return root.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      }
    } catch (e) {
      // Default to light
    }
    return 'light';
  }

  function safeReadTheme() {
    var saved = safeGetItem(getThemeKey());
    if (saved === 'light' || saved === 'dark') {
      return { theme: saved, hasManual: true };
    }
    return { theme: detectSystemTheme(), hasManual: false };
  }

  function applyDocumentTheme(theme) {
    if (typeof document !== 'undefined' && document.documentElement) {
      document.documentElement.setAttribute('data-theme', theme === 'dark' ? 'dark' : 'light');
    }
  }

  function createEmptySession() {
    return {
      screen: 'start',
      previousScreen: 'start',
      situationId: 'blackmail',
      hasSelectedSituation: true,
      crisis: {
        active: false,
        categories: [],
        severity: 'none',
        fromScreen: 'start',
        fromChat: false
      },
      evidenceChecks: {},
      evidenceNotes: {
        platform: '',
        account: '',
        dateTime: '',
        details: ''
      },
      helpFilter: 'all',
      helpSearch: '',
      chatMessages: [],
      chatTyping: false,
      chatError: '',
      chatDraft: '',
      confirmingClear: false,
      breathingActive: false
    };
  }

  var initialTheme = safeReadTheme();
  var state = createEmptySession();
  state.lang = safeReadLang();
  state.theme = initialTheme.theme;
  state.hasManualTheme = initialTheme.hasManual;

  // Apply theme immediately on script boot to avoid bright flash (zero inline script needed)
  applyDocumentTheme(state.theme);

  // Follow OS theme changes smoothly if user has not picked one manually
  try {
    if (typeof root.matchMedia === 'function') {
      var mq = root.matchMedia('(prefers-color-scheme: dark)');
      var onChange = function (ev) {
        if (!state.hasManualTheme) {
          state.theme = ev.matches ? 'dark' : 'light';
          applyDocumentTheme(state.theme);
          notify();
        }
      };
      if (typeof mq.addEventListener === 'function') {
        mq.addEventListener('change', onChange);
      } else if (typeof mq.addListener === 'function') {
        mq.addListener(onChange);
      }
    }
  } catch (e) {
    // Ignore unsupported matchMedia listeners
  }

  var listeners = [];

  function subscribe(fn) {
    if (typeof fn === 'function') {
      listeners.push(fn);
    }
  }

  function notify() {
    for (var i = 0; i < listeners.length; i++) {
      try {
        listeners[i](state);
      } catch (e) {
        // Keep other listeners running
      }
    }
  }

  function get() {
    return state;
  }

  function setLang(lang) {
    if (lang !== 'en' && lang !== 'roman-ur') return;
    state.lang = lang;
    safeSetItem(getLangKey(), lang);
    notify();
  }

  function setTheme(theme) {
    if (theme !== 'light' && theme !== 'dark') return;
    state.theme = theme;
    state.hasManualTheme = true;
    safeSetItem(getThemeKey(), theme);
    applyDocumentTheme(theme);
    notify();
  }

  function toggleTheme() {
    setTheme(state.theme === 'dark' ? 'light' : 'dark');
  }

  function clearAll() {
    var fresh = createEmptySession();
    for (var key in fresh) {
      if (Object.prototype.hasOwnProperty.call(fresh, key)) {
        state[key] = fresh[key];
      }
    }
    state.lang = config.defaultLang || 'en';
    safeRemoveItem(getLangKey());
    safeRemoveItem(getThemeKey());
    state.hasManualTheme = false;
    state.theme = detectSystemTheme();
    applyDocumentTheme(state.theme);
    notify();
  }

  var api = {
    get: get,
    setLang: setLang,
    setTheme: setTheme,
    toggleTheme: toggleTheme,
    applyDocumentTheme: applyDocumentTheme,
    clearAll: clearAll,
    subscribe: subscribe,
    notify: notify
  };

  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  root.FH = root.FH || {};
  root.FH.state = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));
