/**
 * FIRST HOUR — Roman Urdu UI Strings (Victim-First Redesign)
 * Keys MUST match data/strings.en.js exactly.
 * Verified automatically by: node tests/test_i18n.js
 */
(function (root) {
  'use strict';

  var strings = {
    meta: {
      pageTitle: 'FIRST HOUR',
      neutralTitle: 'Notes',
      langLabel: 'Zaban',
      skipLink: 'Seedha main content par jayein'
    },
    theme: {
      toDark: 'Dark mode on karein',
      toLight: 'Light mode on karein'
    },
    nav: {
      start: 'Home',
      plan: 'Action plan',
      evidence: 'Saboot',
      help: 'Madad list',
      privacy: 'Privacy',
      back: 'Wapas'
    },
    actions: {
      quickExit: 'Quick exit',
      quickExitAria: 'Quick exit: page foran saaf kar ke normal screen dikhayein',
      clearEverything: 'Sab saaf karein',
      confirmClear: 'Haan, sab saaf karein',
      cancel: 'Cancel',
      openEvidence: 'Saboot checklist kholein',
      openHelp: 'Asli madad dekhein (Directory)',
      breatheStart: '3 gehri saans lein',
      breatheStop: 'Saans guide band karein',
      yourSituation: 'Your situation',
      send: 'Bhejein',
      resetChat: 'Nayi chat',
      downloadTxt: 'Download (.txt)',
      copySummary: 'Text copy',
      printSummary: 'Print / PDF',
      callNow: 'Call',
      visitSite: 'Official site',
      returnSafe: 'Main mehfooz hun — wapas jayein',
      switchSituation: 'Masla chunein'
    },
    start: {
      greeting: 'Gehri saans lein. Aap yahan mehfooz hain.',
      breatheIn: 'Aahista saans andar lein…',
      breatheHold: 'Thora sukoon se rokein…',
      breatheOut: 'Aahista saans bahar chorein…',
      breatheDone: 'Bohat khoob. Jab zaroorat ho dobara ruk jayein.',
      browseHeading: 'What’s your situation',
      browseSub: 'Short step-by-step plan ke liye card tap karein.'
    },
    crisis: {
      kicker: 'Fori Hifazat aur Madad',
      title: 'Aap ko abhi asli madad milni chahiye.',
      lead: 'Aap ki baat fori hifazat ya 18 saal se kam umar se judi hai. Meherbani kar ke neeche kisi asli madad se rabta karein.',
      reasonSelfHarm: 'Aap ne khud ko nuksan ya jeena na chahne ka zikr kiya. Aap qeemti hain aur aaj akele nahi hain.',
      reasonDanger: 'Aap ne fori jismani khatray ka zikr kiya. Foran kisi bharosemand insaan ya mehfooz jagah jayein.',
      reasonMinor: 'Is mein 18 saal se kam umar shamil ho sakta hai—bachon ki hifazat pehli tarjeeh hai. Is mein bache ki ghalti nahi.',
      step1Title: '1. Mehfooz jagah jayein',
      step1Text: 'Bharosemand family member, dost, guard ya mehfooz jagah ke qareeb jayein.',
      step2Title: '2. Kisi aik ko batayein',
      step2Text: 'Chhota message bhejein: "Mujhe abhi madad chahiye, mere sath rahein."',
      step3Title: '3. Helpline par call karein',
      step3Text: 'Trained support ya local emergency service se rabta karein.',
      helplinesHeading: 'Zaroori helplines',
      safeReturnNote: 'Sirf tab wapas jayein jab aap abhi mehfooz hon.'
    },
    plan: {
      doNowTitle: 'Abhi foran karein',
      doNotTitle: 'Yeh bilkul NA karein',
      within24Title: 'Agle 24 ghante mein'
    },
    evidence: {
      title: 'Saboot checklist',
      lead: 'Block ya delete karne se pehle saboot save karein. Sab kuch sirf is tab mein rehta hai.',
      progressLabel: 'Checklist progress',
      checklistHeading: 'Apne device par save karein',
      notesHeading: 'Ikhtiyari notes',
      notesPrivacy: 'Jo khana chahein khali chorein. Sirf mehfooz device par export karein.',
      fieldPlatform: 'Platform(s)',
      fieldPlatformPh: 'Maslan: Instagram, WhatsApp, Snapchat',
      fieldAccount: 'Username, link ya phone number',
      fieldAccountPh: 'Maslan: @username, link, ya number',
      fieldDateTime: 'Kab shuru hua?',
      fieldDateTimePh: 'Maslan: 19 Dec 2026, raat 8:30',
      fieldNotes: 'Mukhtasar haqaiq',
      fieldNotesPh: 'Unhon ne kya bheja, manga ya dhamki di…',
      exportHeading: 'Live .txt preview',
      exportSafetyWarning: 'Shared phone par khuli file aisi jagah save na karein jahan koi dekh sake.',
      downloadedToast: 'Summary download ho gayi.',
      copiedToast: 'Summary copy ho gayi.',
      copyErrorToast: 'Auto-copy nahi hua — neeche text select karein.',
      printToast: 'Print dialog khul raha hai…',
      exportHeader: 'FIRST HOUR — ZAATI SABOOT SUMMARY',
      exportDisclaimer: 'Browser mein private tor par bani. Kuch upload nahi hua. Jama karane se pehle check karein.',
      exportSituationLabel: 'Masla',
      exportDateGenerated: 'Tareekh',
      exportChecklistLabel: 'Saboot checklist',
      exportNotesLabel: 'Darj tafseel',
      exportNotProvided: '(darj nahi)',
      exportChecked: '[Save]',
      exportUnchecked: '[Baqi]'
    },
    help: {
      title: 'Madad directory',
      lead: 'Sarkari idare, helplines, image-removal tools aur platform report pages.',
      unverifiedBanner: 'Ghair tasdeeq-shuda tafseel — numbers aur links badal sakte hain. Istemaal se pehle dobara check karein.',
      searchLabel: 'Helplines aur platforms search karein',
      searchPlaceholder: 'Search (FIA, Instagram, 1991…)',
      filterAll: 'Sab',
      filterAuthority: 'Sarkari',
      filterSupport: 'Support',
      filterChild: '18 se kam',
      filterMental: 'Zehni sehat',
      filterRemoval: 'Image removal',
      filterPlatform: 'Platforms',
      emptyTitle: 'Koi result nahi mila',
      emptyBody: 'Koi aur lafz search karein ya "Sab" tap karein.',
      unverifiedTag: 'Unverified',
      verifiedTag: 'Tasdeeq-shuda',
      lastCheckedLabel: 'Aakhri check',
      notCheckedYet: 'Abhi nahi',
      phoneMissingNote: 'Number tasdeeq ke intezar mein — neeche official link dekhein.'
    },
    chat: {
      modeDemoLabel: 'Offline demo guide · Is device par rehta hai',
      modeLiveLabel: 'Live proxy guide · Pehle local safety filter chalta hai',
      disclaimerOnce: 'Automated first-response guide — therapist, wakeel ya emergency service nahi. Demo mode mein data kahin nahi jata.',
      inputLabel: 'Apna message likhein',
      inputPlaceholder: 'Batayein kya hua (English ya Roman Urdu)…',
      typing: 'Sukoon bhara jawab ban raha hai…',
      youLabel: 'Aap',
      guideLabel: 'FIRST HOUR',
      emptyError: 'Pehle aik chhota message likhein.',
      liveFallbackNote: 'Live proxy set nahi hai, is liye offline demo mode se jawab diya gaya.',
      resetToast: 'Chat saaf ho gayi.',
      crisisRedirectNotice: 'Aap ki hifazat ke liye foran emergency madad screen khol di.'
    },
    privacy: {
      title: 'Privacy aur ikhtiyar',
      lead: 'Zyada privacy ke liye banayi gayi. Screen par kya rahe, yeh aap ke hath mein hai.',
      storedTitle: 'Device par save hota hai',
      storedItem1: 'Sirf zaban (fh_lang) aur theme (fh_theme) localStorage mein save hota hai.',
      storedItem2: 'Chat, checklist ticks aur notes sirf is tab ki RAM mein rehte hain.',
      storedItem3: 'Refresh, tab band, Quick exit ya Sab saaf karein se session mit jata hai.',
      notDoneTitle: 'Kabhi nahi hota',
      notDoneItem1: 'Koi account, login ya password nahi.',
      notDoneItem2: 'Koi analytics, tracking, ads ya cookies nahi.',
      notDoneItem3: 'Offline mode mein server par kuch upload nahi.',
      notDoneItem4: 'Browser mein koi API key nahi.',
      clearTitle: 'Sab saaf karein',
      clearBody: 'Chat, checklist, notes, masla, zaban aur saved theme setting sab mit jayegi.',
      clearConfirmTitle: 'Tamam session data aur settings saaf karein?',
      clearConfirmBody: 'Unsaved summary foran hat jayegi.',
      clearedToast: 'Sab saaf ho gaya.'
    },
    footer: {
      privacyNote: 'Private static guide · No tracking · No cookies'
    },
    neutral: {
      title: 'Study Notes',
      subtitle: 'Reading reminders aur hafte ke zaroori kaam.',
      item1: 'Jummay se pehle chapter 4 ke notes revise karne hain.',
      item2: 'Laptop folders organize kar ke assignments ka backup lena hai.',
      item3: 'Agle Peer ko library ki kitabein wapas karni hain.',
      item4: 'Group presentation ka outline banana hai.',
      note: 'Tip: Aap kisi bhi waqt yeh browser tab band kar sakte hain.'
    }
  };

  if (typeof module === 'object' && module.exports) {
    module.exports = strings;
  }
  root.FH = root.FH || {};
  root.FH.strings = root.FH.strings || {};
  root.FH.strings['roman-ur'] = strings;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));
