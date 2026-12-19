# FIRST HOUR — Design & Technical Decisions

This document records every design, content, safety, and technical decision made for FIRST HOUR and the reasoning behind each choice.

## 0. Reference Prototype Status
- Checked `/reference` during STEP 0. No prototype files were present in the workspace.
- Created `reference/README.txt` so the project owner can drop reference material there later without touching application code.
- Designed features and flows directly from the product brief (features A through G).

## 1. Visual Identity & Tone
- **Audience context**: Primarily students and young adults in Pakistan experiencing shock, fear, or shame—often on an Android phone with limited bandwidth and sometimes with someone nearby who could see the screen.
- **Emotional register**: Calm, warm, grounded, steady, and non-judgemental. Deliberately avoids flashing reds, siren iconography, clinical hospital aesthetics, or dark "hacker/cybersecurity" themes that increase panic.
- **Typography (system fonts only, zero external requests)**:
  - Headings: `Georgia, "Iowan Old Style", "Palatino Linotype", "Book Antiqua", Cambria, serif` for editorial warmth and quiet trustworthiness.
  - Body & controls: `system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif` for crisp legibility across Android, iOS, Windows, and macOS.
  - Phone numbers & plain-text export preview: `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace` with `tabular-nums`.
- **Color palette (60-30-10 discipline, cool-mineral neutral + deep spruce)**:
  - Dominant canvas (60%): Soft cool-mineral paper `#F5F7F6` (low glare on tired or panicked eyes).
  - Structural surfaces (30%): `#FFFFFF` cards with 1px hairline border `#D7DFDC`, nested soft tint `#EDF2F0` without double-bordered boxes.
  - Primary text: Deep pine-slate `#1B2624` (~14:1 contrast on white, ~13:1 on canvas).
  - Secondary text: `#485854` (~7:1 contrast).
  - Muted metadata: `#5B6B67` (~5.3:1 contrast).
  - Primary accent (10%): Deep spruce-teal `#1E5C55` (hover `#164641`), soft tint `#E5EFED`.
  - Caution / "Do not do" tone: Warm umber `#7A4E1A` on `#FBF5EC`, always paired with explicit text labels and icons (never color alone).
  - Crisis override tone (crisis screen only): Deep muted brick-rose `#8A2B38` on `#FAF0F1` with border `#D8B5BA`—distinct and urgent without looking alarming or aggressive.
- **Anti-clutter rules**:
  - Unboxed metadata separated by typographic middle dots (`·`) instead of pill badges.
  - Hairline 1px borders or subtle background contrast instead of thick left accent stripes.
  - Single level of elevation per screen; generous whitespace between sections.
  - Crisp local inline SVGs (also saved in `assets/icons/`) so icons work offline over `file://` without extra HTTP or blocked requests.

## 2. Layout, Navigation & Mobile Ergonomics
- **Mobile-first responsive layout**: Comfortable single-column flow at `360px`, balanced 2-column grids at `768px`, and spacious centered `1040px` workspace at `1280px+`.
- **Sticky chrome budget (< 15% on mobile)**: Only a single compact sticky header (~52px, ~8% of a 640px screen) stays pinned so the **Quick exit** control and **language switch** are always one tap away. Main screen navigation (`Start`, `Plan`, `Evidence`, `Help`, `Chat`, `Privacy`) sits in a clean horizontal nav row in the header on desktop (`>= 860px`) and in an inline scrolling tab strip right below the header on mobile, plus footer links. This avoids double sticky bars eating vertical reading space.
- **Touch targets**: Minimum `44px` height on buttons, links, checkboxes, and inputs.
- **Accessibility**: Skip-to-content link, semantic landmarks (`header`, `nav`, `main`, `footer`), `aria-live="polite"` for route/toast updates and `aria-live="assertive"` for crisis override, visible `focus-visible` outline rings, keyboard-only traversal, and `prefers-reduced-motion` support.

## 3. Quick Exit & Privacy Architecture
- **Why offline-safe Quick Exit is default**: Redirecting straight to an external site (`https://www.google.com`) fails with a browser offline error when there is no internet connection and violates the "no external requests" guarantee if triggered automatically. By default (`config.quickExitUrl = ''`), Quick Exit immediately:
  1. Wipes all in-memory state (answers, chat history, evidence checklist notes/ticks, active situation).
  2. Clears `localStorage` language preference as well (so even a hint of the session is removed).
  3. Replaces the document title with `Notes` and replaces the entire DOM with a plain, harmless neutral screen ("Study Notes" — blank calm checklist placeholder) with no link back to FIRST HOUR in the DOM.
  4. Calls `history.replaceState` to remove hash/screen markers so pressing Back does not immediately display sensitive content.
  5. Deployers who want an external redirect when hosted online can set `quickExitUrl` in `js/config.js` (e.g., `'https://www.google.com'` or `'https://en.wikipedia.org'`).
