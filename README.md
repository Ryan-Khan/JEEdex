# JEEdex

A mobile-friendly JEE Main study planner with a focus timer and pixel-art Pokémon companions.

**[Open JEEdex](https://jeedex.vercel.app)** · **[Browse the source](index.html)**

| Today | Focus |
| --- | --- |
| <img src="docs/mobile-today.png" alt="JEEdex Today screen showing the daily study goal, study shortcuts, and five navigation tabs" width="280"> | <img src="docs/mobile-focus.png" alt="JEEdex Focus screen showing the countdown, Start focus button, and session-length presets" width="280"> |

## What you can do

- **Plan your study.** Browse Class 11, Class 12, and combined chapters by subject, filter priorities, and check off individual topics.
- **Run a focus session.** Choose a chapter or topic, set your timer, pause or resume, and save your session. The timer keeps counting when you switch pages.
- **Track progress.** Set a daily study goal and see recent sessions, streaks, and estimated marks coverage.
- **Grow with a companion.** Earn tokens and XP, evolve your partner, and manage your collection in PC Boxes. Pixel sprites use species-specific movement where matching animation sheets are available.
- **Study on your phone.** Use the compact Today, Plan, Focus, Rewards, and Account tabs. Add JEEdex to your home screen from the mobile install prompt.
- **Keep progress across devices.** Use guest mode for local progress or sign in on the live site to sync your study data.

## Run locally

The frontend is a static site with a bundled React runtime. Python is enough to serve it locally.

```bash
git clone https://github.com/Ryan-Khan/JEEdex.git
cd JEEdex
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [http://127.0.0.1:8000](http://127.0.0.1:8000/) and continue as a guest for local testing. Online sign-in uses Supabase and depends on the allowed redirect URLs for your deployment. The browser build includes a public anonymous Supabase key. Keep privileged service-role keys and OAuth secrets on the server.

| Path | Purpose |
| --- | --- |
| [index.html](index.html) | App, styles, study data, and companion behavior |
| [manifest.webmanifest](manifest.webmanifest) and `icon-*.png` | Home-screen installation and launcher icons |
| [vercel.json](vercel.json) | Static hosting configuration |
| [docs/](docs/) | App screenshots |

The production site is hosted on Vercel. The repository also runs as a static site on a standard HTTPS host.

## Credits

- Species data, pixel portraits, and cries come from [PokéAPI](https://github.com/PokeAPI).
- Directional companion sheets come from [PMDCollab SpriteCollab](https://github.com/PMDCollab/SpriteCollab). See the project’s [asset license and attribution terms](https://github.com/PMDCollab/SpriteCollab/blob/master/LICENSE.md).
- Pokémon names and characters belong to their respective owners. JEEdex is an independent study project. Use the [NTA JEE Main site](https://jeemain.nta.nic.in/) for official exam dates and notices.
