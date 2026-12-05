# Version archive

Start with the [original Focus / JEE web bundle](original-web/) to see where the project began. Each folder contains the preserved app files for that snapshot. See the [changelog](../CHANGELOG.md) for the changes in narrative order.

## Try an old version locally

Clone or download the full repository, then serve one version folder at a time. For example, to run the first build:

```bash
python3 -m http.server 8011 --bind 127.0.0.1 --directory versions/original-web
```

Open [http://127.0.0.1:8011](http://127.0.0.1:8011/). Give each version its own local port or use a separate browser profile. Many versions share the same browser storage key, and early packages also register a service worker. Use a throwaway guest profile to explore old builds. The archived Vercel packages preserve their historical setup files and test scripts, and current hosting and account instructions are in the [main README](../README.md).

## Available source snapshots

| Version | Source | What to look for |
| --- | --- | --- |
| Original Focus / JEE | [Web bundle](original-web/) | Syllabus checklist, timer, progress import and export |
| v2 | [Web bundle](v2-web/) | Daily goals, weekly chart, mobile navigation |
| v3 | [Standalone](v3/) · [React web bundle](v3-web/) | Overview, Roadmap, Focus, marks scenarios |
| v3.0.1 Fixed | [Standalone](v3.0.1-fixed/) | Startup recovery and storage warnings |
| v5.3 | [Standalone](v5.3/) | OLED Tigger edition, focus clock, pixel cat |
| v5.4 Clean | [Standalone](v5.4-clean/) | Simpler branding and study-centered layout |
| v5.5 | [Standalone](v5.5/) | Grade filters, prerequisite notes, small companion |
| v6.0 | [Standalone](v6.0/) | Tokens, rewards, streaks, guest and account features |
| v6.3 | [Standalone](v6.3/) · [Vercel package](v6.3-vercel/) | Priority roadmap and accessible registration dialog |
| v7.0 | [Standalone](v7.0/) | Pokémon partner, pocket console, automatic cloud sync |
| v7.1 | [Standalone](v7.1/) | Welcome story, preferences, companion draws |
| v7.2 | [Standalone](v7.2/) | Surprise encounters and January exam picker |
| v7.3 | [Standalone](v7.3/) | Inline welcome-year step, separate companion dock |
| v7.4 | [Standalone](v7.4/) | Account exam milestone, triangular console controls |
| v7.5 | [Standard](v7.5/) · [Typewriter](v7.5-typewriter/) | Study-based evolution and early directional sheets |
| v7.6 | [Standalone](v7.6/) · [Vercel package](v7.6-vercel/) | Charcoal theme and simplified sign-in |
| v7.7 | [Standalone](v7.7/) | Profile setup and ambient animation |
| Saved JEEdex baseline | [Uploaded snapshot](jeedex-uploaded-baseline/) | PC Boxes, companion switching, topic-based focus |
| Species motion v2 | [Deployment snapshot](jeedex-species-motion-v2/) | Expanded movement and type effects |
| Directional frame fix | [Deployment snapshot](jeedex-directional-sprites/) | Correct side-facing rows and verified frames |
| Companion traits | [Deployment snapshot](jeedex-companion-traits/) | Flight styles, swim wake, and other movement traits |
| Mobile installation | [Deployment snapshot](jeedex-mobile-install/) | Home-screen install prompt and phone adjustments |
| Current JEEdex | [Repository root](../) | Five-tab phone navigation, Today view, compact Focus screen |

## Historical notes and coverage

- The v6.1, v6.2, and v6.4 checkpoints are described in the [original v7.6 package notes](v7.6-vercel/README.md). Available source snapshots are listed in the table.
- The old chats document v7.9, v8.0, and v8.1. Their updates are recorded in the [changelog](../CHANGELOG.md#v79-v80-and-v81--documented-in-the-old-chats), with exact source pending recovery.
- Identical duplicate downloads and extracted copies are represented by one copy. Distinct standalone files and multi-file packages are preserved separately. Unnumbered snapshots retain descriptive names.
- Source uploads preserve the recovered version files. Remote sprite, audio, and legacy account services depend on network access and their original settings.
