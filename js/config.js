/**
 * FIRST HOUR — Configuration
 * Change settings here before deploying.
 * NEVER put an API key or secret in this file or any front-end file.
 */
(function (root) {
  'use strict';

  var config = {
    appName: 'FIRST HOUR',

    // Default language on first visit: 'en' or 'roman-ur'
    defaultLang: 'en',

    // Supported languages (add Urdu script later as { code: 'ur', label: 'اردو', dir: 'rtl' })
    languages: [
      { code: 'en', label: 'EN', fullLabel: 'English', dir: 'ltr' },
      { code: 'roman-ur', label: 'Roman UR', fullLabel: 'Roman Urdu', dir: 'ltr' }
    ],

    // Assistant adapter mode:
    //   'demo' -> fully offline rule-based responder driven by data/flows.js (default)
    //   'live' -> calls your own backend proxy URL below (NEVER call a model directly with a key)
    assistantMode: 'demo',

    // Backend proxy URL used ONLY when assistantMode is 'live'.
    // Example when deployed: 'https://your-domain.example/api/support-chat'
    // Keep empty in static/offline builds.
    liveProxyUrl: '',

    // Optional timeout (ms) for live proxy requests
    liveTimeoutMs: 12000,

    // Quick exit destination:
    //   '' (empty string, default) -> instant offline-safe neutral cover screen (zero network requests).
    //   Set to e.g. 'https://www.google.com' ONLY when deploying online if you want an external redirect.
    quickExitUrl: '',

    // localStorage keys used ONLY for language and light/dark theme preferences
    storageKeys: {
      language: 'fh_lang',
      theme: 'fh_theme'
    },

    // Simulated gentle typing delay (ms) in demo mode for natural calm pacing
    demoReplyDelayMs: 280
  };

  if (typeof module === 'object' && module.exports) {
    module.exports = config;
  }
  root.FH = root.FH || {};
  root.FH.config = config;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));
