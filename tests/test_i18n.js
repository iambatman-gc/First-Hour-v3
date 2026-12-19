/**
 * FIRST HOUR — i18n Key Parity Test (Node-runnable)
 * Run: node tests/test_i18n.js
 *
 * Ensures English and Roman Urdu dictionaries have 100% identical keys
 * and contain no empty or non-string leaf values.
 */
'use strict';

var assert = require('assert');
var en = require('../data/strings.en.js');
var romanUr = require('../data/strings.roman-ur.js');

function collectKeys(obj, prefix, out) {
  Object.keys(obj).forEach(function (k) {
    var full = prefix ? prefix + '.' + k : k;
    var val = obj[k];
    if (val && typeof val === 'object' && !Array.isArray(val)) {
      collectKeys(val, full, out);
    } else {
      out[full] = val;
    }
  });
  return out;
}

var enKeys = collectKeys(en, '', {});
var urKeys = collectKeys(romanUr, '', {});

var enList = Object.keys(enKeys).sort();
var urList = Object.keys(urKeys).sort();

var missingInUr = enList.filter(function (k) { return !Object.prototype.hasOwnProperty.call(urKeys, k); });
var missingInEn = urList.filter(function (k) { return !Object.prototype.hasOwnProperty.call(enKeys, k); });

var errors = [];
if (missingInUr.length > 0) {
  errors.push('Missing in strings.roman-ur.js: ' + missingInUr.join(', '));
}
if (missingInEn.length > 0) {
  errors.push('Missing in strings.en.js: ' + missingInEn.join(', '));
}

enList.forEach(function (k) {
  if (typeof enKeys[k] !== 'string' || !enKeys[k].trim()) {
    errors.push('Empty or non-string value in strings.en.js for key: ' + k);
  }
});

urList.forEach(function (k) {
  if (typeof urKeys[k] !== 'string' || !urKeys[k].trim()) {
    errors.push('Empty or non-string value in strings.roman-ur.js for key: ' + k);
  }
});

console.log('English keys:    ' + enList.length);
console.log('Roman Urdu keys: ' + urList.length);

if (errors.length > 0) {
  console.error('\nFAIL:\n- ' + errors.join('\n- '));
  process.exit(1);
}

assert.deepStrictEqual(enList, urList);
console.log('\nPASS: Both language files have identical keys and valid text.');
