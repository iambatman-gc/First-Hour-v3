/**
 * FIRST HOUR — Scripted Offline Assistant Flows (Demo Mode)
 * Driven by js/ai.js after js/safety.js has already checked for crisis terms.
 *
 * Ethical guardrails baked into every reply:
 * - Validates feelings briefly.
 * - Explicitly reassures it is not the user's fault.
 * - Encourages telling a trusted friend, adult, or helpline.
 * - Points directly to practical steps & real help (Action plan / Evidence / Help).
 * - NEVER promises content removal, legal guarantees, paying, confronting,
 *   diagnosing, or hiding the problem.
 */
(function (root) {
  'use strict';

  var flows = {
    greeting: {
      en: 'I am here with you. Take your time—you can tell me briefly what happened, or tap one of the quick options below. Remember, nothing you write here is uploaded anywhere in demo mode.',
      'roman-ur': 'Main aap ke sath hun. Sukoon se waqt lein—aap mukhtasar bata sakte hain ke kya hua hai, ya neeche se koi quick option chun lein. Demo mode mein aap ki koi baat kahin upload nahi hoti.'
    },

    quickPrompts: {
      en: [
        'Someone is blackmailing me for money with photos',
        'They are threatening to leak my pictures',
        'I feel so ashamed and scared to tell my family',
        'Should I just pay them so they stop?',
        'My account was hacked',
        'How do I save proof properly?'
      ],
      'roman-ur': [
        'Koi meri tasveeron se paise ke liye blackmail kar raha hai',
        'Woh meri tasveerein leak karne ki dhamki de rahe hain',
        'Mujhe bohat sharm aur dar lag raha hai family ko batane mein',
        'Kya main paise de dun taake baat khatam ho?',
        'Mera account hack ho gaya hai',
        'Saboot sahi tareeqay se kaise save karun?'
      ]
    },

    intents: [
      {
        id: 'pay_pressure',
        keywords: ['pay', 'paid', 'money', 'jazzcash', 'easypaisa', 'bank', 'transfer', 'send money', 'paise', 'paisay', 'rupay', 'rupees', 'de dun', 'dedun', 'bhugtan', 'gift card'],
        reply: {
          en: 'It makes total sense that you just want this fear to stop—and this is not your fault. Please know that paying a blackmailer almost never makes them delete anything; usually it makes them come back demanding more.\n\nInstead, pause all replies, save screenshots of their demands and payment details, and talk to one trusted friend, adult, or helpline so you do not carry this alone.',
          'roman-ur': 'Yeh bilkul samajh aata hai ke aap bas chahte hain yeh khauf jaldi khatam ho—aur is mein aap ki ghalti nahi. Lekin blackmailer ko paise dene se woh kuch delete nahi karte; aksar aur zyada mutalba shuru kar dete hain.\n\nIs ke bajaye jawab dena rokein, un ke mutalbay aur payment details ke screenshots save karein, aur kisi aik bharosemand dost, bare ya helpline ko batayein taake aap akele na rahein.'
        },
        actions: [
          { type: 'nav', target: 'plan', situation: 'blackmail', label: { en: 'Open blackmail plan', 'roman-ur': 'Blackmail plan kholein' } },
          { type: 'nav', target: 'evidence', label: { en: 'Save evidence checklist', 'roman-ur': 'Saboot checklist kholein' } },
          { type: 'nav', target: 'help', label: { en: 'See real helplines', 'roman-ur': 'Helplines dekhein' } }
        ]
      },
      {
        id: 'shame_family',
        keywords: ['ashamed', 'shame', 'embarrassed', 'scared', 'afraid', 'family', 'parents', 'father', 'mother', 'tell anyone', 'hide', 'secret', 'izzat', 'sharm', 'sharminda', 'dar', 'khauf', 'ghar walay', 'ghar wale', 'ammi', 'abbu', 'walidain', 'kisi ko nahi'],
        reply: {
          en: 'Feeling scared or ashamed right now is a very human reaction to being pressured—it does not mean you did something unforgivable. What someone else is choosing to do to you is their wrongdoing, not your fault.\n\nYou do not have to announce this to everyone. Start with just one safe person—a trusted sibling, close friend, counsellor, or a confidential helpline like Digital Rights Foundation or Umang—so you have someone steady in your corner.',
          'roman-ur': 'Is waqt dar ya sharmindagi mehsoos hona bilkul fitri hai—lekin is ka yeh matlab nahi ke aap ne koi na-qabil-e-maafi ghalti ki. Doosra shakhs jo kar raha hai woh us ka jurm hai, aap ki ghalti nahi.\n\nSab ko batana zaroori nahi. Bas kisi aik mehfooz insaan se shuru karein—koi bharosemand behan/bhai, qareebi dost, counsellor, ya raazdaari se madad dene wali helpline (jaise DRF ya Umang)—taake aap akele na hon.'
        },
        actions: [
          { type: 'nav', target: 'help', label: { en: 'View confidential helplines', 'roman-ur': 'Helplines dekhein' } },
          { type: 'nav', target: 'plan', label: { en: 'Read calm action plan', 'roman-ur': 'Action plan parhein' } }
        ]
      },
      {
        id: 'evidence_help',
        keywords: ['screenshot', 'proof', 'evidence', 'save', 'delete', 'record', 'export', 'saboot', 'bachao', 'record', 'mitana', 'mitye', 'link', 'url'],
        reply: {
          en: 'Saving proof before deleting or blocking is one of the calmest, strongest steps you can take—and this situation is not your fault. Keep full, uncropped screenshots showing usernames, profile URLs, phone numbers, dates, and demands.\n\nWhen you have saved what you need, tell someone you trust and consider sharing that summary with official help (FIA 1991 or DRF) rather than confronting the person yourself.',
          'roman-ur': 'Delete ya block karne se pehle saboot bachana sab se samajhdari ka qadam hai—aur is mein aap ki koi ghalti nahi. Poore screenshots lein jin mein username, profile link, phone number, tareekh aur dhamki saaf dikhe.\n\nSaboot save karne ke baad kisi bharosemand insaan ko batayein aur khud bahas karne ke bajaye official help (FIA 1991 ya DRF) se rabta karein.'
        },
        actions: [
          { type: 'nav', target: 'evidence', label: { en: 'Open evidence checklist', 'roman-ur': 'Saboot checklist kholein' } },
          { type: 'nav', target: 'help', label: { en: 'Where to report', 'roman-ur': 'Kahan report karein' } }
        ]
      },
      {
        id: 'blackmail_images',
        keywords: ['blackmail', 'sextortion', 'nude', 'nudes', 'intimate', 'private photo', 'private pic', 'video', 'exposed', 'tasveer', 'tasveeren', 'photo', 'photos', 'pics', 'gandi', 'viral', 'leak', 'leaked', 'expose', 'dhamki'],
        reply: {
          en: 'I am really sorry this is happening to you. Feeling panicked right now is completely understandable—and please remember, this is not your fault.\n\nDo not pay, do not send more images, and do not delete the chat before saving screenshots. If you are 18+, StopNCII.org can help protect images using a private hash on your device (though no service can guarantee complete removal). Please also loop in one trusted friend or adult and reach out to FIA Cyber Crime Wing (1991) or DRF Helpline.',
          'roman-ur': 'Mujhe afsos hai ke aap is mushkil se guzar rahe hain. Ghabrahat hona bilkul fitri hai—aur yaad rakhein ke is mein aap ki koi ghalti nahi.\n\nPaise na dein, mazeed tasveerein na bhejein, aur saboot save kiye baghair chat delete na karein. Agar aap 18+ hain to StopNCII.org tasveer upload kiye baghair hash bana kar madad kar sakta hai (halanke koi service poori tarah removal ki guarantee nahi de sakti). Kisi aik bharosemand insaan ko shamil karein aur FIA (1991) ya DRF Helpline se rabta karein.'
        },
        actions: [
          { type: 'nav', target: 'plan', situation: 'blackmail', label: { en: 'Open step-by-step plan', 'roman-ur': 'Step-by-step plan kholein' } },
          { type: 'nav', target: 'evidence', label: { en: 'Save proof safely', 'roman-ur': 'Saboot save karein' } },
          { type: 'nav', target: 'help', label: { en: 'Open help directory', 'roman-ur': 'Madad list kholein' } }
        ]
      },
      {
        id: 'impersonation',
        keywords: ['fake', 'impersonat', 'pretend', 'clone', 'naqli', 'fake profile', 'fake account', 'my photos', 'meri photo'],
        reply: {
          en: 'Finding a fake account using your name or photos feels awful—and it is not your fault. Save the exact profile link and screenshots of posts or messages first, then report it using the platform’s official impersonation form.\n\nYou do not need to argue under the fake posts. Let a few trusted friends know calmly so they can stay safe and report the exact same link too.',
          'roman-ur': 'Apne naam ya tasveer se naqli account dekh kar pareshani hona fitri hai—aur yeh aap ki ghalti nahi. Pehle exact profile link aur screenshots save karein, phir platform ke official impersonation form se report karein.\n\nFake posts par bahas karne ki zaroorat nahi. Chand bharosemand doston ko aagah karein taake woh bhi mehfooz rahein aur us link ko report karein.'
        },
        actions: [
          { type: 'nav', target: 'plan', situation: 'impersonation', label: { en: 'Fake profile plan', 'roman-ur': 'Fake profile plan' } },
          { type: 'nav', target: 'help', label: { en: 'Platform report links', 'roman-ur': 'Platform links dekhein' } }
        ]
      },
      {
        id: 'hacked',
        keywords: ['hack', 'hacked', 'stolen', 'otp', 'code', 'password', 'locked out', 'login', 'whatsapp', 'instagram', 'facebook', 'email', 'qabza', 'chori'],
        reply: {
          en: 'Losing access to an account is stressful, especially when you worry who else might see your messages—and it is not your fault. Start with your main email first: change the password, sign out other devices, and turn on two-step verification.\n\nPlease avoid paying anyone online who promises to "hack it back." Tell a trusted friend or family member so they ignore suspicious messages, and use only official platform recovery pages.',
          'roman-ur': 'Account ka access kho jana bohat tension deta hai—aur is mein aap ki ghalti nahi. Sab se pehle apni main email mehfooz karein: password badlein, baqi devices log out karein aur two-step verification on karein.\n\nOnline "account wapas la dene walon" ko paise na dein. Bharosemand doston ko bata dein ke koi mashkook message ya OTP request ignore karein, aur sirf official recovery page use karein.'
        },
        actions: [
          { type: 'nav', target: 'plan', situation: 'hacked', label: { en: 'Hacked account plan', 'roman-ur': 'Hacked account plan' } },
          { type: 'nav', target: 'help', label: { en: 'Official help centers', 'roman-ur': 'Official help links' } }
        ]
      },
      {
        id: 'harassment',
        keywords: ['harass', 'harassment', 'stalk', 'stalking', 'bully', 'abuse', 'abusive', 'comment', 'tang', 'badtameezi', 'gali', 'picha', 'peecha', 'doxx'],
        reply: {
          en: 'Nobody deserves repeated harassment or threats, and this is not your fault. Save clear screenshots of the messages and profile link before muting or blocking to protect your peace.\n\nPlease tell a trusted friend, family member, or campus focal person so you are supported, and consider reporting through the platform and DRF Helpline or FIA (1991).',
          'roman-ur': 'Kisi ko bhi musalsal harassment ya dhamkiyan jhelni nahi chahiyein—yeh aap ki ghalti nahi. Mute ya block karne se pehle messages aur profile link ke saaf screenshots lein.\n\nKisi bharosemand dost, family member ya university focal person ko batayein aur platform, DRF Helpline ya FIA (1991) par report karne par ghor karein.'
        },
        actions: [
          { type: 'nav', target: 'plan', situation: 'harassment', label: { en: 'Harassment plan', 'roman-ur': 'Harassment plan' } },
          { type: 'nav', target: 'evidence', label: { en: 'Save evidence', 'roman-ur': 'Saboot save karein' } }
        ]
      },
      {
        id: 'confront_check',
        keywords: ['confront', 'fight', 'beat', 'expose him', 'expose her', 'revenge', 'badla', 'larai', 'jawab dun', 'threaten back', 'police'],
        reply: {
          en: 'It is understandable to feel angry when someone tries to hurt you, and none of this is your fault. Still, confronting or threatening the person back almost always escalates the risk and never guarantees they will stop.\n\nThe safest move is saving proof calmly, looping in a trusted adult or friend, and letting official reporting channels handle the next step.',
          'roman-ur': 'Jab koi aap ko nuksan pohanchana chahe to ghussa aana fitri hai—aur yeh aap ki ghalti nahi. Lekin khud larai karne, badla lene ya dhamki dene se khatra aksar aur barh jata hai.\n\nSab se mehfooz tareeqa hai ke sukoon se saboot save karein, kisi bharosemand bare ya dost ko batayein, aur qanooni ya platform reporting ke zariye agla qadam uthayein.'
        },
        actions: [
          { type: 'nav', target: 'plan', label: { en: 'Review safe action plan', 'roman-ur': 'Safe plan dekhein' } },
          { type: 'nav', target: 'help', label: { en: 'Official reporting help', 'roman-ur': 'Official madad dekhein' } }
        ]
      },
      {
        id: 'report_where',
        keywords: ['report', 'fia', 'drf', 'helpline', 'call', 'number', 'who can help', 'kahan', 'shikayat', 'madad', 'contact', 'umang', 'madadgaar'],
        reply: {
          en: 'Reaching out for real help takes courage—and remember, you did not cause this. You can check the Help Directory for FIA Cyber Crime Wing (1991), Digital Rights Foundation Cyber Harassment Helpline, Umang mental health support, Madadgaar (1098) for under-18 cases, and official platform reporting pages.\n\nPlease double-check helpline details before calling, since the directory entries are still flagged for final human verification. Talking to one trusted person while you report makes it much easier.',
          'roman-ur': 'Asli madad mangna himmat ka kaam hai—aur yaad rakhein, is ki wajah aap nahi hain. Aap Help Directory mein FIA Cyber Crime Wing (1991), DRF Helpline, Umang, 18 saal se kam ke liye Madadgaar (1098) aur official platform report pages dekh sakte hain.\n\nCall karne se pehle details dobara check zaroor karein kyunke directory entries abhi tasdeeq ke marhale mein hain. Report karte waqt kisi bharosemand insaan ko sath rakhna asani deta hai.'
        },
        actions: [
          { type: 'nav', target: 'help', label: { en: 'Open help directory', 'roman-ur': 'Madad list kholein' } },
          { type: 'nav', target: 'evidence', label: { en: 'Prepare evidence summary', 'roman-ur': 'Saboot summary banayein' } }
        ]
      }
    ],

    fallback: {
      reply: {
        en: 'Thank you for trusting me with that. Feeling overwhelmed right now is completely understandable, and whatever happened, this is not your fault.\n\nI cannot give legal advice or promise outcomes, but you do not have to solve everything alone. Start by saving screenshots of what worried you, avoid paying or confronting anyone, tell one trusted friend or adult, and check the action plan or help directory below.',
        'roman-ur': 'Batane ka shukriya. Is waqt pareshan hona bilkul samajh aata hai, aur jo bhi hua ho, is mein aap ki ghalti nahi.\n\nMain qanooni guarantee nahi de sakta, magar aap ko sab kuch akele hal karne ki zaroorat nahi. Jo baat pareshan kar rahi hai us ke screenshots bachayein, paise dene ya bahas karne se bachein, kisi aik bharosemand dost ya bare ko batayein, aur neeche action plan ya madad directory dekhein.'
      },
      actions: [
        { type: 'nav', target: 'plan', situation: 'not_sure', label: { en: 'Open calm action plan', 'roman-ur': 'Action plan kholein' } },
        { type: 'nav', target: 'evidence', label: { en: 'Evidence checklist', 'roman-ur': 'Saboot checklist' } },
        { type: 'nav', target: 'help', label: { en: 'Real helplines', 'roman-ur': 'Asli helplines' } }
      ]
    }
  };

  if (typeof module === 'object' && module.exports) {
    module.exports = flows;
  }
  root.FH = root.FH || {};
  root.FH.flows = flows;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));
