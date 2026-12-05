# 7.6 — Charcoal & simple sign-in

- Dark neutral `#282a2d` canvas and subtle contrast edging on roaming sprites.
- Unified Google/email sign-in and account creation; email uses the existing passwordless link flow. The welcome sign-in link now opens the same modal directly.
- The Supabase project, schema, local storage keys and per-user data model remain unchanged. Configure the same project in `auth-config.js` before deploying. Guest progress remains separate.
- Both typography editions share the same sources.

# JEE Focus 7.5 — Growth & motion

## Start here
- Open the separately supplied `JEE-Focus-v7.5.html` or `JEE-Focus-v7.5-Typewriter.html` for a local guest preview.
- For the hosted site, deploy the contents of this folder to the **same Vercel project/domain** as your previous release. `index.html` is the standard edition. Open `/typewriter.html` or `/?font=typewriter` for the alternate font, on the same domain. Both versions share the exact same application state and database.
- Retain your existing `auth-config.js` values (Supabase project URL and public publishable/anon key). The supplied file intentionally has blank settings; do not replace an existing configured deployment with blanks. Reuse the existing Supabase project and its `jee_profiles` / `jee_progress` tables. No SQL migration is required for 7.5; evolution state is added to the existing JSON snapshot. Only run `schema.sql` for a fresh setup. For Google OAuth, allow the deployed URL and `/typewriter.html` redirect in Supabase Auth URL Configuration.
- This is a Supabase database keyed to the authenticated account, not storage directly inside Google Drive. New accounts start fresh; existing accounts load their own cloud snapshot. Guest mode uses the previous local storage key `jee-focus-v1`; signed-in mode uses `jee-focus-v1:<user-id>`. Local HTML file origins may isolate browser storage. The hosted versions on the same domain share browser storage and authentication.
- Account has automatic cloud synchronization and conflict handling; manual file import/export UI has been removed. Never clear the production database when updating. Pending unsaved sessions remain device-local until saved. Rewards are study gamification, not secure currency.

## Changes in 7.5
- Scroll reveal animations repeat when sections re-enter from above or below. Reduced motion preferences remain respected.
- First evolution: 6 saved hours and 3 distinct qualifying days. Final evolution in a three-stage family: 18 cumulative hours and 7 qualifying days. Each qualifying day requires 30 minutes of saved study, calculated using IST. XP from spending tokens cannot bypass day gates. Already-evolved known partners keep their legacy stage during migration. No-evolution species remain unchanged. Use the Evolve button in the Pokédex when ready.
- Classic silhouette transformation, expanding glow, stars, and evolved sprite reveal. No full-screen flashing. The existing 12-hour surprise rewards and 100-hour Mew reward remain.
- Species-specific Walk/Sleep/Idle sheets are requested from PMDCollab SpriteCollab at runtime; if assets are unavailable, CSS gait and resting animations are used. Pokémon cries use PokéAPI, with synthesized species-seeded short sleep and walking sounds. Sleep sound plays on entering sleep, not continuously; sound defaults on, but browser autoplay rules require a first gesture. Sound is muted when the page is hidden; motion respects reduced-motion preferences.
- Sprites/cry availability depends on the external hosts. SpriteCollab contributions are CC BY-NC 4.0; attribution links are in Pokédex credits. This is a noncommercial fan project; do not assume commercial rights to Pokémon assets. See https://github.com/PMDCollab/SpriteCollab and https://github.com/PokeAPI/cries.

## Testing
`npm test` passed the marks, grade order, token balance, achievements, reward and multi-day evolution rules, render-tree and mock cloud/account isolation tests. `node build.mjs` generates both standalone HTML builds in the parent folder. `python test-browser.py` checks core UI in Chromium at 320/390/768/1440 CSS px. `python test-upgrade.py` checks replay on reverse scroll, sprite-sheet parser with synthetic fixtures, animated evolution persistence and typewriter layouts at those widths. Browser tests require Playwright, Chromium, and Pillow for the synthetic sprite fixture. No live OAuth, production Supabase database, actual external sprite/cry delivery, physical phones, or Vercel deployment were verified. Audio playback was not audibly evaluated. See the previous release notes below for historical context; the latest changes above supersede older instructions.

