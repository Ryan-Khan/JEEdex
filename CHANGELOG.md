# JEEdex changelog

## v8.8 · Chemistry branches, mobile sync, and scroll polish

### Study plan and Focus

- Chemistry opens a progress-card picker for Organic, Inorganic, Physical, and Combined Chemistry. It follows the current Class 11, Class 12, or Combined grade filter.
- Topics by marks sorts subtopics from highest to lowest using the current estimates. Tap anywhere on a checklist row to check it.
- Skip check-in closes the pause review while keeping the timer paused. The final review is still available.

### Mobile app and sync

- Android shows the install banner on open. The installed app requests fullscreen.
- Pull down at the top to refresh. Signed-in progress syncs on refresh, on reopen, and every six hours while JEEdex is open.
- Refreshing and reopening preserve the active timer. Cloud gifts merge into the local collection independently of unsynced study progress.

### Design and Pokémon

- Decorative motion waits for scrolling. The compact footer holds **Made by @tiggerthetiger** before it reveals **ry@n <3** on the final part of the scroll.
- Focus includes **फ़ोकस**, **फ़ोकस सेशन**, and **टाइमर**. Additional Hindi highlights appear in the study copy.
- The Poké Ball appears after Google sign-in for accounts with an unrevealed starter. Pokémon move only when tapped, and longer cries fade by 2.3 seconds.
- Usernames remain unique regardless of capitalization.

### Past-paper marks research

The repository includes a 2002–2026 paper inventory, coverage report, and sample marks from 108 shifts. These are research files. The live subtopic model keeps its current estimates until the full set of papers is verified and mapped to the study checklist.


## v8.7 · Endless study sessions

- Start an Endless session by choosing the subject and chapter. Pause, resume, or stop whenever you want.
- Use the pause check-in and final topic review to record covered topics. Completed sessions appear in study history.
- Replaced Save time only with one Save review action. You can save a review with zero completed topics.

## v8.7-beta.2 · Endless chapter review preview

- Added the normal subject and chapter picker to Endless.
- Added pause check-ins and a final topic review, with saved time and confirmed roadmap topics.

## v8.7-beta.1 · Endless stopwatch preview

- Added the first Endless preview with a count-up timer and Start, Pause, Resume, and Stop.
- The preview remembers elapsed time locally. This draft did not save a study-history entry.

## v8.6 · Start Focus picker and scroll

- Start focus opens the chapter picker and scrolls it into view.
- Start timer begins the session after a chapter is picked. Improved the picker footer on narrow screens.

## v8.5 · Chapter-only Focus setup

- Removed advance subtopic selection and kept the setup to subject and chapter.
- Kept subtopic marks and completion controls in the pause and final reviews.

## v8.4 · Inline Focus setup and pause check-ins

- Moved the subject and chapter picker below the timer.
- Added a topic check-in on pause and carried those selections into the final review.

## v8.3 · Focus session review

- Automatically save elapsed study time and ask which topics were covered when the timer expires or Save & finish is pressed.
- Confirmed topics appear in session history and update roadmap completion.

## v8.2 · Motion, Hindi quotes, and countdown reminders

- Added scroll-linked timer and XP motion and restored the original rotating Hinglish quotes.
- Added daily countdown system notifications while JEEdex is running and calendar alerts for closed-app reminders.
- Showed estimated chapter and subtopic marks and added a recovery download for conflicting synced copies.