- **Clear everything control**: Available on the Privacy screen (and footer shortcut), confirms inline without `window.confirm()` so it works cleanly everywhere, wipes all state, checklist ticks, notes, chat messages, and `localStorage`.
- **What is stored locally**: ONLY the selected language code (`en` or `roman-ur`) in `localStorage` under `fh_lang`. All evidence checklist ticks, optional text notes, selected situation, and chat messages stay strictly in RAM for the current tab session and vanish on refresh, Quick Exit, or Clear Everything.

## 4. Technical Architecture (`file://` + Node.js compatible)
- **Classic scripts, no bundler, no ES modules**: Browsers block `fetch()` for local `.json` files and CORS-restrict ES modules on `file://`. All data lives in plain `.js` files under `data/` that attach to `window.FH` via a small wrapper that also supports `module.exports` for plain `node tests/test_*.js`.
- **Load order in `index.html`**: `js/config.js` -> `data/*.js` -> `js/state.js` -> `js/safety.js` -> `js/i18n.js` -> `js/evidence.js` -> `js/ai.js` -> `js/router.js` -> `js/ui.js` -> `js/app.js`.
- **Strict XSS-safe rendering**: All user-entered text (chat messages, evidence notes, exported text) is inserted via `textContent` or HTML-escaped through a single `escapeHtml()` helper before rendering.
- **No external URLs fetched by the app**: External helpline/platform URLs are rendered purely as normal `<a href="..." rel="noopener noreferrer">` links the user chooses to tap—the app itself makes zero background network requests.

## 5. Safety Router Design (`js/safety.js`)
- **Pure, deterministic, testable function**: `evaluateMessage(text, context)` returns `{ isCrisis, severity, categories, matchedTerms, overrideReason }` with zero DOM or network side effects.
- **Categories detected**:
  - `self_harm`: Suicide, wanting to die, ending life, cutting/hurting self, overdose, hopelessness phrases in English and Roman Urdu (with common spelling variations like `khudkushi`, `khud kushi`, `khudkshi`, `mar jana`, `marjaun`, `zindagi khatam`, `sui*` misspellings, `sucide`, `suicde`, `kms`).
  - `immediate_danger`: Physical threat, someone at my door, weapon, chasing, fear for life, beating/killing threats in English and Roman Urdu (`jaan ka khatra`, `maar dega`, `darwazay par`, `hamla`).
  - `minor_under_18`: Age mentions under 18, school student/minor contexts in English and Roman Urdu (`under 18`, `15 years old`, `16 saal`, `14 sal`, `bacha`, `bachi`, `minor`, `class 9`, `matric student` when paired with abuse/image/threat context, or explicit age `< 18`).
- **False-positive prevention**:
  - Word-boundary matching and context-aware age parsing (`17:30`, `2017`, `15 screenshots`, `10 minutes`, `12 hours` must NOT trigger `minor_under_18`).
  - Idiomatic harmless expressions (`killing time`, `dying of embarrassment`, `my phone died`, `dead battery`, `cut off contact`, `block him`, `murdered my grades`) must NOT trigger `self_harm` or `immediate_danger`.
  - Normalized punctuation/whitespace/elongated letters (`suiiicide` -> `suicide`) catch panic typos without catching unrelated words.
- **Override guarantee**: Runs in:
  1. The situation picker ("Other / Tell us in your own words" quick safety check).
  2. Every evidence note input (optional gentle trigger check button/live check on text entry without blocking note deletion).
  3. Every assistant chat message **before** `ai.js` ever decides a response—and the crisis response itself is ALWAYS rendered from curated verified templates in `strings.*.js` + `data/helplines.js`, NEVER from a model.
- **Crisis screen behavior**: Overrides the entire app view with `role="alert"`, displays immediate grounding copy, unverified-data warning banner, prioritized helplines (Madadgaar 1098 prominent when `minor_under_18`, Umang prominent when `self_harm`, FIA 1991 + DRF + emergency note when `immediate_danger`), and safe return option ("I am safe right now — go back").