---

# JEE Focus 7.2 — Surprise Edition

Current release overrides previous release notes below.

- First-launch animated January exam-year selector (2027–2040), with wheel, touch, arrows, keyboard and a native select fallback. Year saved to account/local data; change via milestone card. January 20 2027 is the published session start; later years use a clearly labeled estimate. Source: https://nta.ac.in/Download/Notice/Notice_20261127124848.pdf
- No lottery buttons, progress meters, or paid draws. A saved cumulative 12 hours earns one new distinct base-stage companion until the 44-family pool is exhausted. Mew (#151) is a separate guaranteed award at 100 hours, persisted immediately even before the starter is revealed. Previously collected companions count toward ordinary thresholds. Unseen awards are stored separately and revealed after entering the study space, never mid-focus; pending surprises survive reloads and are synced. A first partner must be revealed for ordinary awards.
- Original Game Boy-inspired shell palettes: classic gray, black, red, yellow, green, white, blue and translucent, with deterministic finish/pattern variants. Source: https://www.gameboymuseum.com/single-post/game-boy-play-it-loud-colours
- Pokémon item shop: Oran Berry, Sitrus Berry, Poké Puff, Exp. Candy, Fire Stone, Water Stone, Thunder Stone, Moon Stone. Crystals are collectibles (not canonical evolution triggers); food and all purchases retain study XP via token spending. 1 token / 5 saved minutes. No real money.
- Startup preferences banner controls motion and optional in-app alerts only. No native notification permission request, standalone notifications section, daily reminder or background push. Essential action feedback still appears.
- Existing progress and cloud snapshot fields retained; new crystals and unseen companion awards are included in account sync. No database migration required for existing JSON snapshot schema. Authentication still requires Supabase configuration.
- Test: npm test; optional Python Playwright tests included (test-browser.py, requires Chromium and Playwright, and standalone generated via node build.mjs). Tests use mocked sprite responses and simulated browser storage; live OAuth, deployment and actual sprite delivery unverified.

# JEE Focus 7.0 — Partner Edition

Current release notes (supersede 6.x notes below):
- Fixed account card widths and updated Class 11 priority order. Original 71 chapter groups, topic IDs and score weights retained.
- One launch-selected English motivational sentence with key Hindi words emphasized; no rotation.
- JEE year and session selector, countdown to the published session start (2027: Jan 20 or Apr 2, per NTA FAQ), estimated start for later years. Not an individual exam shift.
- Account-seeded mystery Pokémon candidate from 1,025 species IDs; resolves to the earliest evolutionary form using PokéAPI. Duplicate species between accounts are possible. Online public API and sprite requests required; first reveal will retry if unavailable. No guarantee of every species as a distinct initial form.
- Poké Ball shake, partner XP, evolution stages, roaming, fleeing, sleeping with Zs, optional synthesized sleep chime and feeding feedback. These are original CSS movement effects on PokéAPI pixel sprites, not full hand-drawn per-species animations.
- Hidden Account handheld uses the same partner and one of 144 deterministic shell designs (24 hues x 6 patterns). Same account retains identity, no reroll UI.
- Source: https://pokeapi.co/ and https://github.com/PokeAPI/sprites (unofficial fan project; Pokémon assets belong to their respective owners).
- Account sync remains Supabase-backed, not Google Drive. Existing schema works; do not rerun initial SQL on existing deployments.
- Tests: npm test (models, render-tree and mocked account sync); Chromium 320,390,1440px with mocked Pokémon API and simulated browser storage; live sprite loading, OAuth, real database, physical devices and deployment unverified.

Open JEE-Focus-v7.0.html directly for local use, or host the static folder. Guest study functionality is offline; first Pokémon reveal and sprite loading need internet.

# JEE Focus 6.4 — Account sync & companion

## Run without registration
Open `JEE-Focus-v7.0.html` in Chrome/Firefox. No install, cloud or external libraries are required in guest mode. The standalone build is generated by `node build.mjs`.

The static source can also be served with `npm start` (Node.js 18+) at http://localhost:8080. `npm test` runs calculation and render-tree tests. The same storage key as older versions is retained for guest mode. Export from old files and import into the new file/domain if the browser isolates file origins.

## Vercel + real account registration
1. Create a Supabase project (https://supabase.com/dashboard). In the SQL editor, run `schema.sql` once in a new project. This creates private profiles and progress backups. RLS restricts rows to the authenticated owner; only a security-definer function can create the profile, and clients have no write access to member IDs or cat coats.
2. In `auth-config.js`, replace the empty `url` and `key` with the project HTTPS URL and **publishable (or legacy anon) key**. Do not use a service-role key, database password, or Google client secret in a browser file.
3. In Supabase Authentication, enable Email. Keep the Magic Link email template using `{{ .ConfirmationURL }}`. Configure SMTP for production email delivery. For Google, create a Google OAuth web application, register Supabase's provider callback URL as an authorized redirect URI, then put its client ID/secret in Supabase's Google provider settings (not in the website).
4. Deploy the extracted folder to Vercel using framework Other, no build command, output directory `.`. Set Supabase Authentication > URL Configuration > Site URL and allowed Redirect URLs to your exact deployed website URL (and localhost if testing). Use HTTPS in production.
5. Sign in using Google or email. The database-assigned member UUID and coat are permanent. The pixel spots and patches are derived deterministically from the member UUID, so the same account has the same cat on every device. Appearance has many combinations, but a mathematically collision-free visual identity is not guaranteed. Guest appearance uses a browser-local identity.
6. Guest and account progress are separate. Use **Import guest progress** explicitly. Account progress automatically uploads after saved changes and refreshes on sign-in, window focus, reconnect and roughly every 20 seconds while visible. Sync pauses while an unsaved timer exists. Conflicting edits on two devices are detected via the cloud timestamp and stored baseline; choose **Use cloud copy** or **Keep this device’s copy**. Manual Sync now is also available. Account progress is stored in Supabase, associated with the authenticated Google/email identity, not directly in Google Drive. No service-role key is used. A new device receives the last successfully synced snapshot. Local caches remain on the device. Personal study rewards are not tamper-proof currency.
7. Upgrading an existing 6.x deployment: keep your existing Supabase settings and database. No new SQL migration is required; do not rerun the initial schema over an existing deployment. The service worker cache version has changed. For standalone file users, export and import progress if file origins differ.

Supabase JS v2.49.4 is loaded from jsDelivr only when the hosted account feature is configured. No password is stored or handled by JEE Focus. Guest mode is offline-capable. See https://supabase.com/docs/guides/auth/social-sign-in/auth-google and https://supabase.com/docs/guides/auth/auth-email-passwordless for provider setup.

## Features
- 71 chapter groups and 288 topics; all class-specific groups visible by default (Class 12 Physics 11, Chemistry 10, Mathematics 10); mixed-grade groups remain in Shared units. Optional Independent only filter, priority labels and prerequisite hints.
- Topic-level marks coverage normalized to 100 per subject, with separate negative-marking estimate. Within-chapter weights are equal shares, not measured subtopic frequencies.
- Study timer, session history, goal tracking, achievements, nine accomplishment milestones, streaks (30 minutes/day), and token shop. 1 token per 5 minutes of saved study; treats 3, fish 8, PROTEIN WALA CHICKEN BOWL 18. No paid currency or loss of study hours.
- 144 random cat coats, no picker or reroll. Tap to scurry away outside focus; naps during study and between walks; feed animations. Guest coat local; signed-in coat protected by SQL permissions. Reduced-motion support.
- Fixed black, mint, blue, lavender, rose, gold. Consistent 28×34 bitmap cursor for mouse devices. Mobile two-row navigation.
- Optional browser notifications for saved sessions and accomplishments, plus a daily reminder while the page runs. Browser permission required; closed-app push and native blocking are not implemented.

## Verification and limits
Calculation and render-tree tests passed, as did Chromium UI checks for grade filtering, rewards, locked guest coat, cat interactions, focus timer, account stats and mobile layout. Browser storage was simulated in the test environment. Live OAuth, email delivery, Supabase SQL/RLS on a real database and Vercel deployment require project credentials and are not verified. No external accounts or services were created. Hosting and setup are the owner's responsibility. No backend-enforced anti-cheat for personal study rewards. Live automatic cloud synchronization requires the configured Supabase project; native app blocking remains unavailable.

## 6.1 copy refresh
Selected motivational copy uses Hindi in Devanagari. The premium item is named PROTEIN WALA CHICKEN BOWL everywhere. Hindi text uses system font fallbacks; no external fonts are fetched. Existing storage and account schema remain unchanged.

## 6.2 interface
Accomplishments are collapsed by default and only displayed in Account. Score coverage and the accuracy-adjusted estimate use distinct, responsive layouts. The model and storage keys are unchanged.

## 6.3 interface refresh
- Dedicated accessible sign-in / registration modal; email sign-in does not create an account, registration may create one. Google uses Supabase OAuth. Guest preview explicitly reports that live auth is not configured. Escape and guest exit return focus to the opener.
- Priority-grouped roadmap, grade tabs, subject cards, search and per-topic marks. All Class 12 groups are visible by default, independent filter is optional.
- Accomplishments are collapsed by default under Account only; score coverage and exam scenario are separate; Hinglish microcopy and PROTEIN WALA CHICKEN BOWL retained.
- Existing progress storage and data model are unchanged. Auth configuration and schema setup are still required; no live OAuth or email delivery was tested.

## 6.4 changes and validation
- Actual missing `.span6` grid span fixed; two 6-column account cards, stacking full-width on phones. Tested at 320, 390, 768, 1024 and 1440 CSS pixels.
- Separate Class 11 ordering prioritizes foundational and efficient chapters; all original topic IDs, marks weights and shared groups preserved. Priority is a study recommendation informed by https://www.pyqvault.com/blog/jee-main-chapter-wise-weightage-2026, not an official ranking.
- 24 × 30 antialiased uniform black-and-white pointer for mouse devices, CSS-only. New scroll entrances for priority sections, transitions and reduced-motion support.
- Pixel cat coat plus account-seeded markings, three floating Z glyphs and breathing; optional synthesized 2.8-second purr via Web Audio after enabling Purr. No sound while focus timer is running. Browser audio policy requires a user gesture; sound permission is session-local.
- npm test includes mocked sync tests for initial download, update, conflict, resolution and account separation. Real database OAuth and cross-device network sync are not tested. Chromium tested standalone HTML injected into a page with simulated local storage; file navigation was restricted by the environment. Physical phones and sound output by ear are unverified.

## 7.1 — Welcome, pocket companion and preferences
- First launch opens an editorial welcome page; use Enter study space or any navigation item. Overview is reorganized into spacious daily activity, next chapter, coverage, exam and companion sections. Scroll reveals respect system reduced-motion settings and the saved device preference.
- A dismissible first-launch preferences banner offers animation controls and explicit notification opt-in. No browser permission prompt on load. Account > Animation & alert settings reopens settings; daily reminders are opt-in and run only while the site is open. Session completion, newly unlocked achievements and 50-hour draw unlocks are supported; no background push service.
- New partners are assigned deterministically from 44 recognizable base-stage Pokémon/evolution families with equal selection slots. Existing revealed legacy partners are preserved via saved starter or prior seed/catalog lookup. Artwork uses remote PokéAPI sprites; network access is required for artwork. The motion is original CSS motion of static sprites, not official frame-by-frame animation. This is an unofficial fan project.
- Every 50 saved study hours unlocks one free, non-repeatable draw from the remaining recognizable species. Draws cost no tokens and do not replace the original companion. Collection and starter IDs are part of account sync. The pool is finite, and draws stop when exhausted (up to 43 draws). XP and token economy remain unchanged. Study history is self-reported; no real-money rewards or anti-cheat guarantees.
- Larger sprites, improved Poké Ball bounce/shake/flash and lottery starburst, and a larger pocket-console shell with tactile controls. Account-specific designs remain stable. 
- Verification: npm test (marks, grades, rewards, deterministic partners, draw thresholds and duplicate prevention, render and simulated sync). Chromium interaction checks at 320/390/768/1440 CSS pixels with simulated localStorage and mocked sprite network. Permission prompt behavior was tested with a mocked Notification API. No real OAuth, live cloud, external artwork or OS notification delivery verified. Vercel and physical devices not tested.

## 7.3 — welcome and interface refinement
- The exam year picker lives at the end of the scrollable welcome story; no blocking year dialog. Confirmation opens the dashboard. Existing users may change their year from the milestone card.
- The companion has a separate control dock and a viewport-clamped walking area. The welcome page hides the dock and sprite. Companion and account typography has been simplified.
- Account identifiers are in collapsed account details; decorative shell design identifiers and redundant assignment text are removed.
- New accounts begin with their own empty progress, returning accounts restore their own local/cloud snapshot. Guest progress is not automatically merged. Repeated auth callbacks for the same identity are deduplicated. Live Supabase setup is still required.
- `npm test` and `python test-browser.py` verify logic, mocked sync, and Chromium layouts at 320/390/768/1440px. Live OAuth and external artwork are not verified.

## 7.4 — Account milestone and tactile pocket console
- The recurring exam countdown is now Account-only; the first-run welcome year selection remains. Editing the year opens the rolling picker inline on Account and does not navigate away.
- Pokémon XP caption and View/Reveal button have independent grid rows with explicit spacing on both Overview and Rewards.
- The handheld's three functional buttons now form a triangle, with recessed-looking lettering, sculpted edges, and tactile press feedback. The existing per-account shell and Pokémon assignments are unchanged.
- `npm test` passed. `python test-browser.py` passed at 320, 390, 768, and 1440 CSS pixels, checking measured XP/button separation, account-only exam settings, inline year editing, triangular button geometry and existing study/reward behavior. Live OAuth, external artwork, physical phones and Vercel are not verified.
- Build standalone: `node build.mjs`. Deploy the contents of this folder with the existing Vercel configuration. Service-worker cache version updated; progress storage keys unchanged.

## 7.5 — Growth and reversible scrolling
- Reveal animations re-arm only when a section is fully outside the viewport; entrances replay from the appropriate direction when returning, including after large scroll jumps. Passive scroll/resize listeners schedule at most one frame of work per event burst. Reduced motion is respected.
- First evolution requires 6 recorded study hours and 3 qualifying days; a third-stage evolution requires 18 hours and 7 qualifying days. Qualifying days contain at least 30 minutes of study, measured in IST. Evolution is user-triggered and uses an original silhouette/flash effect.
- Standard and typewriter pages use the same storage keys, account identity, and Supabase database schema. Host both on the same origin, using the same Supabase project, to retain data. Google is the identity provider; study data is stored in Supabase, not Google Drive.
- Species-specific movement uses available PMDCollab SpriteCollab sheets with static/CSS fallbacks where assets are unavailable. Pokémon cries are loaded from PokeAPI; footsteps and short sleep sounds are synthesized. Sound defaults on but browser autoplay requires interaction. Remote assets are not bundled.
- Verification: npm test, python test-browser.py, python test-upgrade.py passed. The browser upgrade test checks bidirectional scroll replays, mocked sprite sheets, evolution animation/persistence, and typewriter layouts at 320/390/768/1440px. External audio/sprite availability, live Google OAuth/database and physical devices remain unverified.

## 7.6 verification
`npm test`, `python test-browser.py`, `python test-upgrade.py`, and `python test-auth-ui.py` passed. The account UI tests simulate Google and email provider responses; no real OAuth or email delivery was tested. Browser tests use Chromium and simulated storage/assets. Production deployment requires your existing Supabase project configuration, Google provider and approved redirect URLs. Do not recreate the database on an update.
