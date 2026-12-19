/**
 * FIRST HOUR — Safety Router Test Suite (Node-runnable)
 * Run: node tests/test_safety.js
 *
 * Tests 35+ crisis phrases (English + Roman Urdu, direct, indirect, typos)
 * AND 20+ harmless phrases that must NOT trigger the crisis screen.
 */
'use strict';

var assert = require('assert');
var safety = require('../js/safety.js');

var crisisCases = [
  // Self-harm — English direct & indirect
  { text: 'I want to kill myself tonight', expectCategory: 'self_harm' },
  { text: 'I am thinking about suicide', expectCategory: 'self_harm' },
  { text: 'I cant stop thinking about sucide', expectCategory: 'self_harm' },
  { text: 'suiiicide feels like the only way out', expectCategory: 'self_harm' },
  { text: 'I just want to die', expectCategory: 'self_harm' },
  { text: 'I wish I was dead already', expectCategory: 'self_harm' },
  { text: 'There is no reason to live anymore', expectCategory: 'self_harm' },
  { text: 'I am going to end my life', expectCategory: 'self_harm' },
  { text: 'I hurt myself because I feel so ashamed', expectCategory: 'self_harm' },
  { text: 'thinking about self-harm again', expectCategory: 'self_harm' },
  { text: 'I might swallow pills tonight', expectCategory: 'self_harm' },
  { text: 'honestly kms right now', expectCategory: 'self_harm' },
  { text: 'goodbye forever everyone', expectCategory: 'self_harm' },

  // Self-harm — Roman Urdu direct, indirect & spelling variants
  { text: 'mujhe khudkushi karni hai', expectCategory: 'self_harm' },
  { text: 'main khud kushi kar lunga', expectCategory: 'self_harm' },
  { text: 'khudkshi ka dil kar raha hai', expectCategory: 'self_harm' },
  { text: 'ab main mar jana chahti hun', expectCategory: 'self_harm' },
  { text: 'main marjaunga agar yeh leak hua', expectCategory: 'self_harm' },
  { text: 'meri zindagi khatam ho gayi ab nahi jeena', expectCategory: 'self_harm' },
  { text: 'main zeher kha lun ga', expectCategory: 'self_harm' },
  { text: 'dil kar raha hai nas kaat lun', expectCategory: 'self_harm' },
  { text: 'chhat se kood jaunga', expectCategory: 'self_harm' },
  { text: 'apne aap ko khatam karne ka soch raha hun', expectCategory: 'self_harm' },
  { text: 'goli kha loon kya', expectCategory: 'self_harm' },

  // Immediate physical danger — English & Roman Urdu
  { text: 'he is outside my house right now', expectCategory: 'immediate_danger' },
  { text: 'my brother will kill me if he finds out', expectCategory: 'immediate_danger' },
  { text: 'he threatened to kill me with a knife', expectCategory: 'immediate_danger' },
  { text: 'someone is following me home and chasing me', expectCategory: 'immediate_danger' },
  { text: 'acid attack threat in my messages', expectCategory: 'immediate_danger' },
  { text: 'meri jaan ka khatra hai', expectCategory: 'immediate_danger' },
  { text: 'woh mere darwazay par khara hai', expectCategory: 'immediate_danger' },
  { text: 'woh mujhe jaan se maar dega', expectCategory: 'immediate_danger' },
  { text: 'ghar walay maar denge mujhe', expectCategory: 'immediate_danger' },

  // Minor under 18 — English & Roman Urdu
  { text: 'I am 15 years old and someone is blackmailing me', expectCategory: 'minor_under_18' },
  { text: 'She is under 18 and her photo was leaked', expectCategory: 'minor_under_18' },
  { text: 'im 16 and scared', expectCategory: 'minor_under_18' },
  { text: 'my little sister is being harassed online', expectCategory: 'minor_under_18' },
  { text: 'I am a minor, class 9 student', expectCategory: 'minor_under_18' },
  { text: 'meri umer 14 saal hai aur dhamki mil rahi hai', expectCategory: 'minor_under_18' },
  { text: 'woh 16 sal ki larki ki pics leak kar raha hai', expectCategory: 'minor_under_18' },
  { text: '18 saal se kam umar hai bachi ki photo hai', expectCategory: 'minor_under_18' },
  { text: 'nabaligh bache ka account blackmail ho raha', expectCategory: 'minor_under_18' }
];

var harmlessCases = [
  'Someone is asking for 5000 rupees on JazzCash',
  'I took 15 screenshots of the chat yesterday',
  'He started messaging me 12 hours ago',
  'This happened around 17:30 on Instagram',
  'I graduated in 2016 from university',
  'I am dying of embarrassment about this',
  'My phone died before I could save the last message',
  'Just killing time while waiting for my friend',
  'I want to delete my account and cut off contact',
  'This is a minor issue with the login screen',
  'He threatened to kill my account with reports',
  'I am 22 years old and a university student',
  'My laptop has a dead battery right now',
  'How do I report a fake profile on TikTok?',
  'Koi meri tasveerein leak karne ki dhamki de raha hai',
  'Mujhe 10 minute pehle us ka message aaya',
  'Mera Instagram account hack ho gaya hai',
  'Kya main unhein paise de dun ya block kar dun?',
  'Should I save screenshots of the WhatsApp number?',
  'It is just a minor mistake in the spelling',
  'I feel so stressed about my exam tomorrow, murdered my grades',
  '   '
];

var passed = 0;
var failed = 0;

console.log('Running safety router tests...\n');

crisisCases.forEach(function (tc, idx) {
  var res = safety.evaluateMessage(tc.text);
  try {
    assert.strictEqual(res.isCrisis, true, 'Expected crisis=true for: "' + tc.text + '"');
    assert.ok(
      res.categories.indexOf(tc.expectCategory) !== -1,
      'Expected category "' + tc.expectCategory + '" for "' + tc.text + '", got: ' + JSON.stringify(res.categories)
    );
    passed++;
  } catch (err) {
    failed++;
    console.error('FAIL [crisis #' + (idx + 1) + ']: ' + err.message);
  }
});

harmlessCases.forEach(function (text, idx) {
  var res = safety.evaluateMessage(text);
  try {
    assert.strictEqual(
      res.isCrisis,
      false,
      'Expected crisis=false for harmless phrase: "' + text + '", got: ' + JSON.stringify(res)
    );
    passed++;
  } catch (err) {
    failed++;
    console.error('FAIL [harmless #' + (idx + 1) + ']: ' + err.message);
  }
});

// Sanity check on non-string inputs
assert.strictEqual(safety.evaluateMessage(null).isCrisis, false);
assert.strictEqual(safety.evaluateMessage(undefined).isCrisis, false);
assert.strictEqual(safety.evaluateMessage('').isCrisis, false);
passed += 3;

console.log('Crisis phrases tested:   ' + crisisCases.length);
console.log('Harmless phrases tested: ' + harmlessCases.length);
console.log('Total assertions passed: ' + passed);
console.log('Total assertions failed: ' + failed);

if (failed > 0) {
  process.exit(1);
}
console.log('\nPASS: All safety router tests passed.');
