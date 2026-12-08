# AlphaOx42 lab notes

Source of <https://alphaox42.github.io/>. Plain HTML with one stylesheet and no build step: a dark, modern look with slowly drifting blurred colour glows behind frosted-glass cards. GitHub Pages serves the `master` branch as it is; `.nojekyll` switches Jekyll off.

## Layout

| Path | Contents |
|------|----------|
| `index.html` | Landing page: one clickable card per topic |
| `networking/` | Networking course. A placeholder until the course repository publishes into it (see below) |
| `embedded-linux/`, `devops/` | Placeholders for the next topics |
| `quickref/` | Quick refs hub and one page per tool (`lazyvim.html`) |
| `assets/css/site.css` | The only stylesheet |
| `assets/js/site.js` | Makes the card glow follow the mouse; decorative only |
| `assets/js/filter.js` | Keymap filter on quick ref pages; the pages work without it |
| `assets/fonts/` | Geist and Geist Mono, hosted here |
| `404.html` | Shown by GitHub Pages for any missing path |
| `apps/finance.html` | Telegram mini app, not linked from the site |

## Networking course

The course repository's workflow `.github/workflows/publish-site.yml` builds the course on each release and copies it into `networking/`, replacing the placeholder. It needs, in the course repository:

- variable `SITE_REPO` = `AlphaOx42/alphaox42.github.io`
- variable `SITE_DIR` = `networking`
- secret `SITE_DEPLOY_KEY`: private half of a deploy key that has write access to this repository

Don't edit `networking/` by hand: each publish replaces the whole folder. After the first publish, change the Networking card's status in `index.html` to Available.

## Adding a topic or a quick ref

1. Copy a placeholder folder, for example `devops/`, and change its texts.
2. Copy a card in `index.html` (or in `quickref/index.html`). Give it the next `--i` value, so it fades in after the others, and an accent: `--accent: var(--cyan | --amber | --violet | --green)`.
3. Pick the status: `status-live` (green dot, available), `status-wip` (pulsing amber dot, coming soon or in progress), or no extra class (grey dot, planned).
4. Add the page to the navigation bar of every page, and set the page's accent on its `<body>`.

## Preview

```sh
python3 -m http.server -d . 8000
```

Then open <http://localhost:8000/>.

## Fonts

Geist and Geist Mono, copyright Vercel and The Geist Project Authors, are licensed under the SIL Open Font License 1.1 (`assets/fonts/OFL-*.txt`). Taken from Fontsource 5.3.1. They are hosted here so that pages make no requests to other servers.
