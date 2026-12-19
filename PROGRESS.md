# FIRST HOUR — Build & Verification Log

## STEP 0: Understand
- Inspected workspace root: no `/reference` directory or prototype files were present.
- Created `reference/README.txt` to reserve the folder without modifying any reference assets.
- Documented complete design, privacy, safety, and technical decisions in `DECISIONS.md`.

## STEP 1: Milestone Plan

| Milestone | Goal | Files Touched | Acceptance Checks |
| :--- | :--- | :--- | :--- |
| **M1: Foundation** | Folder structure, `index.html` shell, CSS tokens/base/components/screens, config, state, i18n, router, quick exit, language switcher, icons. | `index.html`, `css/*.css`, `js/config.js`, `js/state.js`, `js/i18n.js`, `js/router.js`, `js/ui.js`, `js/app.js`, `assets/icons/*` | Loads over `file://` and HTTP with zero errors; Quick exit clears DOM/state instantly; EN/Roman Urdu switch works; keyboard focus visible. |
| **M2: Safety** | Pure crisis detector, bilingual crisis terms (direct, indirect, typos, Roman Urdu), crisis override screen, Node test suite. | `js/safety.js`, `data/crisis-terms.js`, `tests/test_safety.js` | `node tests/test_safety.js` passes 30+ crisis phrases and 20+ harmless phrases with zero misses/false positives; overrides every screen. |
| **M3: Content** | Bilingual string dictionaries with identical keys, 6 situation action plans, unverified helplines directory, data & i18n tests. | `data/strings.en.js`, `data/strings.roman-ur.js`, `data/situations.js`, `data/helplines.js`, `tests/test_i18n.js`, `tests/test_data.js` | `test_i18n.js` confirms 100% key parity; `test_data.js` verifies required fields and `verified: false` + `lastChecked: null` on all helplines. |
| **M4: Core Screens** | Calm start, situation picker (+ free-text safety check), step-by-step action plan, evidence checklist + plain-text/printable export, help directory with category filters. | `js/evidence.js`, `js/ui.js`, `js/app.js`, `css/screens.css` | Full A–E flows work in EN and Roman Urdu; export downloads `.txt` and opens print layout; zero external requests; responsive at 360/768/1280px. |
| **M5: Assistant** | Offline empathetic responder (`demo` mode), scripted flows, live proxy stub (zero keys), safety router wired strictly BEFORE assistant logic, chat UI. | `data/flows.js`, `js/ai.js`, `js/app.js`, `css/components.css` | Crisis phrases typed into chat trigger crisis screen before `ai.js` responds; AI disclaimer shown once gently; never tells user to pay/confront. |
| **M6: Privacy & Polish** | Privacy screen, inline Clear Everything flow, empty/error states, reduced motion, subtle grounding breathing aid, AI Studio preview integration. | `js/app.js`, `css/*.css`, root preview wrapper | Clear everything wipes state + `localStorage`; zero console warnings; `prefers-reduced-motion` respected; clean 360/768/1280px layouts. |
| **M7: Docs & Final Regression** | `README.md`, `CHECKLIST.md`, full Node test pass, static audit for external calls/keys/trackers, full regression pass logged. | `README.md`, `CHECKLIST.md`, `PROGRESS.md` | Every Definition of Done box checked and verified. |

---

## Log Entries

### M1: Foundation
- **Built**: Exact `first-hour/` directory structure, `index.html` shell with strict offline CSP (`default-src 'self'`), `css/tokens.css`, `css/base.css`, `css/components.css`, `css/screens.css`, `assets/icons/icons.svg`, `js/config.js`, `js/state.js`, `js/i18n.js`, `js/router.js`, `js/ui.js`, `js/app.js`.
- **Verification**: All JS files passed `node --check`. Offline-safe Quick Exit (`router.quickExit`) wipes state + `localStorage` and swaps to neutral Study Notes cover with zero external calls.
- **Open issues**: None.

### M2: Safety
- **Built**: Pure Node-testable `js/safety.js`, bilingual `data/crisis-terms.js` (self-harm, immediate danger, minor under 18, stretched-typo collapsing, safe idiom stripping, numeric age parser), Crisis Override screen, and `tests/test_safety.js`.
- **Tests run**: `node tests/test_safety.js` -> **67/67 assertions passed** (42 crisis phrases + 22 harmless phrases + 3 non-string checks), plus 10 extra edge-case phrases (`"i'm 13"`, `"17 yrs old"`, `"ab bas zindagi khatam"`, `"18 years old"`, `"call 1098"`, `"room 14"`, etc.) all passed.
- **Open issues**: None.

### M3: Content
- **Built**: `data/strings.en.js`, `data/strings.roman-ur.js` (168 keys each, 100% parity), `data/situations.js` (6 bilingual action plans + 6 evidence checklist items), `data/helplines.js` (12 starting entries, every one marked `verified: false` and `lastChecked: null` with `todo` notes and zero invented numbers for DRF/Umang), `tests/test_i18n.js`, `tests/test_data.js`.
- **Tests run**: `node tests/test_i18n.js` -> **168 === 168 keys PASS**; `node tests/test_data.js` -> **PASS**.
- **Open issues**: All helplines require human verification listed in `CHECKLIST.md`.

