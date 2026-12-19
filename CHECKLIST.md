# FIRST HOUR — Human Verification Checklist (Before Public Launch)

Every helpline and platform reporting link in `data/helplines.js` is intentionally marked `"verified": false` and `"lastChecked": null`. A human teammate MUST verify each item below before launching publicly.

## 1. Helplines & Reporting Links (`data/helplines.js`)

- [ ] **FIA Cyber Crime Wing (Pakistan)** (`id: fia-cybercrime`)
  - Verify helpline `1991` (confirm whether active or updated under NCCIA / national cybercrime authority).
  - Verify complaint portal URL: `https://complaint.fia.gov.pk/`
  - Add confirmed operating hours and regional cybercrime reporting center guidance.
  - Set `verified: true` and `lastChecked: "YYYY-MM-DD"`.

- [ ] **Digital Rights Foundation — Cyber Harassment Helpline** (`id: drf-helpline`)
  - Confirm current toll-free phone number (currently left blank `""` on purpose).
  - Verify official site `https://digitalrightsfoundation.pk/` and direct helpline page.
  - Confirm operating hours, email address, and supported languages.
  - Set `verified: true` and `lastChecked: "YYYY-MM-DD"`.

- [ ] **Madadgaar National Helpline (Children & Youth)** (`id: madadgaar-1098`)
  - Confirm `1098` availability, operating hours, and provincial coverage.
  - Add official website URL if active.
  - Set `verified: true` and `lastChecked: "YYYY-MM-DD"`.

- [ ] **Umang Mental Health Helpline (Pakistan)** (`id: umang-mental-health`)
  - Confirm current phone number (currently left blank `""` on purpose).
  - Verify official website URL, operating hours (24/7 vs scheduled), and call cost.
  - Set `verified: true` and `lastChecked: "YYYY-MM-DD"`.

- [ ] **StopNCII.org (Adults 18+)** (`id: stopncii`)
  - Verify `https://stopncii.org/` loads reliably from Pakistan networks.
  - Confirm current list of participating platforms and supported languages.
  - Set `verified: true` and `lastChecked: "YYYY-MM-DD"`.

- [ ] **Take It Down (NCMEC — Under 18)** (`id: take-it-down`)
  - Verify `https://takeitdown.ncmec.org/` loads reliably from Pakistan networks.
  - Confirm supported languages and participating platforms.
  - Set `verified: true` and `lastChecked: "YYYY-MM-DD"`.

- [ ] **Instagram — Safety & Reporting** (`id: report-instagram`)
  - Verify `https://help.instagram.com/` and consider updating to the direct impersonation / hacked / intimate-image reporting forms.

- [ ] **Facebook — Help & Reporting** (`id: report-facebook`)
  - Verify `https://www.facebook.com/help/` and consider updating to direct reporting links.

- [ ] **Snapchat — Safety & Support** (`id: report-snapchat`)
  - Verify `https://help.snapchat.com/` and direct sextortion / impersonation reporting flow.

- [ ] **WhatsApp — Report & Security** (`id: report-whatsapp`)
  - Verify `https://faq.whatsapp.com/` and direct abuse/recovery guide URLs.

- [ ] **X (formerly Twitter) — Safety & Rules** (`id: report-x`)
  - Verify `https://help.x.com/` and direct private-media / impersonation reporting links.

- [ ] **TikTok — Support & Privacy Reporting** (`id: report-tiktok`)
  - Verify `https://support.tiktok.com/` and direct privacy/impersonation reporting form.

## 2. Language, Legal & Clinical Review

- [ ] Have a native Roman Urdu reviewer read all strings in `data/strings.roman-ur.js`, `data/situations.js`, and `data/flows.js` for tone, warmth, and clarity (avoiding judgemental wording).
- [ ] Have a mental health professional or crisis counsellor review `crisis` copy and `data/crisis-terms.js` for regional phrasing (including Urdu slang or code-mixed expressions common among students in Pakistan).
- [ ] Have a digital-rights / legal advisor in Pakistan confirm that the Action Plans accurately reflect local reporting realities (e.g., preserving uncropped evidence before blocking).
- [ ] Re-run `node tests/test_safety.js`, `node tests/test_i18n.js`, and `node tests/test_data.js` after any edit.

## 3. Deployment & Device Testing

- [ ] Test double-clicking `index.html` (`file://`) on Windows Chrome, macOS Safari, and Android Chrome.
- [ ] Test Quick Exit button and double-`Escape` shortcut on every screen.
- [ ] Decide whether `config.quickExitUrl` should stay `''` (offline-safe neutral cover screen) or redirect to a neutral external URL when deployed online.
- [ ] Verify print-to-PDF output of the Evidence Summary on mobile and desktop.
- [ ] Verify screen-reader traversal (TalkBack on Android / VoiceOver on iOS) and keyboard-only Tab navigation.
- [ ] If enabling `assistantMode: 'live'`, deploy a backend proxy with strict rate limiting, zero message logging, and API keys stored ONLY in server environment variables.
