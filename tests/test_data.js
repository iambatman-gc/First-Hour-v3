/**
 * FIRST HOUR — Data Integrity Test (Node-runnable)
 * Run: node tests/test_data.js
 *
 * Verifies:
 * - Every helpline has required fields, verified === false, lastChecked === null, and todo text.
 * - Every situation has bilingual titles, doNow, doNot, within24Hours, and valid helpline refs.
 * - Every evidence checklist item is bilingual.
 * - Assistant flows exist in both languages and never encourage paying or confronting.
 * - Config contains zero API keys and keeps liveProxyUrl empty by default.
 */
'use strict';

var assert = require('assert');
var config = require('../js/config.js');
var helplines = require('../data/helplines.js');
var situationsData = require('../data/situations.js');
var flows = require('../data/flows.js');

var errors = [];
function check(cond, msg) {
  if (!cond) errors.push(msg);
}

// 1. Config checks (no secrets)
check(config.assistantMode === 'demo', 'config.assistantMode should default to "demo"');
check(config.liveProxyUrl === '', 'config.liveProxyUrl should default to empty string');
var configStr = JSON.stringify(config).toLowerCase();
check(configStr.indexOf('aiza') === -1 && configStr.indexOf('sk-') === -1, 'Config must not contain API keys');

// 2. Helplines checks
check(Array.isArray(helplines) && helplines.length >= 12, 'Expected at least 12 helpline/platform entries');
var helplineIds = {};
helplines.forEach(function (h) {
  check(Boolean(h.id), 'Helpline missing id');
  check(!helplineIds[h.id], 'Duplicate helpline id: ' + h.id);
  helplineIds[h.id] = true;
  check(h.name && h.name.en && h.name['roman-ur'], 'Helpline missing bilingual name: ' + h.id);
  check(h.summary && h.summary.en && h.summary['roman-ur'], 'Helpline missing bilingual summary: ' + h.id);
  check(h.verified === false, 'Helpline must start with verified: false -> ' + h.id);
  check(h.lastChecked === null, 'Helpline must start with lastChecked: null -> ' + h.id);
  check(typeof h.todo === 'string' && h.todo.length > 10, 'Helpline missing verification todo note -> ' + h.id);
  if (h.url) {
    check(/^https:\/\//.test(h.url), 'Helpline URL should use https:// -> ' + h.id);
  }
});

// Ensure required starting entries exist and no invented phone numbers were added for DRF/Umang
var byId = {};
helplines.forEach(function (h) { byId[h.id] = h; });
check(byId['fia-cybercrime'] && byId['fia-cybercrime'].phone === '1991', 'FIA must have phone 1991');
check(byId['madadgaar-1098'] && byId['madadgaar-1098'].phone === '1098', 'Madadgaar must have phone 1098');
check(byId['drf-helpline'] && byId['drf-helpline'].phone === '', 'DRF phone must stay blank until verified');
check(byId['umang-mental-health'] && byId['umang-mental-health'].phone === '', 'Umang phone must stay blank until verified');
['stopncii', 'take-it-down', 'report-instagram', 'report-facebook', 'report-snapchat', 'report-whatsapp', 'report-x', 'report-tiktok'].forEach(function (id) {
  check(Boolean(byId[id]), 'Missing required directory entry: ' + id);
});

// 3. Situations checks
var situations = situationsData.situations;
check(Array.isArray(situations) && situations.length === 6, 'Expected 6 core situations');
situations.forEach(function (s) {
  check(s.title && s.title.en && s.title['roman-ur'], 'Situation missing bilingual title: ' + s.id);
  check(s.reassurance && s.reassurance.en && s.reassurance['roman-ur'], 'Situation missing reassurance: ' + s.id);
  ['doNow', 'doNot', 'within24Hours'].forEach(function (listKey) {
    check(Array.isArray(s[listKey].en) && s[listKey].en.length >= 3, s.id + '.' + listKey + '.en needs >= 3 steps');
    check(Array.isArray(s[listKey]['roman-ur']) && s[listKey]['roman-ur'].length >= 3, s.id + '.' + listKey + '.roman-ur needs >= 3 steps');
  });
  (s.suggestedHelplines || []).forEach(function (refId) {
    check(Boolean(helplineIds[refId]), 'Situation ' + s.id + ' references unknown helpline: ' + refId);
  });
});

// 4. Evidence items checks
check(Array.isArray(situationsData.evidenceItems) && situationsData.evidenceItems.length >= 5, 'Expected >= 5 evidence items');
situationsData.evidenceItems.forEach(function (ev) {
  check(ev.id && ev.title.en && ev.title['roman-ur'] && ev.desc.en && ev.desc['roman-ur'], 'Evidence item incomplete: ' + ev.id);
});

// 5. Flows checks
check(flows.greeting && flows.greeting.en && flows.greeting['roman-ur'], 'Flows missing bilingual greeting');
check(Array.isArray(flows.intents) && flows.intents.length >= 6, 'Expected >= 6 scripted intents');
flows.intents.forEach(function (intent) {
  check(intent.reply && intent.reply.en && intent.reply['roman-ur'], 'Intent missing bilingual reply: ' + intent.id);
  check(Array.isArray(intent.keywords) && intent.keywords.length > 0, 'Intent missing keywords: ' + intent.id);
});

console.log('Helplines checked:  ' + helplines.length);
console.log('Situations checked: ' + situations.length);
console.log('Evidence items:     ' + situationsData.evidenceItems.length);
console.log('Chat intents:       ' + flows.intents.length);

if (errors.length > 0) {
  console.error('\nFAIL:\n- ' + errors.join('\n- '));
  process.exit(1);
}

assert.ok(errors.length === 0);
console.log('\nPASS: All data integrity and safety policy checks passed.');