The earliest surviving build was called **Focus / JEE**. This history follows the saved builds, their original package notes, the old JEEdex chats, and the verified production snapshots. Builds, alternate editions, and release notes are published in [GitHub Releases](https://github.com/Ryan-Khan/JEEdex/releases). Entries marked **notes only** document an update whose exact app file is unavailable.

## Original Focus / JEE

- The first web bundle put the JEE 2027 syllabus, searchable chapter and topic checklists, and a study timer on one page.
- It stored progress in the browser and supported exporting and importing a progress file. The package included a manifest, icon, and service worker.

[Release notes](https://github.com/Ryan-Khan/JEEdex/releases/tag/original-web)

## v2 · Mobile dashboard

- Added a seven-day study chart, a daily goal, and a dedicated mobile navigation bar.
- Added feedback for completed topics, saved sessions, and reaching the daily goal.

[Release notes](https://github.com/Ryan-Khan/JEEdex/releases/tag/v2)

## v3 · React study space

- Split the app into Overview, Roadmap, and Focus views. The overview added daily and weekly progress, recent sessions, and the next high-priority chapter.
- The roadmap added priority groups and topic checklists. Score tools turned completed chapters into an estimated coverage and accuracy scenario.
- The React source package and the standalone HTML build are both included as release downloads. The package includes its original local server and model tests.

[Release notes](https://github.com/Ryan-Khan/JEEdex/releases/tag/v3)

## v3.0.1 · Startup and storage fix

- Added an opening screen, a readable startup-error message, and a warning when browser storage cannot save progress.
- Kept the v3 layout and study tools in a patched standalone HTML file.

[Release notes](https://github.com/Ryan-Khan/JEEdex/releases/tag/v3.0.1)

## v5.3 · Tigger’s Corner

- Introduced the OLED-black Tigger design, pixel cat interactions, a richer clock, and a Zen layout.
- Added a cat snack reward derived from saved study and a score view that counts checked topics toward covered marks.

[Release notes](https://github.com/Ryan-Khan/JEEdex/releases/tag/v5.3)

## v5.4 Clean · Simpler study layout

- Removed the Tigger-specific companion layer and branding from the Clean edition.
- Retained the black design, the roadmap and topic marks, and the redesigned focus clock.

[Release notes](https://github.com/Ryan-Khan/JEEdex/releases/tag/v5.4-clean)

## v5.5 · Grade-aware roadmap

- Added Class 11, Class 12, and shared chapter views, with explicit prerequisite notes for selected Class 12 topics.
- Added an independent-study filter and a small opt-in pixel cat with sprite-frame motion.

[Release notes](https://github.com/Ryan-Khan/JEEdex/releases/tag/v5.5)

## v6.0 · Rewards and accounts

- Introduced study tokens, streaks, accomplishments, a dedicated Rewards screen, and the Cat Café.
- Added guest-first account support, Google and email authentication through Supabase, and controls for saving, restoring, and importing progress.
- Reworked the dark theme around mint accents and expanded companion motion and preferences.

[Release notes](https://github.com/Ryan-Khan/JEEdex/releases/tag/v6.0)

## v6.1 and v6.2 · Documented in the original package notes

- **v6.1** introduced more Hinglish microcopy and revised the premium food item.
- **v6.2** moved collapsed accomplishments to Account and gave estimated marks coverage and the exam-score scenario separate displays.
- These checkpoints are documented in the [v6.3 package notes](https://github.com/Ryan-Khan/JEEdex/releases/tag/v6.3).

[v6.1](https://github.com/Ryan-Khan/JEEdex/releases/tag/v6.1) · [v6.2](https://github.com/Ryan-Khan/JEEdex/releases/tag/v6.2)

## v6.3 · Study hierarchy and account dialog

- Introduced an accessible sign-in and registration dialog with Google, email-link, and guest options.
- Reorganized the roadmap around subject cards, priority groups, grade filters and per-topic marks. All Class 12 groups were visible by default and the prerequisites filter remained optional.
- The release includes both the standalone build and the original Vercel source package.

[Release notes](https://github.com/Ryan-Khan/JEEdex/releases/tag/v6.3)

## v6.4 · Documented in the original package notes

- Improved the Account grid on phones and refined the priority order for Class 11 foundations.
- Added scroll entrances and reduced-motion support, account-seeded cat markings, sleep effects, and an optional synthesized purr.
- This checkpoint is documented in the [v7.6 package notes](https://github.com/Ryan-Khan/JEEdex/releases/tag/v7.6).

[Release notes](https://github.com/Ryan-Khan/JEEdex/releases/tag/v6.4)

## v7.0 · Pokémon partner and cloud sync

- Replaced the cat-centered rewards experience with a permanent mystery Pokémon, a pocket console, Pokémon XP, and a Poké Café.
- Added an exam-year countdown and automatic signed-in progress sync, including a choice when local and cloud progress conflict.
- This edition used PokéAPI artwork with locally implemented motion.

[Release notes](https://github.com/Ryan-Khan/JEEdex/releases/tag/v7.0)

## v7.1 · Welcome story and companion draws

- Added a scrollable first-run introduction and organized the dashboard around daily activity, the next chapter, coverage, and the companion.
- Introduced an optional device preferences prompt and a finite, non-repeating Pokémon draw unlocked every 50 saved study hours.
- Enlarged the pocket console and refined partner reveal effects.

[Release notes](https://github.com/Ryan-Khan/JEEdex/releases/tag/v7.1)

## v7.2 · Surprise companions and the January milestone

- Added the January exam-year wheel and expanded the collection and handheld shell styles.
- Reworked companion rewards into surprise reveals driven by study milestones and limited alerts to the app.
- Added Pokémon-themed foods and collectible evolution stones to the shop.

[Release notes](https://github.com/Ryan-Khan/JEEdex/releases/tag/v7.2)

## v7.3 · Calmer onboarding

- Moved the first exam-year choice to the end of the welcome story.
- Added a separate control dock, kept the roaming sprite inside its lane, and moved identifiers into collapsed account details.
- Refined guest and signed-in progress separation and simplified the partner interface.

[Release notes](https://github.com/Ryan-Khan/JEEdex/releases/tag/v7.3)

## v7.4 · Inline exam settings and pocket-console controls

- Moved the recurring exam milestone into Account and made year editing inline.
- Improved spacing around evolution and XP controls.
- Arranged the handheld’s three controls in a tactile triangular layout.

[Release notes](https://github.com/Ryan-Khan/JEEdex/releases/tag/v7.4)

## v7.5 · Evolution, directional sprites, and Typewriter edition

- Added study-hour and qualifying-day thresholds for voluntary evolution, with a dedicated evolution scene.
- Began using available PMDCollab directional sheets and added species cries, footsteps, and sleep sounds.
- Made scroll entrances replay when a section returns to view. Shipped standard and Typewriter HTML variants that share the same app data model.

[Release notes](https://github.com/Ryan-Khan/JEEdex/releases/tag/v7.5)

## v7.6 · Charcoal design and streamlined sign-in

- Introduced the neutral charcoal palette, a single account-entry dialog with Google or email options, and better visibility for dark pixel sprites.
- Kept welcome actions in normal layout across font sizes.
- The standalone HTML and original multi-file Vercel package are both included as release downloads.

[Release notes](https://github.com/Ryan-Khan/JEEdex/releases/tag/v7.6)

## v7.7 · Profile setup and ambient motion

- Added profile editing for a username and optional birthday, with validation and sign-in-aware onboarding.
- Unified the dark visual identity and added subtle scroll-driven ambient light that respects the motion preference.

[Release notes](https://github.com/Ryan-Khan/JEEdex/releases/tag/v7.7)

## v7.9, v8.0, and v8.1 · Documented in the old chats

- **v7.9** enlarged Pokémon across roaming, the handheld, the Pokédex, and the collection, and adjusted movement bounds on phones.
- **v8.0** introduced reactive Pokédex portraits, taps and cries, and effects for unlocked companions.
- **v8.1** introduced the Combined roadmap for the full topic set, more handheld companion behaviors, and the `jeedex.vercel.app` address.
- The original chats and deployment history document these releases. Their exact source files are pending recovery.

[v7.9](https://github.com/Ryan-Khan/JEEdex/releases/tag/v7.9) · [v8.0](https://github.com/Ryan-Khan/JEEdex/releases/tag/v8.0) · [v8.1](https://github.com/Ryan-Khan/JEEdex/releases/tag/v8.1)

## JEEdex · Saved pre-fix snapshot

- Added PC Boxes and party management, including deposit, withdrawal, and switching the active companion.
- Added an account-gated expanded National Pokédex view with available forms and shiny entries.
- Added chapter and topic selection from the focus flow and early habitat-specific companion behavior.

[Release notes](https://github.com/Ryan-Khan/JEEdex/releases/tag/jeedex-uploaded-baseline)

## JEEdex · Species motion v2

- Expanded the use of species-specific art, including where to look for shiny sheets and flight or swimming clips.
- Added type and species visual effects. The subsequent directional fix addressed reversed side rows and fallback sprites sliding across the screen.

[Release notes](https://github.com/Ryan-Khan/JEEdex/releases/tag/jeedex-species-motion-v2)

## JEEdex · Directional frame fix

- Corrected left and right sprite-sheet rows and validated frame sizes and durations before playback.
- Matched supported forms and shinies with their own assets. A companion without suitable frames stays in place.
- Deferred the guest sign-in prompt until the introductory story was finished.

[Release notes](https://github.com/Ryan-Khan/JEEdex/releases/tag/jeedex-directional-sprites)

## JEEdex · Companion traits

- Added a movement profile to every catalogued species and supported alternate form in the bundled PokéAPI data, with examples ranging from wingbeats and glides to wading, hovering and burrowing.
- Added action-only wake and bubble effects for swimmers and distinct trails for selected species and movement styles.
- Exposed movement traits in the companion interface and respected reduced motion and active study.

[Release notes](https://github.com/Ryan-Khan/JEEdex/releases/tag/jeedex-companion-traits)

## JEEdex · Mobile installation and first-run sign-in

- Added the web app manifest and launcher icons, immediate install guidance on iPhone and Android, and an option to reopen install guidance from Account.
- The account prompt waits for the last welcome step and skips restored sessions.
- Improved phone touch targets, screen-edge padding, and landscape sign-in scrolling.

[Release notes](https://github.com/Ryan-Khan/JEEdex/releases/tag/jeedex-mobile-install)

## Current JEEdex · Phone navigation and timer polish

- Introduced a five-tab phone bar for Today, Plan, Focus, Rewards, and Account. Grade filters live in Plan.
- Brought daily progress and study shortcuts to the top of Today. An active or paused session can be reopened from this screen.
- Made the Focus clock, presets, and main controls easier to reach on narrow screens. The companion dock stays out of the phone Focus screen.
- The repository root is the current version. The public repo was initialized with this build.

[Release notes](https://github.com/Ryan-Khan/JEEdex/releases/tag/jeedex-mobile-polish)