## 6. AI Assistant Adapter (`js/ai.js`)
- **Two modes configured in `js/config.js`**:
  - `demo` (default): Fully offline, rule-based empathetic responder driven by `data/flows.js`. Detects intent (blackmail/sextortion, leaked image threat, harassment, impersonation, hacked account, payment pressure, fear of family, guilt/shame, evidence help, reporting help, general panic) and guides the user directly to the Action Plan, Evidence Checklist, or Help Directory.
  - `live`: Clean adapter function `sendLive(message, history, lang, config)` that sends a POST request to `config.liveProxyUrl` (placeholder empty string by default). Contains zero API keys and refuses to run if `liveProxyUrl` is blank, falling back gracefully with a clear notice to Demo Mode.
- **Ethical guardrails baked into every flow**:
  - Plainly and gently states once near the start that it is an automated support guide, not a therapist, lawyer, or emergency service.
  - Never promises content removal, never gives legal guarantees, never advises paying or confronting the blackmailer, never diagnoses, never encourages secrecy.
  - Always validates feelings briefly, confirms it is not the user's fault, encourages telling a trusted person, and points to real help.

## 7. Helplines & Verification Policy (`data/helplines.js`)
- All helplines and reporting links live **exclusively** in `data/helplines.js`.
- Every entry carries `"verified": false`, `"lastChecked": null`, and a `todo` note where a detail (hours, WhatsApp number, email, exact URL path) is uncertain rather than guessing.
- Only the starting entries specified in the brief are included:
  - FIA Cyber Crime Wing (Pakistan) — helpline `1991`
  - Digital Rights Foundation Cyber Harassment Helpline (Pakistan) — phone/hours left empty with `TODO`
  - Madadgaar National Helpline (Pakistan) — child helpline `1098`
  - Umang Mental Health Helpline (Pakistan) — phone/hours left empty with `TODO`
  - StopNCII.org (intimate image hashing, adults 18+)
  - Take It Down (NCMEC, images of people under 18)
  - Platform reporting pages: Instagram, Facebook, Snapchat, WhatsApp, X, TikTok
- An in-app notice ("Details may change — please double-check before relying on them") displays wherever helplines appear until entries are marked verified.

## 8. Bilingual Strategy (`data/strings.en.js` & `data/strings.roman-ur.js`)
- 100% of UI copy lives in language files keyed identically so Urdu script (`strings.ur.js`) can be added later by registering one object in `js/i18n.js` and adding an option to the switcher—with `dir="rtl"` support hook already built in `js/i18n.js`.
- `js/i18n.js` falls back cleanly and logs a developer warning if a key is ever missing; `tests/test_i18n.js` enforces strict key parity between both languages so `undefined` can never appear.

## 9. Victim-First UI Redesign (M1–M5)
- **Typography**: Replaced the serif display face with a smooth, rounded sans-serif system stack (`system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`) and scaled base type to `16px` mobile / `17px–17.5px` desktop (`1.6` line-height) for easier scanning under stress.
- **Soft Light & Dark Mode (`fh_theme`)**: Replaced pure `#FFFFFF` glare with sage-tinted `#F4F6F5` / `#FAFBFA` surfaces and `#2A6F68` teal accent in Light Mode. Added a deep charcoal-teal Dark Mode (`#111817` / `#1A2422` / `#E6ECEA` / `#5CB0A6`). First visit automatically respects `prefers-color-scheme: dark`, manual sun/moon toggle saves `fh_theme` in `localStorage`, and both **Clear everything** and **Quick exit** wipe `fh_theme` alongside `fh_lang`. `@media print` always forces light paper output.
- **Chat-First Homepage**: Merged Start and Support Chat into a single calm entry view with a 1-line greeting (`"Take a breath. You’re safe here."`), an inline **Take 3 slow breaths** expansion right above the chat box (preserving any typed draft), tappable quick-starter pills below the input, and a compact 2-row grid of the 6 situation cards underneath.
- **Streamlined Action Plan**: Placed a scrollable situation pill selector right below the navbar (active item as a solid filled pill), tightened guidance to `3–4` Do now / `3–4` Do NOT do / `2–3` Within 24 hours bullets, and replaced duplicated bottom helpline cards with **Open Evidence Checklist** and **Find Real Help (Directory)**.
- **Directory & Privacy Polish**: Softened the unverified helpline notice into a slim amber banner while keeping every `verified: false` / `lastChecked: null` flag intact; kept Privacy short and transparently disclosed both `fh_lang` and `fh_theme`.
