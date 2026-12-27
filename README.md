# Structa website

The public site for [Structa](https://github.com/rafalfigura/archi-struct): a
landing page, the design explanation, the docs and a status page. Next.js (App
Router) exported as static files and published on GitHub Pages. Until
2026-12-27 it lived in the app's repository under `site/`; its history came along.

| Path | What |
| --- | --- |
| `app/page.tsx` | Landing page |
| `app/design/page.tsx` | "How it works": the command interface, transactions, history, parallel work and recovery, each with its costs |
| `app/docs/` | Docs frame; `[slug]` renders an MDX page, `commands` the generated command reference |
| `app/status/page.tsx` | What is built and what is still open |
| `content/docs/*.mdx` | The docs pages. `lib/docs.ts` is their table of contents |
| `components/SessionSim.tsx` | The interactive session: person, agent, timeline, crash. A simulation of the rules of ADRs 03-04, 03-05 and 01-04, not the app |
| `components/Diagrams.tsx` | The static diagrams, as inline SVG |
| `lib/site.ts` | The app's and the site's repository URLs, licence and release state. Pages read these, so set `license` and `released` here when they change |
| `data/commands/` | A copy of the app's generated command schemas (`docs/api/commands/`). Not edited here |
| `scripts/sync-commands.mjs` | Brings that copy up to date |
| `lib/commands.ts` | Reads `data/commands/*.json` at build time |
| `public/img/` | Screenshots and renders (see below) |
| `app/globals.css` | All styles, light and dark, hand-written |
| `next.config.mjs` | Static export; base path and site address come from the environment (see below) |
| `.github/workflows/pages.yml` | Builds the site and publishes it on GitHub Pages when `main` changes |

## Develop

```
npm install
npm run dev        # http://localhost:3000
npm run build      # type-checks and writes every page to out/
```

Node 20.9 or newer. Fonts are bundled from `@fontsource`, so the build needs no
network access beyond `npm install`.

## Deploy on GitHub Pages

In the repository's **Settings > Pages**, set **Source** to **GitHub Actions**.
The `Website` workflow then builds the site on every push to `main` (or when run
by hand) and publishes `out/`.

The workflow passes two values to the build; locally both are unset and
the site is served at `/`:

| Variable | Set from | Used for |
| --- | --- | --- |
| `PAGES_BASE_PATH` | `actions/configure-pages` | The path the site lives under: `/<repo>` for a project site, empty for an `<owner>.github.io` repository or a custom domain |
| `SITE_URL` | `actions/configure-pages` | `metadataBase`, so the Open Graph image has an absolute URL |

If the app's repository moves, change `site.repo` in `lib/site.ts` and the links
in `content/docs/`. Pages has no image
optimiser and no server, so `next/image` runs unoptimised, a `src` under
`public/` goes through `asset()` to get the base path, and every page is a
folder with an `index.html` (`trailingSlash`). To try the Pages build locally:

```
PAGES_BASE_PATH=/web npm run build
mkdir -p /tmp/pages && cp -r out /tmp/pages/web
python3 -m http.server -d /tmp/pages 8000   # http://localhost:8000/web/
```

To serve it at a custom domain, add the domain in Settings > Pages; the base
path is then empty and the workflow picks that up by itself.

## Design rules

The site should look drawn, not generated. Keep to these:

- One ink colour and two marking colours with meaning: blue is the person, red
  is the agent. No other accent colours, no gradients, glows or shadows.
- Square corners and 1 px rules. Sections are a label column and a content
  column under a rule; the footer is a title block.
- Archivo (condensed) for headings, IBM Plex Sans for text, IBM Plex Mono for
  labels and code.
- Left-aligned text. No centred hero, no icon cards, no emoji.
- Images are real captures or renders with a figure number and a caption that
  says what is shown.
- Every claim is checkable: link the ADR, and state what is not built yet.

## Keeping it true

- `app/status/page.tsx` and the "What is in it" list on the landing page say
  what is built. Update them when a milestone closes (plan:
  [`docs/plan/03-milestones.md`](https://github.com/rafalfigura/archi-struct/blob/main/docs/plan/03-milestones.md), "Closing a
  milestone").
- The command reference and every command count come from `data/commands/`. After
  commands change in the app, run `npm run sync-commands -- <app checkout>`
  (default `../archi-struct`) and commit the result.
- The download links point at the launcher assets of the latest GitHub release:
  `structa-launcher-windows-x64.exe` and `structa-launcher-linux-x64`. Set
  `released: true` in `lib/site.ts` once a release has them.
- `license` in `lib/site.ts` names the licence of the app's `LICENSE`, which `LICENSE`
  here copies; change them together. With it
  unset, the pages say the repository is not public yet.

## Images

Images in `public/img/` are WebP copies, 1600 px wide, of real captures of the
desktop app and of renders made by Structa. Capture the app at 2x with a
project open (in the app's repository, `cargo run -p structa-app -- <project>.structa`; use `xvfb-run`
without a display). When the app's interface changes, replace the captures and
check each caption and `alt` text still describes the picture.
