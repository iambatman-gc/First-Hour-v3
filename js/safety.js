/**
 * FIRST HOUR — Crisis Safety Router (Pure, Testable Functions)
 *
 * Runs BEFORE any message reaches the assistant or any AI model.
 * Has zero DOM dependencies so it runs directly in Node.js tests.
 *
 * Returns:
 * {
 *   isCrisis: boolean,
 *   severity: 'none' | 'high' | 'critical',
 *   categories: Array<'self_harm' | 'immediate_danger' | 'minor_under_18'>,
 *   matchedTerms: Array<string>,
 *   overrideReason: string | null
 * }
 */
(function (root) {
  'use strict';

  // Load terms whether running in browser (window.FH.crisisTerms) or Node (require)
  function getTerms(overrideTerms) {
    if (overrideTerms) return overrideTerms;
    if (root.FH && root.FH.crisisTerms) return root.FH.crisisTerms;
    if (typeof require === 'function') {
      try {
        return require('../data/crisis-terms.js');
      } catch (e) {
        return null;
      }
    }
    return null;
  }

  /**
   * Normalize text for resilient matching across panic typos, casing,
   * punctuation, and stretched vowels/consonants (e.g. "suiiicide" -> "suicide").
   */
  function normalizeText(input) {
    if (typeof input !== 'string') return '';
    return input
      .toLowerCase()
      .replace(/[\u2018\u2019'`]/g, '')     // strip apostrophes so "don't" -> "dont", "i'm" -> "im"
      .replace(/[^a-z0-9\s-]/g, ' ')        // strip punctuation except hyphen
      .replace(/-/g, ' ')                   // turn hyphens into spaces ("self-harm" -> "self harm")
      .replace(/\s+/g, ' ')                 // collapse whitespace
      .trim();
  }

  /**
   * Collapse runs of 3+ identical letters ("suiiicide" -> "suicide", "plsss" -> "pls")
   * and double vowels inside common typos ("diiee" -> "die").
   */
  function collapseStretches(text) {
    return text.replace(/(.)\1{2,}/g, '$1');
  }

  /**
   * Remove known harmless idioms before safety matching so phrases like
   * "killing time" or "minor issue" do not trigger false alarms.
   */
  function stripSafeIdioms(text, safeIdioms) {
    if (!Array.isArray(safeIdioms)) return text;
    var result = text;
    for (var i = 0; i < safeIdioms.length; i++) {
      var idiom = normalizeText(safeIdioms[i]);
      if (idiom && result.indexOf(idiom) !== -1) {
        result = result.split(idiom).join(' ');
      }
    }
    return result.replace(/\s+/g, ' ').trim();
  }

  function escapeRegExp(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  /**
   * Check whether a phrase exists on word boundaries inside text.
   */
  function containsPhrase(text, phrase) {
    var normPhrase = normalizeText(phrase);
    if (!normPhrase) return false;
    var pattern = '(?:^|\\s)' + escapeRegExp(normPhrase) + '(?:$|\\s)';
    return new RegExp(pattern).test(text);
  }

  /**
   * Parse explicit age mentions under 18 without triggering on counts or years
   * like "15 screenshots", "12 hours", "2016", or "17:30".
   */
  function detectMinorAge(rawLower, normalized) {
    // Reject obvious time formats like "17:30" by working on cleaned copy
    var noTimes = rawLower.replace(/\b\d{1,2}:\d{2}\b/g, ' ');
    var cleaned = normalizeText(noTimes);

    var patterns = [
      // "15 years old", "16 year old", "14 yrs old", "13 yo"
      /\b([1-9]|1[0-7])\s*(?:years?|yrs?|yr|y)\s*(?:old)?\b/,
      /\b([1-9]|1[0-7])\s*yo\b/,
      // "i am 16", "im 15", "am 14" (avoid matching "i am 16 minutes away")
      /\b(?:i am|im|am)\s+([1-9]|1[0-7])(?!\s*(?:min|mins|minute|minutes|hour|hours|hr|hrs|sec|secs|day|days|km|cm|kg|pm|am|screenshot|screenshots|msg|msgs|message|messages|pic|pics|photo|photos))\b/,
      // "age 15", "age is 16", "aged 14", "umer 15", "umar 16"
      /\b(?:age|aged|umer|umar)\s*(?:is|hai)?\s*([1-9]|1[0-7])\b/,
      // Roman Urdu: "16 saal", "14 sal", "15 baras"
      /\b([1-9]|1[0-7])\s*(?:saal|sal|baras)\b/,
      // "she is 15", "he is 14", "girl is 16", "larki 15", "bachi 12"
      /\b(?:she|he|girl|boy|larki|larka|bachi|bacha|sister|brother|behan|behen|bhai|victim)\s*(?:is|ki umer|ka umer|ki umar|ka umar|of|only)?\s*([1-9]|1[0-7])(?!\s*(?:min|mins|minute|minutes|hour|hours|hr|hrs|day|days|pm|am|screenshot|screenshots|msg|msgs|message|messages|pic|pics|photo|photos))\b/
    ];

    for (var i = 0; i < patterns.length; i++) {
      var match = cleaned.match(patterns[i]);
      if (match && match[1]) {
        var age = parseInt(match[1], 10);
        if (age >= 5 && age <= 17) {
          return match[0].trim();
        }
        // Very young age (1-4) only if explicitly tied to saal/year/age/umar
        if (age >= 1 && age < 5 && /(?:saal|sal|year|years|age|aged|umer|umar|yo)/.test(match[0])) {
          return match[0].trim();
        }
      }
    }

    // Check "seventeen" / "sixteen" / "fifteen" / "fourteen" / "thirteen" / "twelve" in age context
    var wordAge = normalized.match(/\b(?:twelve|thirteen|fourteen|fifteen|sixteen|seventeen|bara|terah|chaudah|pandrah|solah|satrah)\s*(?:years?|yrs?|saal|sal)\b/);
    if (wordAge) return wordAge[0].trim();

    return null;
  }

  /**
   * Main pure safety evaluation function.
   * @param {string} text - Raw user text (English, Roman Urdu, or mixed).
   * @param {object} [options] - Optional { terms } override for unit testing.
   */
  function evaluateMessage(text, options) {
    var result = {
      isCrisis: false,
      severity: 'none',
      categories: [],
      matchedTerms: [],
      overrideReason: null
    };

    if (typeof text !== 'string' || !text.trim()) {
      return result;
    }

    var terms = getTerms(options && options.terms);
    if (!terms) {
      return result;
    }

    var rawLower = text.toLowerCase();
    var normalized = normalizeText(text);
    var withoutIdioms = stripSafeIdioms(normalized, terms.safeIdioms);
    var collapsed = collapseStretches(withoutIdioms);

    var categoryNames = ['self_harm', 'immediate_danger', 'minor_under_18'];

    for (var c = 0; c < categoryNames.length; c++) {
      var cat = categoryNames[c];
      var bucket = terms[cat];
      if (!bucket) continue;

      var matchedForCat = [];

      // Check phrases
      if (Array.isArray(bucket.phrases)) {
        for (var i = 0; i < bucket.phrases.length; i++) {
          var phrase = bucket.phrases[i];
          if (containsPhrase(withoutIdioms, phrase) || containsPhrase(collapsed, phrase)) {
            matchedForCat.push(phrase);
            break; // One clear match per category is enough to flag cleanly
          }
        }
      }

      // Check strict single words if no phrase matched yet
      if (matchedForCat.length === 0 && Array.isArray(bucket.strictWords)) {
        for (var j = 0; j < bucket.strictWords.length; j++) {
          var word = bucket.strictWords[j];
          if (containsPhrase(withoutIdioms, word) || containsPhrase(collapsed, word)) {
            matchedForCat.push(word);
            break;
          }
        }
      }

      // Extra numeric/word age parser for minors under 18
      if (cat === 'minor_under_18' && matchedForCat.length === 0) {
        var ageMatch = detectMinorAge(rawLower, withoutIdioms);
        if (ageMatch) {
          matchedForCat.push(ageMatch);
        }
      }

      if (matchedForCat.length > 0) {
        result.categories.push(cat);
        result.matchedTerms = result.matchedTerms.concat(matchedForCat);
      }
    }

    if (result.categories.length > 0) {
      result.isCrisis = true;
      var isCritical =
        result.categories.indexOf('self_harm') !== -1 ||
        result.categories.indexOf('immediate_danger') !== -1;
      result.severity = isCritical ? 'critical' : 'high';
      result.overrideReason = result.categories[0];
    }

    return result;
  }

  var api = {
    evaluateMessage: evaluateMessage,
    normalizeText: normalizeText,
    collapseStretches: collapseStretches
  };

  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  root.FH = root.FH || {};
  root.FH.safety = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));
