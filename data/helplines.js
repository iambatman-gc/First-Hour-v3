/**
 * FIRST HOUR — Helplines & Reporting Directory (Single Source of Truth)
 *
 * SAFETY RULE:
 * - Do NOT invent phone numbers, hours, or email addresses.
 * - Every entry starts with verified: false and lastChecked: null until a human
 *   reviewer confirms the live detail (see CHECKLIST.md).
 * - Leave uncertain fields empty ('') and explain in `todo`.
 */
(function (root) {
  'use strict';

  var helplines = [
    {
      id: 'fia-cybercrime',
      category: 'authority',
      country: 'PK',
      name: {
        en: 'FIA Cyber Crime Wing (Pakistan)',
        'roman-ur': 'FIA Cyber Crime Wing (Pakistan)'
      },
      summary: {
        en: 'Pakistan’s official law-enforcement unit for online blackmail, harassment, leaked private images, impersonation, and account hacking.',
        'roman-ur': 'Online blackmail, harassment, private tasveeron ke leak, fake profile aur account hacking ke liye Pakistan ka sarkari idara.'
      },
      phone: '1991',
      url: 'https://complaint.fia.gov.pk/',
      hours: '',
      languages: 'Urdu, English',
      forCategories: ['immediate_danger', 'self_harm', 'minor_under_18', 'blackmail', 'leak_threat', 'harassment', 'impersonation', 'hacked'],
      verified: false,
      lastChecked: null,
      todo: 'Verify 1991 helpline status (check if active or replaced by NCCIA portal), confirm official complaint URL, operating hours, and regional reporting center addresses.'
    },
    {
      id: 'drf-helpline',
      category: 'support',
      country: 'PK',
      name: {
        en: 'Digital Rights Foundation — Cyber Harassment Helpline',
        'roman-ur': 'Digital Rights Foundation — Cyber Harassment Helpline'
      },
      summary: {
        en: 'Free, confidential support for people in Pakistan facing online harassment, blackmail, or non-consensual sharing of images (legal guidance, digital safety, and emotional support).',
        'roman-ur': 'Pakistan mein online harassment, blackmail ya tasveer leak hone par muft aur raazdaari se madad (qanooni rehnumai, digital safety aur jazbati support).'
      },
      phone: '',
      url: 'https://digitalrightsfoundation.pk/',
      hours: '',
      languages: '',
      forCategories: ['blackmail', 'leak_threat', 'harassment', 'impersonation', 'hacked', 'not_sure'],
      verified: false,
      lastChecked: null,
      todo: 'Verify current toll-free number, operating hours, email address, and languages offered before launch.'
    },
    {
      id: 'madadgaar-1098',
      category: 'child',
      country: 'PK',
      name: {
        en: 'Madadgaar National Helpline (Children & Youth)',
        'roman-ur': 'Madadgaar National Helpline (Bachon aur Naujawanon ke liye)'
      },
      summary: {
        en: 'Child protection helpline in Pakistan for anyone under 18 experiencing abuse, exploitation, threats, or unsafe situations.',
        'roman-ur': '18 saal se kam umar bachon aur naujawanon ke liye madad agar unhein dhamki, blackmail ya kisi khatray ka samna ho.'
      },
      phone: '1098',
      url: '',
      hours: '',
      languages: '',
      forCategories: ['minor_under_18', 'immediate_danger'],
      verified: false,
      lastChecked: null,
      todo: 'Confirm 1098 helpline availability, operating hours, coverage by province, and official website URL before launch.'
    },
    {
      id: 'umang-mental-health',
      category: 'mental_health',
      country: 'PK',
      name: {
        en: 'Umang Mental Health Helpline (Pakistan)',
        'roman-ur': 'Umang Mental Health Helpline (Pakistan)'
      },
      summary: {
        en: 'Mental health listening and crisis support line in Pakistan when panic, shame, or thoughts of self-harm feel overwhelming.',
        'roman-ur': 'Jab ghabrahat, sharmindagi ya khud ko nuksan pohanchane ke khayal zyada ho jayein to baat karne aur madad ke liye helpline.'
      },
      phone: '',
      url: '',
      hours: '',
      languages: '',
      forCategories: ['self_harm', 'harassment', 'blackmail', 'not_sure'],
      verified: false,
      lastChecked: null,
      todo: 'Verify Umang current phone number, official website URL, availability (24/7 or scheduled hours), and whether calls are free or standard rate.'
    },
    {
      id: 'stopncii',
      category: 'removal',
      country: 'GLOBAL',
      name: {
        en: 'StopNCII.org (Adults 18+)',
        'roman-ur': 'StopNCII.org (18+ Baligh afrad ke liye)'
      },
      summary: {
        en: 'Free tool for adults (18+) that creates a private hash (digital fingerprint) of an intimate image on your device—without uploading the photo—to help stop it from being shared on participating platforms.',
        'roman-ur': '18+ afrad ke liye muft tool jo aap ke phone par hi tasveer ka digital fingerprint (hash) banata hai—tasveer upload kiye baghair—taake participating platforms par usay share hone se roka ja sake.'
      },
      phone: '',
      url: 'https://stopncii.org/',
      hours: '',
      languages: 'English (check current languages)',
      forCategories: ['blackmail', 'leak_threat'],
      verified: false,
      lastChecked: null,
      todo: 'Confirm StopNCII.org URL, participating platforms list, and current availability in Pakistan.'
    },
    {
      id: 'take-it-down',
      category: 'removal',
      country: 'GLOBAL',
      name: {
        en: 'Take It Down (NCMEC — Under 18)',
        'roman-ur': 'Take It Down (NCMEC — 18 saal se kam ke liye)'
      },
      summary: {
        en: 'Free service to help remove or prevent the spread of nude, partially nude, or explicit images or videos of anyone who was under 18 when the image was taken.',
        'roman-ur': 'Agar tasveer ya video us waqt ki hai jab umar 18 saal se kam thi, to usay hatane ya phelne se rokne mein madad karne wali muft service.'
      },
      phone: '',
      url: 'https://takeitdown.ncmec.org/',
      hours: '',
      languages: 'Multiple languages (verify)',
      forCategories: ['minor_under_18', 'blackmail', 'leak_threat'],
      verified: false,
      lastChecked: null,
      todo: 'Confirm Take It Down URL, Urdu/English support, and participating platforms before launch.'
    },
    {
      id: 'report-instagram',
      category: 'platform',
      country: 'GLOBAL',
      name: {
        en: 'Instagram — Safety & Reporting',
        'roman-ur': 'Instagram — Safety aur Reporting'
      },
      summary: {
        en: 'Report blackmail, harassment, fake accounts, or private images directly in the Instagram app or Help Center.',
        'roman-ur': 'Blackmail, harassment, fake account ya private tasveeron ki report seedha Instagram app ya Help Center se karein.'
      },
      phone: '',
      url: 'https://help.instagram.com/',
      hours: '',
      languages: '',
      forCategories: ['blackmail', 'leak_threat', 'harassment', 'impersonation', 'hacked'],
      verified: false,
      lastChecked: null,
      todo: 'Verify direct URLs for impersonation, hacked account, and non-consensual intimate image reporting forms on Instagram.'
    },
    {
      id: 'report-facebook',
      category: 'platform',
      country: 'GLOBAL',
      name: {
        en: 'Facebook — Help & Reporting',
        'roman-ur': 'Facebook — Help aur Reporting'
      },
      summary: {
        en: 'Report fake profiles, blackmail messages, hacked accounts, or unwanted images through Facebook Help Center.',
        'roman-ur': 'Fake profile, blackmail messages, hacked account ya ghalat tasveeron ki report Facebook Help Center ke zariye karein.'
      },
      phone: '',
      url: 'https://www.facebook.com/help/',
      hours: '',
      languages: '',
      forCategories: ['blackmail', 'leak_threat', 'harassment', 'impersonation', 'hacked'],
      verified: false,
      lastChecked: null,
      todo: 'Verify direct reporting form URLs for Facebook impersonation, hacked recovery, and intimate images.'
    },
    {
      id: 'report-snapchat',
      category: 'platform',
      country: 'GLOBAL',
      name: {
        en: 'Snapchat — Safety & Support',
        'roman-ur': 'Snapchat — Safety aur Support'
      },
      summary: {
        en: 'Report sextortion, harassment, impersonation, or compromised accounts through Snapchat Support.',
        'roman-ur': 'Sextortion, harassment, fake account ya hack hue account ki report Snapchat Support par karein.'
      },
      phone: '',
      url: 'https://help.snapchat.com/',
      hours: '',
      languages: '',
      forCategories: ['blackmail', 'leak_threat', 'harassment', 'impersonation', 'hacked'],
      verified: false,
      lastChecked: null,
      todo: 'Verify direct Snapchat reporting URL for sextortion and impersonation.'
    },
    {
      id: 'report-whatsapp',
      category: 'platform',
      country: 'GLOBAL',
      name: {
        en: 'WhatsApp — Report & Security',
        'roman-ur': 'WhatsApp — Report aur Security'
      },
      summary: {
        en: 'Learn how to report threatening numbers, secure a stolen WhatsApp account, and enable two-step verification.',
        'roman-ur': 'Dhamki dene wale number ko report karne, hack account bachane aur two-step verification on karne ka tareeqa.'
      },
      phone: '',
      url: 'https://faq.whatsapp.com/',
      hours: '',
      languages: '',
      forCategories: ['blackmail', 'leak_threat', 'harassment', 'impersonation', 'hacked'],
      verified: false,
      lastChecked: null,
      todo: 'Verify direct WhatsApp Help Center links for reporting abuse and recovering stolen accounts.'
    },
    {
      id: 'report-x',
      category: 'platform',
      country: 'GLOBAL',
      name: {
        en: 'X (formerly Twitter) — Safety & Rules',
        'roman-ur': 'X (pehle Twitter) — Safety aur Rules'
      },
      summary: {
        en: 'Report non-consensual nudity, harassment, impersonation accounts, or hacked profiles through X Help Center.',
        'roman-ur': 'Private tasveeron, harassment, fake profile ya hacked account ki report X Help Center se karein.'
      },
      phone: '',
      url: 'https://help.x.com/',
      hours: '',
      languages: '',
      forCategories: ['blackmail', 'leak_threat', 'harassment', 'impersonation', 'hacked'],
      verified: false,
      lastChecked: null,
      todo: 'Verify direct X Help Center URLs for reporting private media and impersonation.'
    },
    {
      id: 'report-tiktok',
      category: 'platform',
      country: 'GLOBAL',
      name: {
        en: 'TikTok — Support & Privacy Reporting',
        'roman-ur': 'TikTok — Support aur Privacy Reporting'
      },
      summary: {
        en: 'Report fake accounts, bullying, privacy violations, or videos shared without your consent on TikTok.',
        'roman-ur': 'TikTok par fake account, harassment ya ijazat ke baghair lagayi gayi videos ki report karein.'
      },
      phone: '',
      url: 'https://support.tiktok.com/',
      hours: '',
      languages: '',
      forCategories: ['blackmail', 'leak_threat', 'harassment', 'impersonation', 'hacked'],
      verified: false,
      lastChecked: null,
      todo: 'Verify direct TikTok privacy violation and impersonation report form links.'
    }
  ];

  if (typeof module === 'object' && module.exports) {
    module.exports = helplines;
  }
  root.FH = root.FH || {};
  root.FH.helplines = helplines;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));
