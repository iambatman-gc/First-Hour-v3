/**
 * FIRST HOUR — English UI Strings (Victim-First Redesign)
 * Keep keys 100% identical to data/strings.roman-ur.js.
 * Verified automatically by: node tests/test_i18n.js
 */
(function (root) {
  'use strict';

  var strings = {
    meta: {
      pageTitle: 'FIRST HOUR',
      neutralTitle: 'Notes',
      langLabel: 'Language',
      skipLink: 'Skip to main content'
    },
    theme: {
      toDark: 'Switch to dark mode',
      toLight: 'Switch to light mode'
    },
    nav: {
      start: 'Home',
      plan: 'Action plan',
      evidence: 'Evidence',
      help: 'Help directory',
      privacy: 'Privacy',
      back: 'Back'
    },
    actions: {
      quickExit: 'Quick exit',
      quickExitAria: 'Quick exit: clear this page immediately and show a neutral screen',
      clearEverything: 'Clear everything',
      confirmClear: 'Yes, clear everything',
      cancel: 'Cancel',
      openEvidence: 'Open Evidence Checklist',
      openHelp: 'Find Real Help (Directory)',
      breatheStart: 'Take 3 slow breaths',
      breatheStop: 'Hide breathing guide',
      yourSituation: 'Your situation',
      send: 'Send',
      resetChat: 'New chat',
      downloadTxt: 'Download (.txt)',
      copySummary: 'Copy text',
      printSummary: 'Print / PDF',
      callNow: 'Call',
      visitSite: 'Official site',
      returnSafe: 'I am safe right now — go back',
      switchSituation: 'Choose situation'
    },
    start: {
      greeting: 'Take a breath. You’re safe here.',
      breatheIn: 'Breathe in slowly…',
      breatheHold: 'Hold gently…',
      breatheOut: 'Breathe out slowly…',
      breatheDone: 'Good. Take another moment whenever you need it.',
      browseHeading: 'What’s your situation',
      browseSub: 'Tap any card for a short step-by-step plan.'
    },
    crisis: {
      kicker: 'Immediate Safety & Support',
      title: 'You deserve real help right now.',
      lead: 'What you shared sounds urgent or involves someone under 18. Please reach out to a real person or helpline below.',
      reasonSelfHarm: 'You mentioned self-harm or not wanting to go on. You matter, and you do not have to carry tonight alone.',
      reasonDanger: 'You mentioned immediate physical danger. Move closer to a trusted person or safe public space right away.',
      reasonMinor: 'Because someone under 18 may be involved, child safety and specialized image-removal help come first. It is never the child’s fault.',
      step1Title: '1. Move to safety',
      step1Text: 'Get near a trusted family member, friend, campus guard, or public place.',
      step2Title: '2. Tell one real person',
      step2Text: 'Send a quick message: "I need help right now, please stay with me."',
      step3Title: '3. Call a helpline below',
      step3Text: 'Speak with trained support or local emergency services.',
      helplinesHeading: 'Priority help & helplines',
      safeReturnNote: 'Only return to the guide if you are safe right now.'
    },
    plan: {
      doNowTitle: 'Do right now',
      doNotTitle: 'Do NOT do',
      within24Title: 'Within 24 hours'
    },
    evidence: {
      title: 'Evidence checklist',
      lead: 'Save proof before blocking or deleting. Everything stays strictly in this tab.',
      progressLabel: 'Checklist progress',
      checklistHeading: 'Save on your device',
      notesHeading: 'Optional summary notes',
      notesPrivacy: 'Leave any field blank. Export only on a safe device.',
      fieldPlatform: 'Platform(s)',
      fieldPlatformPh: 'e.g. Instagram, WhatsApp, Snapchat',
      fieldAccount: 'Username, link, or phone number',
      fieldAccountPh: 'e.g. @username, profile URL, or number',
      fieldDateTime: 'When did it start?',
      fieldDateTimePh: 'e.g. 19 Dec 2026, ~8:30 PM',
      fieldNotes: 'Short facts of what happened',
      fieldNotesPh: 'What they sent, demanded, or threatened…',
      exportHeading: 'Live .txt preview',
      exportSafetyWarning: 'On a shared phone, avoid saving unencrypted files where others can find them.',
      downloadedToast: 'Summary downloaded.',
      copiedToast: 'Summary copied.',
      copyErrorToast: 'Could not copy — select the text below instead.',
      printToast: 'Opening print dialog…',
      exportHeader: 'FIRST HOUR — PERSONAL EVIDENCE SUMMARY',
      exportDisclaimer: 'Created privately in the browser. Nothing uploaded. Double-check details before submitting.',
      exportSituationLabel: 'Situation',
      exportDateGenerated: 'Prepared on',
      exportChecklistLabel: 'Evidence checklist',
      exportNotesLabel: 'Recorded details',
      exportNotProvided: '(not provided)',
      exportChecked: '[Saved]',
      exportUnchecked: '[Pending]'
    },
    help: {
      title: 'Help directory',
      lead: 'Official authorities, support lines, image-removal tools, and platform reporting pages.',
      unverifiedBanner: 'Unverified details — numbers and links below may change. Please double-check before relying on them.',
      searchLabel: 'Search helplines and platforms',
      searchPlaceholder: 'Search (FIA, Instagram, 1991…)',
      filterAll: 'All',
      filterAuthority: 'Authorities',
      filterSupport: 'Support',
      filterChild: 'Under 18',
      filterMental: 'Mental health',
      filterRemoval: 'Image removal',
      filterPlatform: 'Platforms',
      emptyTitle: 'No matching entries',
      emptyBody: 'Try another search word or tap "All".',
      unverifiedTag: 'Unverified',
      verifiedTag: 'Verified',
      lastCheckedLabel: 'Last checked',
      notCheckedYet: 'Not yet',
      phoneMissingNote: 'Number pending verification — use the official link below.'
    },
    chat: {
      modeDemoLabel: 'Offline demo guide · Stays on this device',
      modeLiveLabel: 'Live proxy guide · Local safety filter runs first',
      disclaimerOnce: 'Automated first-response guide — not a therapist, lawyer, or emergency service. Nothing leaves your device in demo mode.',
      inputLabel: 'Write your message',
      inputPlaceholder: 'Tell me what happened (English or Roman Urdu)…',
      typing: 'Writing a calm reply…',
      youLabel: 'You',
      guideLabel: 'FIRST HOUR',
      emptyError: 'Write a short message first.',
      liveFallbackNote: 'Live proxy is not configured, so offline demo mode answered instead.',
      resetToast: 'Chat cleared.',
      crisisRedirectNotice: 'Opened urgent help screen immediately for your safety.'
    },
    privacy: {
      title: 'Privacy & control',
      lead: 'Built for high-stakes privacy. You control what stays on this screen.',
      storedTitle: 'Saved locally',
      storedItem1: 'Only language (fh_lang) and theme (fh_theme) are saved in localStorage.',
      storedItem2: 'Chat messages, checklist ticks, and notes stay in RAM only for this tab.',
      storedItem3: 'Refresh, close tab, Quick exit, or Clear everything wipes session memory.',
      notDoneTitle: 'Never done',
      notDoneItem1: 'No accounts, logins, or passwords.',
      notDoneItem2: 'No analytics, trackers, ads, or cookies.',
      notDoneItem3: 'No uploads to any server in offline mode.',
      notDoneItem4: 'No API keys in browser code.',
      clearTitle: 'Clear everything',
      clearBody: 'Wipes your chat, checklist, notes, situation, language, and saved theme preference.',
      clearConfirmTitle: 'Clear all session data and preferences?',
      clearConfirmBody: 'Unsaved summary text will be removed immediately.',
      clearedToast: 'Everything cleared.'
    },
    footer: {
      privacyNote: 'Private static guide · No tracking · No cookies'
    },
    neutral: {
      title: 'Study Notes',
      subtitle: 'Reading reminders and weekly tasks.',
      item1: 'Review chapter 4 notes before Friday.',
      item2: 'Organize laptop folders and back up assignments.',
      item3: 'Return library books next Monday.',
      item4: 'Draft outline for group presentation.',
      note: 'Tip: You can close this browser tab at any time.'
    }
  };

  if (typeof module === 'object' && module.exports) {
    module.exports = strings;
  }
  root.FH = root.FH || {};
  root.FH.strings = root.FH.strings || {};
  root.FH.strings.en = strings;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));
