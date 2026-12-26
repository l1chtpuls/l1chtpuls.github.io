# l1chtpuls.github.io

Personal blog, portfolio, and interactive web experiments by **[l1chtpuls](https://github.com/l1chtpuls)**, hosted on GitHub Pages at **https://l1chtpuls.github.io/**.

[![CI](https://github.com/l1chtpuls/l1chtpuls.github.io/actions/workflows/ci.yml/badge.svg)](https://github.com/l1chtpuls/l1chtpuls.github.io/actions/workflows/ci.yml)
[![CodeQL](https://github.com/l1chtpuls/l1chtpuls.github.io/actions/workflows/codeql.yml/badge.svg)](https://github.com/l1chtpuls/l1chtpuls.github.io/actions/workflows/codeql.yml)
[![Deploy to GitHub Pages](https://github.com/l1chtpuls/l1chtpuls.github.io/actions/workflows/pages.yml/badge.svg)](https://github.com/l1chtpuls/l1chtpuls.github.io/actions/workflows/pages.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

## Highlights

- **Zero-build Markdown Blog:** Write `.md` posts under `blog/posts/`, register metadata in `blog/posts.json`, and render in-browser with XSS-safe escaping, search, and clickable `#tag` filters.
- **Unified Light / Dark Theme:** Synced across the main site and **all 6 integrated projects** via `localStorage` (`l1chtpuls-theme`), with smooth transitions and system preference detection.
- **Bilingual (`VI` / `EN`):** Synced across the main site, Periodic Table, and Love Days via `localStorage` (`l1chtpuls-lang`).
- **Automated CI, CodeQL & Deploy:** GitHub Actions verifies blog/JS syntax, runs AmLichVN tests, builds OmniTool (React + TypeScript + Vite with code-splitting & tree-shaken icons), scans with CodeQL, and deploys the assembled `_site/` artifact to GitHub Pages.

## Integrated Projects

| Project | Path | Stack | Notes |
| --- | --- | --- | --- |
| **OmniTool (50-in-1)** | [`projects/omnitool/`](projects/omnitool/) | React 18 · TypeScript · Vite · Tailwind | 50 device diagnostic & daily utility tools (`HashRouter`, built in CI) |
| **Âm Lịch Việt Nam** | [`projects/amlichvn/`](projects/amlichvn/) | HTML · CSS · Vanilla JS | Month/year lunar calendar, converter, holidays, JSON reminders, unit tests |
| **Periodic Table** | [`projects/periodic-table/`](projects/periodic-table/) | HTML · CSS · Vanilla JS | Interactive Bohr orbitals, electron configs, block/state filters, `VI`/`EN` |
| **Lunar New Year Countdown** | [`projects/lunar-new-year/`](projects/lunar-new-year/) | HTML · CSS · Canvas · Audio | Automatic Tet dates (2027–2037), sakura petals, fireworks, audio |
| **New Year Countdown** | [`projects/new-year/`](projects/new-year/) | HTML · CSS · Canvas · Audio | Fireworks over Hanoi by night, year progress bar, Web Audio effects |
| **Love Days** | [`projects/lovedays/`](projects/lovedays/) | HTML · CSS · Canvas · Audio | Real-time counter, milestones, day/night canvas, music player, `VI`/`EN` |

### External Projects Linked on the Site

- **2FA Authenticator** — [2fa.hungpham.eu.org](https://2fa.hungpham.eu.org/)
- **CoCo Team (Conan Confession)** — [coco-team.cloudns.org](https://coco-team.cloudns.org/)
- **Global WHOIS Lookup** — [whois.hungph.int.eu.org](https://whois.hungph.int.eu.org/)

## Structure

```text
.
├── index.html                  # Home page (recent posts + featured projects)
├── 404.html                    # Interactive Element 404 (NotFoundium) page
├── about/index.html            # About page
├── blog/
│   ├── index.html              # Blog list with search & clickable tag filters
│   ├── post.html               # Markdown post reader (?p=<slug>)
│   ├── posts.json              # Post index metadata
│   └── posts/                  # Markdown articles
├── projects/
│   ├── index.html              # Projects showcase
│   ├── omnitool/               # OmniTool 50-in-1 (React + TypeScript + Vite)
│   ├── amlichvn/               # Âm Lịch Việt Nam (includes tests/)
│   ├── periodic-table/         # Periodic Table of Chemical Elements
│   ├── lunar-new-year/         # Lunar New Year Countdown
│   ├── new-year/               # New Year Countdown
│   └── lovedays/               # Love Days Counter
├── assets/
│   ├── css/site.css            # Shared styles (main site, About, 404)
│   ├── js/site.js              # Shared header, footer, theme, i18n, 404 tile
│   ├── js/blog.js              # Blog index, search/tags, XSS-safe Markdown loader
│   └── img/                    # Site logo & shared images
└── .github/
    ├── dependabot.yml          # Weekly updates for GitHub Actions & OmniTool npm
    └── workflows/              # ci.yml, codeql.yml, pages.yml
```

## Adding a Blog Post

1. Create a Markdown file in `blog/posts/`, e.g. `blog/posts/my-post.md`.
2. Add an entry to `blog/posts.json`:

```json
{
  "slug": "my-post",
  "title": "My Post Title",
  "date": "2026-12-01",
  "tags": ["notes"],
  "summary": "Short description.",
  "file": "my-post.md"
}
```

## Local Development

### Static Site Preview

Because the blog fetches `blog/posts.json` and `.md` files over HTTP, serve the repository root with any static server:

```bash
npx serve .
```

### OmniTool (`projects/omnitool/`)

```bash
cd projects/omnitool
npm ci
npm run dev      # Start Vite dev server
npm run build    # Type-check and build production bundle to dist/
```

### AmLichVN Tests

```bash
node projects/amlichvn/tests/test_amlich.js
```

## License

- Root site and general projects: [MIT License](LICENSE) — Copyright © 2026 [l1chtpuls](https://github.com/l1chtpuls).
- `projects/amlichvn/`: Licensed under [PolyForm Noncommercial 1.0.0](projects/amlichvn/LICENSE) (with AGPL-3.0-or-later option for original UI; see [projects/amlichvn/NOTICE](projects/amlichvn/NOTICE)).
- `projects/omnitool/`: [MIT License](projects/omnitool/LICENSE) — Copyright © 2026 [l1chtpuls](https://github.com/l1chtpuls).
