# Structa landing page

The public page for Structa: what the app is, which tools work today and which
come in 0.1, how agents use it, and where to download the launcher. Plain HTML
and one stylesheet; there is no build step.

| File | What |
| --- | --- |
| `index.html` | The page |
| `styles.css` | All styles, light and dark |
| `screenshots/` | Captures of the desktop app (see below) |
| `vercel.json` | Clean URLs and caching headers for Vercel; skips a deploy when a commit changes nothing under `site/` |

## Preview

```
python3 -m http.server -d site 8000   # then open http://localhost:8000
```

## Deploy on Vercel

Import the repository in Vercel and set **Root Directory** to `site`, with the
framework preset "Other" and no build or install command. Vercel then deploys
`main` to production and every pull request to a preview URL.

## Keeping it true

The page states which tools work now and which are still planned for 0.1, and
lists the milestones. When a milestone closes, update the tags in the "What is
in the box" section and the milestone list (plan:
[`docs/plan/03-milestones.md`](../docs/plan/03-milestones.md), "Closing a
milestone").

The download buttons link to the launcher assets of the latest GitHub release:
`structa-launcher-windows-x64.exe` and `structa-launcher-linux-x64`. If the
release workflow renames them, change the links here too.

## Screenshots

Screenshots are real captures of the desktop app, never mock-ups. Capture them
at 2x, 2560 × 1600, with the example project open (`cargo run -p structa-app --
<project>.structa`; use `xvfb-run` without a display):

| File | Shows |
| --- | --- |
| `app-overview.png` | The whole window with the house selected: viewport, outliner, properties panel |
| `push-pull-typing.png` | The Push/Pull tool with 1800 mm typed in the toolbar |
| `push-pull-done.png` | The same view after Enter, with the annex raised |
