<!-- rk-archival-hero -->
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/readme/banner-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="assets/readme/banner-light.svg" />
    <img alt="JEEdex — Mobile-First JEE Main Study PWA" src="assets/readme/banner-light.svg" width="100%" />
  </picture>
</p>
<p align="center">
  <a href="https://jeedex.vercel.app"><img src="https://img.shields.io/badge/Live-Vercel%20PWA-9b4b22.svg?style=flat-square" alt="Live App" /></a> <img src="https://img.shields.io/badge/Stack-React%20%2B%20Workers-254032.svg?style=flat-square" alt="React PWA" /> <a href="https://github.com/Ryan-Khan/JEEdex/releases"><img src="https://img.shields.io/github/v/release/Ryan-Khan/JEEdex?style=flat-square&color=1b2d24" alt="Releases" /></a>
</p>
<p align="center">
  <a href="https://ryan-khan.github.io/"><strong>Portfolio &amp; Live Trials</strong></a> &middot; <a href="https://github.com/Ryan-Khan"><strong>@Ryan-Khan</strong></a> &middot; <a href="https://jeedex.vercel.app"><strong>Launch Live App ↗</strong></a>
</p>
<p align="center">
  <img src="assets/readme/preview.webp" alt="JEEdex mobile Today and Focus mode screenshots" width="92%" style="border-radius:10px;" />
</p>

---

# JEEdex

**A JEE Main study planner, focus timer, and pixel-art companion in one web app.**

[Open JEEdex](https://jeedex.vercel.app) · [Download a release](https://github.com/Ryan-Khan/JEEdex/releases) · [Read the changelog](CHANGELOG.md)

| Today on mobile | Focus on mobile |
| --- | --- |
| <img src="docs/mobile-today.png" alt="JEEdex Today page with daily goal progress, two study shortcuts, and five navigation tabs" width="280"> | <img src="docs/mobile-focus.png" alt="JEEdex Focus page with countdown, Start focus button, and session-length presets" width="280"> |

## Current release

v8.8 adds the Chemistry branch cards, a subtopic ranking view, and a compact scroll-reveal footer. On Android, use the install banner to launch JEEdex fullscreen from the home screen. Signed-in progress syncs when the app reopens.

The [marks research coverage report](docs/marks-research/JEEdex-Marks-Coverage.md) documents the 2002–2026 inventory and separate topic sample.

The Countdown timer runs a planned session. Endless counts up until you stop it. Both modes ask for a subject and chapter, let you check in when paused, and save a topic review at the end. Countdown reminder settings are under Account.

Production uses a split static site. The entry point is `index.html`, the React app is in `js/app.js`, and the theme is in `studio.css`. Serve the repository root with any static HTTP server to run it locally.

## How to use it

1. **Set your target.** Finish the welcome story and choose the year of your January JEE Main attempt. Sign in to sync your account, or continue as a guest.
2. **Pick something to study.** Open Plan, choose Physics, Chemistry, or Mathematics, and switch between Class 11, Class 12, or Combined. Search by chapter or topic, narrow by priority, or show unfinished work.
3. **Run a session.** Open Focus, choose a preset or custom duration, and select what you are studying. Pause, resume, or use **Save & finish** to log the elapsed time. The countdown carries on if you move between pages.
4. **Review progress.** Today shows minutes against your goal and a shortcut back to an open timer. The dashboard also shows recent sessions, the last seven days, and a suggested unfinished chapter.
5. **Check in with your partner.** Reveal your mystery companion, earn XP and tokens through study, and spend earned tokens in Rewards. Manage available companions in the party and PC Boxes.

## What the numbers mean

| In the app | How to read it |
| --- | --- |
| Daily goal | Saved study minutes for the day against the goal you choose |
| Roadmap progress | Checked topics and fully completed chapters |
| Marks coverage | Estimated marks represented by the topics you have checked |
| Exam score scenario | An illustration based on your chosen accuracy and attempt rates |
| Study tokens | One token for every five minutes of saved study |
| Evolution milestones | Progress toward an evolution uses recorded study time and qualifying study days |
| Exam countdown | January session date for your selected year, labeled as estimated when appropriate |

Use the [NTA JEE Main site](https://jeemain.nta.nic.in/) for official exam dates and notices.

## Companions and mobile

Companion art uses species-specific directional sheets where available. Swimmers can leave a wake, flyers have different flight styles, and other companions may hop, hover, or burrow. When the corresponding frames are unavailable, a companion stays in place. Supported shiny and regional forms use their own sheets when present.

On phones, **Today**, **Plan**, **Focus**, **Rewards**, and **Account** sit in one bottom row. Focus keeps the timer and presets within reach and tucks away the companion dock. On supported Android browsers, the install prompt can open the native install dialog. On iPhone and iPad, follow Safari’s **Share → Add to Home Screen** steps. The prompt can be reopened from Account.

## Run the current app locally

The current build is static HTML with inline styles, app logic, study data, and a vendored React runtime. It needs a local HTTP server and no package installation.

```bash
git clone https://github.com/Ryan-Khan/JEEdex.git
cd JEEdex
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [http://127.0.0.1:8000](http://127.0.0.1:8000/). Guest mode is the quickest way to try the app. Its progress is stored in the current browser profile for this site address. Hosted sign-in and sync use Supabase and depend on your deployment’s approved redirect URLs. A home-screen app or a different site address can have a separate guest storage context.

The browser build contains a public anonymous Supabase client key. Keep service-role keys and OAuth secrets on the server. Test older releases in a separate browser profile or on different local ports so their saved data stays separate from your current app.

## Repository map

| Path | What’s inside |
| --- | --- |
| [index.html](index.html) | Current browser app, styles, study data, accounts, and companion runtime |
| [manifest.webmanifest](manifest.webmanifest) and `icon-*.png` | Installable web app metadata and home-screen icons |
| [vercel.json](vercel.json) | Static hosting configuration for the current production site |
| [CHANGELOG.md](CHANGELOG.md) | Version-by-version changes, including milestones documented in old chats |
| [GitHub Releases](https://github.com/Ryan-Khan/JEEdex/releases) | Original web bundle, numbered builds, alternate editions, and earlier JEEdex deployments |
| [docs/](docs/) | App screenshots |

## From Focus / JEE to JEEdex

The original build was a one-page syllabus checklist and timer. The v2 and v3 editions gave it a mobile dashboard and a separate study roadmap. The Tigger editions experimented with dark themes, goal feedback, and a pixel cat. Later versions added cloud accounts, a Pokémon partner, evolution, collections, and a handheld interface. The current JEEdex builds expanded directional motion, added mobile installation, and made the phone’s main study actions easier to reach.

Start with the [original web bundle](https://github.com/Ryan-Khan/JEEdex/releases/tag/original-web) or use [GitHub Releases](https://github.com/Ryan-Khan/JEEdex/releases) to compare updates and download a build. Alternate editions such as Typewriter are attached to their matching release. Entries marked **notes only** document an update whose exact app file is unavailable.

## Credits

- Species data, pixel portraits, and cries come from [PokéAPI](https://github.com/PokeAPI).
- Directional companion sheets come from [PMDCollab SpriteCollab](https://github.com/PMDCollab/SpriteCollab). See its [asset license and attribution terms](https://github.com/PMDCollab/SpriteCollab/blob/master/LICENSE.md).
- Pokémon names and characters belong to their respective owners. JEEdex is an independent fan-made study project.
