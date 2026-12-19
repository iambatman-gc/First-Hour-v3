/**
 * FIRST HOUR — Situations, Punchy Action Plans & Evidence Checklist Items
 * Bilingual content: 'en' (English) and 'roman-ur' (Roman Urdu).
 *
 * Scannable format:
 *   - Do right now: 3–4 short bullets
 *   - Do NOT do:    3–4 short bullets
 *   - Within 24h:   2–3 short bullets
 */
(function (root) {
  'use strict';

  var situations = [
    {
      id: 'blackmail',
      icon: 'image',
      title: {
        en: 'Blackmail with images',
        'roman-ur': 'Tasveeron se blackmail'
      },
      shortDesc: {
        en: 'Demands for money or more photos.',
        'roman-ur': 'Paise ya mazeed tasveeron ka mutalba.'
      },
      reassurance: {
        en: 'This is a crime and not your fault. Paying rarely stops demands—saving proof puts control back in your hands.',
        'roman-ur': 'Yeh jurm hai, aap ki ghalti nahi. Paise dene se blackmail nahi rukta—saboot bachayein.'
      },
      doNow: {
        en: [
          { title: 'Pause before replying.', text: 'You do not owe them a fast response.' },
          { title: 'Screenshot everything first.', text: 'Profile, username, messages, phone number, and payment IDs.' },
          { title: 'Mute, do not delete.', text: 'Silence alerts so you can think while keeping proof.' },
          { title: 'Lock your accounts.', text: 'Switch to private, hide friends lists, and enable 2FA.' }
        ],
        'roman-ur': [
          { title: 'Jawab dene se ruk jayein.', text: 'Foran reply karna zaroori nahi.' },
          { title: 'Pehle screenshots save karein.', text: 'Profile, username, messages, number aur payment details.' },
          { title: 'Mute karein, delete na karein.', text: 'Notifications band karein taake saboot mehfooz rahein.' },
          { title: 'Accounts lock karein.', text: 'Profile private karein, friends list chhupayein, 2FA on karein.' }
        ]
      },
      doNot: {
        en: [
          { title: 'Do not pay.', text: 'Money almost always leads to bigger demands.' },
          { title: 'Do not send more images.', text: 'Even if they promise to delete what they have.' },
          { title: 'Do not delete or block before saving proof.', text: 'Reporting needs the original details.' },
          { title: 'Do not reply in anger.', text: 'Arguing escalates pressure.' }
        ],
        'roman-ur': [
          { title: 'Paise bilkul na dein.', text: 'Paise dene se aur zyada mutalba shuru hota hai.' },
          { title: 'Mazeed tasveerein na bhejein.', text: 'Delete karne ke jhoote waday par yaqeen na karein.' },
          { title: 'Saboot se pehle delete ya block na karein.', text: 'Report ke liye record zaroori hai.' },
          { title: 'Ghusse mein jawab na dein.', text: 'Bahas se baat aur bigarti hai.' }
        ]
      },
      within24Hours: {
        en: [
          { title: 'Tell one trusted person.', text: 'A friend, sibling, parent, or helpline—do not carry this alone.' },
          { title: 'Use image-protection tools.', text: 'Adults (18+): StopNCII.org. Under 18: Take It Down + Madadgaar 1098.' },
          { title: 'Report with saved proof.', text: 'Contact FIA (1991), DRF Helpline, and the platform.' }
        ],
        'roman-ur': [
          { title: 'Kisi aik bharosemand insaan ko batayein.', text: 'Dost, behan/bhai, walidain ya helpline—akele na rahein.' },
          { title: 'Image protection use karein.', text: '18+: StopNCII.org. 18 se kam: Take It Down + Madadgaar 1098.' },
          { title: 'Saboot ke sath report karein.', text: 'FIA (1991), DRF Helpline aur platform par shikayat karein.' }
        ]
      },
      suggestedHelplines: ['fia-cybercrime', 'drf-helpline', 'stopncii', 'take-it-down', 'umang-mental-health']
    },
    {
      id: 'leak_threat',
      icon: 'alert',
      title: {
        en: 'Threats to leak',
        'roman-ur': 'Leak ki dhamki'
      },
      shortDesc: {
        en: 'Threatened or already shared online.',
        'roman-ur': 'Post karne ki dhamki ya leak ho chuka.'
      },
      reassurance: {
        en: 'Take a steady breath. There are clear steps to slow the spread and protect yourself—even if something is already online.',
        'roman-ur': 'Gehri saans lein. Agar kuch online aa bhi gaya hai to usay rokne aur report karne ke wazeh qadam hain.'
      },
      doNow: {
        en: [
          { title: 'Save every link and screenshot.', text: 'Record full URLs, usernames, dates, and times.' },
          { title: 'Report the post inside the app.', text: 'Pick privacy, harassment, or non-consensual image.' },
          { title: 'Tighten privacy settings.', text: 'Limit tags, comments, and messages from strangers.' }
        ],
        'roman-ur': [
          { title: 'Har link aur screenshot save karein.', text: 'Poora URL, username, tareekh aur waqt note karein.' },
          { title: 'App ke andar post report karein.', text: 'Privacy ya non-consensual image option chunein.' },
          { title: 'Privacy settings sakht karein.', text: 'Ajnabi tags, comments aur DMs band karein.' }
        ]
      },
      doNot: {
        en: [
          { title: 'Do not pay "removal hackers".', text: 'Guaranteed deletion offers are almost always scams.' },
          { title: 'Do not forward the link widely.', text: 'Share proof only with trusted support or authorities.' },
          { title: 'Do not rely on deleting your own account.', text: 'That does not remove copies on other profiles.' }
        ],
        'roman-ur': [
          { title: '"Delete karne walon" ko paise na dein.', text: 'Guaranteed removal ke daway aksar fraud hote hain.' },
          { title: 'Link zyada logon ko forward na karein.', text: 'Sirf bharosemand madadgar ya idare ko bhejein.' },
          { title: 'Sirf apna account delete na karein.', text: 'Is se doosron ke posts nahi hatte.' }
        ]
      },
      within24Hours: {
        en: [
          { title: 'Start StopNCII.org (18+) or Take It Down (under 18).', text: 'Device-side hashing helps participating platforms block copies.' },
          { title: 'Submit official reports with URLs.', text: 'Contact FIA (1991) and DRF Cyber Harassment Helpline.' },
          { title: 'Check in with someone you trust.', text: 'Reach out to Umang if stress feels heavy.' }
        ],
        'roman-ur': [
          { title: 'StopNCII.org (18+) ya Take It Down (18 se kam) use karein.', text: 'Hash se participating platforms copies rokne mein madad karte hain.' },
          { title: 'Links ke sath report jama karein.', text: 'FIA (1991) aur DRF Helpline se rabta karein.' },
          { title: 'Kisi bharosemand insaan se baat karein.', text: 'Zyada pareshani mein Umang helpline dekhein.' }
        ]
      },
      suggestedHelplines: ['stopncii', 'take-it-down', 'fia-cybercrime', 'drf-helpline', 'report-instagram', 'report-facebook']
    },
    {
      id: 'harassment',
      icon: 'message',
      title: {
        en: 'Harassment or abuse',
        'roman-ur': 'Harassment ya badtameezi'
      },
      shortDesc: {
        en: 'Unwanted messages, stalking, or threats.',
        'roman-ur': 'Musalsal ghalat messages ya dhamkiyan.'
      },
      reassurance: {
        en: 'You deserve to feel safe online. Save a clean record and cut off easy contact.',
        'roman-ur': 'Mehfooz rehna aap ka haq hai. Record save karein aur rabta band karein.'
      },
      doNow: {
        en: [
          { title: 'Screenshot messages with timestamps.', text: 'Include the sender’s username, link, or number.' },
          { title: 'Mute, restrict, or block after saving.', text: 'Protect your peace right away.' },
          { title: 'Hide personal details online.', text: 'Remove phone number, address, campus, and live location.' }
        ],
        'roman-ur': [
          { title: 'Waqt ke sath screenshots lein.', text: 'Sender ka username, link ya number dikhna chahiye.' },
          { title: 'Save karne ke baad mute ya block karein.', text: 'Apna sukoon foran bachayein.' },
          { title: 'Personal maloomat chhupayein.', text: 'Phone number, pata, university aur live location hide karein.' }
        ]
      },
      doNot: {
        en: [
          { title: 'Do not keep debating them.', text: 'Reactions encourage more harassment.' },
          { title: 'Do not meet in person to settle it.', text: 'Physical safety always comes first.' },
          { title: 'Do not post live locations or routines.', text: 'Pause real-time check-ins until calm.' }
        ],
        'roman-ur': [
          { title: 'Bahas ya safai na dein.', text: 'Reaction se tang karne walon ko hosla milta hai.' },
          { title: 'Masla suljhane ke liye akele na milein.', text: 'Jismani hifazat sab se pehle hai.' },
          { title: 'Live location post na karein.', text: 'Halaat behtar hone tak real-time updates rokein.' }
        ]
      },
      within24Hours: {
        en: [
          { title: 'Loop in a trusted person.', text: 'Share details with a friend, family member, or campus focal person.' },
          { title: 'Report on every platform used.', text: 'Attach saved screenshots where allowed.' },
          { title: 'Contact DRF Helpline or FIA (1991).', text: 'Especially if threats continue or escalate.' }
        ],
        'roman-ur': [
          { title: 'Kisi bharosemand insaan ko batayein.', text: 'Dost, ghar wale ya campus focal person ko shamil karein.' },
          { title: 'Har mutalliqa platform par report karein.', text: 'Mumkin ho to screenshots sath lagayein.' },
          { title: 'DRF Helpline ya FIA (1991) se rabta karein.', text: 'Khas kar jab dhamkiyan ruk nahi rahin.' }
        ]
      },
      suggestedHelplines: ['drf-helpline', 'fia-cybercrime', 'umang-mental-health', 'report-whatsapp', 'report-instagram', 'report-tiktok']
    },
    {
      id: 'impersonation',
      icon: 'user-x',
      title: {
        en: 'Fake profile',
        'roman-ur': 'Fake profile'
      },
      shortDesc: {
        en: 'Someone pretending to be you.',
        'roman-ur': 'Aap ke naam ya photo se naqli account.'
      },
      reassurance: {
        en: 'Fake profiles are common and platforms prioritize reports from the real person.',
        'roman-ur': 'Fake profiles aam masla hain aur asal shakhs ki report ko tarjeeh milti hai.'
      },
      doNow: {
        en: [
          { title: 'Copy the exact profile URL and screenshot.', text: 'Capture bio, handle, and stolen photos before they rename it.' },
          { title: 'File an impersonation report.', text: 'Use the platform’s official impersonation form.' },
          { title: 'Warn close contacts briefly.', text: 'Tell them not to send money or info and ask them to report it.' }
        ],
        'roman-ur': [
          { title: 'Exact profile link aur screenshot lein.', text: 'Naam badalne se pehle bio aur photos capture karein.' },
          { title: 'Official impersonation report karein.', text: 'Platform ke apne form se shikayat jama karein.' },
          { title: 'Qareebi logon ko mukhtasar batayein.', text: 'Koi paise ya info na bhejein aur usay report kar dein.' }
        ]
      },
      doNot: {
        en: [
          { title: 'Do not argue under the fake posts.', text: 'Comments boost the fake account’s reach.' },
          { title: 'Do not pay them to delete it.', text: 'They often make another fake account.' },
          { title: 'Do not send CNIC/ID photos to strangers.', text: 'Verify identity only inside official platform forms.' }
        ],
        'roman-ur': [
          { title: 'Fake posts ke neeche bahas na karein.', text: 'Comments se fake account zyada logon tak pohnchta hai.' },
          { title: 'Delete karwane ke paise na dein.', text: 'Woh aksar naya naqli account bana lete hain.' },
          { title: 'Ajnabiyon ko CNIC/ID photo na bhejein.', text: 'Tasdeeq sirf official form par karein.' }
        ]
      },
      within24Hours: {
        en: [
          { title: 'Search other platforms for copies.', text: 'Check Instagram, Facebook, TikTok, Snapchat, and X.' },
          { title: 'Ask 3–5 friends to report the exact URL.', text: 'Select "Pretending to be someone else."' },
          { title: 'Report to FIA (1991) if threats or scams occur.', text: 'Attach your saved screenshots and URL list.' }
        ],
        'roman-ur': [
          { title: 'Doosre platforms par check karein.', text: 'Instagram, Facebook, TikTok, Snapchat aur X search karein.' },
          { title: '3–5 doston se us link ko report karwayein.', text: '"Pretending to be someone else" select karein.' },
          { title: 'Dhamki ya fraud ho to FIA (1991) ko report karein.', text: 'Screenshots aur URLs sath rakhein.' }
        ]
      },
      suggestedHelplines: ['report-instagram', 'report-facebook', 'report-tiktok', 'report-snapchat', 'report-x', 'fia-cybercrime']
    },
    {
      id: 'hacked',
      icon: 'lock',
      title: {
        en: 'Hacked account',
        'roman-ur': 'Account hack'
      },
      shortDesc: {
        en: 'Lost access or unknown logins.',
        'roman-ur': 'Access kho gaya ya ajnabi login.'
      },
      reassurance: {
        en: 'Secure your email first—it controls almost every other account.',
        'roman-ur': 'Sab se pehle email mehfooz karein—wahi baqi accounts ki chaabi hai.'
      },
      doNow: {
        en: [
          { title: 'Lock down your main email.', text: 'Set a long new password and sign out all other devices.' },
          { title: 'Use official account recovery.', text: 'Start inside the app’s "Forgot password" or help page.' },
          { title: 'Turn on Two-Step Verification (2FA).', text: 'Save backup recovery codes offline.' },
          { title: 'Warn close contacts.', text: 'Tell them to ignore links, OTP requests, or money messages.' }
        ],
        'roman-ur': [
          { title: 'Main email foran mehfooz karein.', text: 'Naya mazboot password lagayein aur sab devices log out karein.' },
          { title: 'Official account recovery shuru karein.', text: 'Seedha app ke "Forgot password" ya help page se jayein.' },
          { title: 'Two-Step Verification (2FA) on karein.', text: 'Backup codes offline save karein.' },
          { title: 'Doston ko aagah karein.', text: 'Mashkook links, OTP ya paise ke messages ignore karein.' }
        ]
      },
      doNot: {
        en: [
          { title: 'Do not share OTP or verification codes.', text: 'Never send them to anyone—even a friend’s account.' },
          { title: 'Do not pay "recovery hackers".', text: 'Social media recovery offers are almost always scams.' },
          { title: 'Do not reuse the old password.', text: 'Change any other account sharing that password.' }
        ],
        'roman-ur': [
          { title: 'OTP ya code kisi ko na dein.', text: 'Kisi support page ya dost ke message par bhi nahi.' },
          { title: '"Recovery hackers" ko paise na dein.', text: 'Social media par aisi offers aksar dhokha hoti hain.' },
          { title: 'Purana password dobara use na karein.', text: 'Baqi accounts par bhi password badal dein.' }
        ]
      },
      within24Hours: {
        en: [
          { title: 'Review active sessions & recovery options.', text: 'Remove unknown phone numbers, emails, or linked apps.' },
          { title: 'Screenshot login alerts and uninstall unknown apps.', text: 'Keep dates handy in case you report.' },
          { title: 'Report to FIA (1991) if money or data was stolen.', text: 'Include alert screenshots and scam messages.' }
        ],
        'roman-ur': [
          { title: 'Active logins aur recovery details check karein.', text: 'Ajnabi number, email ya linked apps hata dein.' },
          { title: 'Login alerts save karein aur mashkook apps hatayein.', text: 'Tareekh note rakhein.' },
          { title: 'Paise ya data chori ho to FIA (1991) ko report karein.', text: 'Alerts aur messages ke screenshots sath rakhein.' }
        ]
      },
      suggestedHelplines: ['report-whatsapp', 'report-instagram', 'report-facebook', 'report-x', 'fia-cybercrime', 'drf-helpline']
    },
    {
      id: 'not_sure',
      icon: 'help',
      title: {
        en: 'Stay calm',
        'roman-ur': 'Stay calm'
      },
      shortDesc: {
        en: 'Something feels wrong or scary.',
        'roman-ur': 'Kuch ghalat ya darawna lag raha hai.'
      },
      reassurance: {
        en: 'You do not need the right label to start. Keep proof, stay calm, and take one step.',
        'roman-ur': 'Category jan-na zaroori nahi. Saboot rakhein, sukoon se aik qadam uthayein.'
      },
      doNow: {
        en: [
          { title: 'Pause for a minute.', text: 'Do not make big choices during the first rush of panic.' },
          { title: 'Save screenshots of what worried you.', text: 'Profiles, messages, links, phone numbers, and dates.' },
          { title: 'Keep everything as-is for now.', text: 'Do not pay, send more info, or wipe chats yet.' }
        ],
        'roman-ur': [
          { title: 'Aik minute ruk jayein.', text: 'Ghabrahat ke pehle lamhon mein bara faisla na karein.' },
          { title: 'Jo pareshan kar raha hai us ke screenshots lein.', text: 'Profile, messages, links, number aur tareekh.' },
          { title: 'Abhi kuch delete na karein.', text: 'Na paise dein, na mazeed maloomat bhejein.' }
        ]
      },
      doNot: {
        en: [
          { title: 'Do not carry this alone.', text: 'One trusted person makes options much clearer.' },
          { title: 'Do not rush to pay or share OTP codes.', text: 'Urgency is how scammers push people.' },
          { title: 'Do not trust paid "online fixers".', text: 'Stick to official platforms and real helplines.' }
        ],
        'roman-ur': [
          { title: 'Yeh bojh akele na uthayein.', text: 'Kisi aik mehfooz insaan se baat karein.' },
          { title: 'Jaldi mein paise ya OTP na bhejein.', text: 'Khauf aur jaldi dhokhay ka tareeqa hai.' },
          { title: 'Paise mangne walay "fixers" par bharosa na karein.', text: 'Official platforms aur helplines use karein.' }
        ]
      },
      within24Hours: {
        en: [
          { title: 'Talk to a trusted friend, adult, or helpline.', text: 'They can help pick the right plan with you.' },
          { title: 'Update passwords and turn on 2FA.', text: 'Protect your email and main social accounts.' },
          { title: 'Bookmark the Help Directory.', text: 'Keep FIA (1991), DRF, and Umang handy.' }
        ],
        'roman-ur': [
          { title: 'Dost, bare ya helpline se mashwara karein.', text: 'Woh sahi plan chunne mein madad kar sakte hain.' },
          { title: 'Passwords badlein aur 2FA on karein.', text: 'Email aur main accounts mehfooz karein.' },
          { title: 'Help Directory save rakhein.', text: 'FIA (1991), DRF aur Umang ki details paas rakhein.' }
        ]
      },
      suggestedHelplines: ['drf-helpline', 'fia-cybercrime', 'umang-mental-health', 'madadgaar-1098']
    }
  ];

  // Evidence Checklist items (stored ONLY in memory during session)
  var evidenceItems = [
    {
      id: 'ev-profile',
      title: {
        en: 'Profile screenshot & full URL',
        'roman-ur': 'Profile screenshot aur poora URL'
      },
      desc: {
        en: 'Account name, @username, bio, photo, and exact link.',
        'roman-ur': 'Account naam, @username, bio, photo aur link.'
      }
    },
    {
      id: 'ev-messages',
      title: {
        en: 'Full messages and threats',
        'roman-ur': 'Poore messages aur dhamkiyan'
      },
      desc: {
        en: 'Uncropped screenshots showing dates and sender names.',
        'roman-ur': 'Bina kaate screenshots jin mein tareekh aur naam dikhein.'
      }
    },
    {
      id: 'ev-contact',
      title: {
        en: 'Phone numbers, emails, or payment IDs',
        'roman-ur': 'Phone number, email ya payment details'
      },
      desc: {
        en: 'Any WhatsApp, JazzCash, Easypaisa, or bank detail sent.',
        'roman-ur': 'WhatsApp, JazzCash, Easypaisa ya bank account number.'
      }
    },
    {
      id: 'ev-dates',
      title: {
        en: 'Date, time, and platform list',
        'roman-ur': 'Tareekh, waqt aur platforms'
      },
      desc: {
        en: 'When it started and which apps were used.',
        'roman-ur': 'Kab shuru hua aur kaun si apps istemal huin.'
      }
    },
    {
      id: 'ev-links',
      title: {
        en: 'Links to any posted content or fake profile',
        'roman-ur': 'Post ya fake account ke links'
      },
      desc: {
        en: 'Exact URL of each post, story, reel, or clone account.',
        'roman-ur': 'Har post, story, reel ya naqli profile ka exact link.'
      }
    },
    {
      id: 'ev-backup',
      title: {
        en: 'One safe backup copy',
        'roman-ur': 'Aik mehfooz backup copy'
      },
      desc: {
        en: 'Locked folder or private storage only you control.',
        'roman-ur': 'Locked folder ya private jagah sirf aap ke access mein.'
      }
    }
  ];

  var data = {
    situations: situations,
    evidenceItems: evidenceItems
  };

  if (typeof module === 'object' && module.exports) {
    module.exports = data;
  }
  root.FH = root.FH || {};
  root.FH.situationsData = data;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));