### M4: Core Screens
- **Built**: Calm Start + 3-breath grounding guide + situation picker + free-text safety check; step-by-step Action Plan (Do now / Do NOT do / Within 24 hours / Suggested help); Evidence Checklist + native `<progress>` bar + optional summary notes + plain-text `.txt` download, copy, and `@media print` summary; Report & Help Directory with interactive category filter tabs and live search.
- **Bugs found & fixed**: Caught inline `style="..."` attributes in `js/ui.js` and `js/evidence.js` that would trigger console warnings under our strict `style-src 'self'` CSP. Replaced all of them with utility CSS classes and a native `<progress>` element. Re-verified zero inline style attributes remain.

### M5: Assistant
- **Built**: `data/flows.js` (9 ethically guarded bilingual intents + quick prompts + fallback), `js/ai.js` adapter (`demo` default + `live` proxy stub with zero API keys), chat UI wired so `js/safety.js` runs strictly BEFORE `js/ai.js` responds.
- **Verification**: Verified crisis prompt hard-gates to Crisis screen without calling demo/live logic; verified gentle non-therapist disclosure displays once at top; verified replies validate feelings, say it is not the user's fault, recommend a trusted person, and link to real help.

### M6: Privacy & Polish
- **Built**: Privacy screen with exact transparency about `fh_lang` in `localStorage`, inline Clear Everything confirmation (no `window.confirm`), double-`Escape` Quick Exit shortcut, empty/error states, `prefers-reduced-motion` support, mobile-first layout (`360px` / `768px` / `1280px`) with single sticky header (56px, ~8.7% of 640px mobile viewport).
- **Preview integration**: Added thin iframe preview wrapper in root `/src/App.tsx` and copied `first-hour/` into `dist/first-hour/` in `vite.config.ts` so AI Studio previews the exact standalone static site without putting any framework inside `first-hour/`.

### M7: Docs & Final Regression
- **Built**: `README.md`, `CHECKLIST.md`, `DECISIONS.md`, final `PROGRESS.md`.
- **Final verification**:
  - `node tests/test_safety.js` -> PASS (67/67 assertions)
  - `node tests/test_i18n.js` -> PASS (168/168 keys match)
  - `node tests/test_data.js` -> PASS (12 helplines, 6 situations, 6 evidence items, 9 intents)
  - Full 14-screen simulated render (7 screens x 2 languages) -> PASS (zero `undefined`, zero missing keys, zero inline styles, XSS escaping verified)
  - Static grep audit -> zero cookies, zero trackers, zero analytics, zero CDN URLs, zero API keys, zero `alert`/`confirm`/`prompt`.
  - **Environment note**: Inside the parent AI Studio wrapper folder (`/app/applet`), `package.json` sets `"type": "module"`. Running the standalone `first-hour/` folder directly outside the parent repo lets `node tests/test_safety.js` execute natively in CommonJS as required.
- **Manual browser check reminder**: Open `first-hour/index.html` by double-clicking (`file://`) on Chrome, Safari, and Android Chrome, and verify keyboard Tab traversal and print preview at `360px`, `768px`, and `1280px` before public launch.

### Victim-First UI Redesign (M1–M5)
- **M1 (Typography, Soft Palette & Dark Mode)**: Switched to smooth rounded sans-serif system stack (`16px` mobile / `17px–17.5px` desktop, `1.6` line-height, wider card padding), Soft Light Mode (`#F4F6F5` / `#FAFBFA` / `#2A6F68`), and full token-driven Dark Mode (`#111817` / `#1A2422` / `#E6ECEA` / `#5CB0A6`). First visit follows `prefers-color-scheme: dark`, manual sun/moon toggle saves `fh_theme`, and `clearAll()` / `quickExit()` wipe both `fh_lang` and `fh_theme`.
- **M2 (Chat-First Homepage)**: Made Support Chat the centerpiece above the fold with 1-line greeting (`"Take a breath. You’re safe here."`), inline **Take 3 slow breaths** expansion right above the chat box, tappable quick-starter pills directly below the input, compact 2-row grid of 6 situation cards underneath, and ~50% shorter copy.
- **M3 (Action Plan)**: Moved scrollable situation selector right below the navbar with solid filled active pill, tightened bullets to `3–4` Do now / `3–4` Do NOT do / `2–3` Within 24 hours, and replaced duplicated bottom helpline cards with **Open Evidence Checklist** and **Find Real Help (Directory)**.
- **M4 (Evidence, Directory & Privacy)**: Preserved 2-column Evidence layout with softer cards and Dark Mode (white-paper `@media print` override), softened the Help Directory unverified banner into a slim calm amber notice (all 12 `verified: false` flags intact), and shortened Privacy with transparent `fh_lang` + `fh_theme` disclosure.
- **M5 (Minimal Header & Global Cleanup)**: Header trimmed to `FIRST HOUR` | `Home / Chat` · `Action plan` · `Evidence` · `Help directory` · `Privacy` | Sun/Moon toggle · `EN / Roman UR` · `Quick exit`, with inline scrollable tab strip on narrow mobile (`375px`). All tests (`67/67` safety, `138/138` i18n parity, data integrity, zero inline styles, Light+Dark first-visit harness, Action Plan bullet counts, XSS escape, and Vite build/lint) passed.

