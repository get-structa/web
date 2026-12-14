# Structa website

The public site for Structa: a landing page, the design explanation, the docs
and a status page. Next.js (App Router) with static output, deployed on Vercel.

| Path | What |
| --- | --- |
| `app/page.tsx` | Landing page |
| `app/design/page.tsx` | "How it works": the command interface, transactions, history, parallel work and recovery, each with its costs |
| `app/docs/` | Docs frame; `[slug]` renders an MDX page, `commands` the generated command reference |
| `app/status/page.tsx` | What is built and what is still open |
| `content/docs/*.mdx` | The docs pages. `lib/docs.ts` is their table of contents |
| `components/SessionSim.tsx` | The interactive session: person, agent, timeline, crash. A simulation of the rules of ADRs 03-04, 03-05 and 01-04, not the app |
| `components/Diagrams.tsx` | The static diagrams, as inline SVG |
| `lib/site.ts` | Repository URL, licence and release state. Pages read these, so set `license` and `released` here when they change |
| `lib/commands.ts` | Reads `../docs/api/commands/*.json` at build time |
| `public/img/` | Screenshots and renders (see below) |
| `app/globals.css` | All styles, light and dark, hand-written |
| `vercel.json` | Framework and build settings; skips a deploy when a commit changes nothing under `site/` or `docs/api/` |

## Develop

```
cd site
npm install
npm run dev        # http://localhost:3000
npm run build      # type-checks and prerenders every page
```

Node 20.9 or newer. Fonts are bundled from `@fontsource`, so the build needs no
network access beyond `npm install`.

## Deploy on Vercel

Import the repository in Vercel and set **Root Directory** to `site`. Leave
"Include files outside the root directory in the Build Step" on (the default):
the command reference reads `docs/api/commands/`. `vercel.json` sets
the framework, install and build commands. Vercel then deploys `main` to
production and every pull request to a preview URL.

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
  [`docs/plan/03-milestones.md`](../docs/plan/03-milestones.md), "Closing a
  milestone").
- The command reference and every command count are generated; they need no
  editing.
- The download links point at the launcher assets of the latest GitHub release:
  `structa-launcher-windows-x64.exe` and `structa-launcher-linux-x64`. Set
  `released: true` in `lib/site.ts` once a release has them.
- `license` in `lib/site.ts` names the licence of `../LICENSE`; change both together. With it
  unset, the pages say the repository is not public yet.

## Images

Images in `public/img/` are WebP copies, 1600 px wide, of real captures of the
desktop app and of renders made by Structa. Capture the app at 2x with a
project open (`cargo run -p structa-app -- <project>.structa`; use `xvfb-run`
without a display). When the app's interface changes, replace the captures and
check each caption and `alt` text still describes the picture.
