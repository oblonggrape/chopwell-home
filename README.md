# Chopwell website

A static Astro + Starlight site with a custom Earth Mode landing page and a Starlight walkthrough of the app.

## Run locally

```sh
npm install
npm run dev
```

Open the URL printed by Astro (normally http://127.0.0.1:4321).

```sh
npm run check
npm run build
npm run preview
```

## Content and links

- `src/components/Landing.astro`: landing page copy and browser drum demo.
- `src/components/AppGallery.astro`: five original app screenshots, full-size image links, and captions.
- `src/styles/earth.css`: layout and the app’s six Earth Mode colors.
- `src/site.ts`: public creator name, YouTube URL, TestFlight invite URL, and optional contact email. Links only appear when configured. No public identity or invite link has been guessed.
- `src/content/docs/getting-started.mdx` and `src/content/docs/guide/`: the walkthrough (see below).
- `public/images/screenshots/`: pictures of the app itself, with a demo beat loaded. The hero sequencer is an interactive browser illustration, not an app screenshot.

The demo generates its own kick, snare, and hi-hat sounds with Web Audio after a click. No audio files, tracking, form collection, or backend are used. The app icon, favicon, and Apple touch icon use the original Chopwell app assets.

## Updating the walkthrough

The guide runs in the order you'd make a beat. Each page is one file of plain text in `src/content/docs/`:

| File | Page |
|---|---|
| `getting-started.mdx` | Start here |
| `guide/start.mdx`, `guide/samples.mdx`, `guide/chopping.mdx`, `guide/drums.mdx` | Steps 1 to 4 |
| `guide/instruments.mdx`, `guide/arrange.mdx`, `guide/mixing.mdx`, `guide/export.mdx` | Steps 5 to 8 |
| `more/recording.mdx`, `more/sync.mdx` | Recording; sync and sharing |
| `more/buttons.mdx`, `more/shortcuts.mdx` | Every button; Mac shortcuts |

- **Change a page:** edit its file. Use the button names exactly as the app shows them.
- **Add a page:** add an `.mdx` file in `guide/` or `more/` with a `title`, a `description`, and `sidebar.order`. It appears in the menu by itself.
- **Pictures:** `<Shot file="guide/drums" alt="…">Caption</Shot>` shows `public/images/guide/drums.webp`. Without a folder, `file` means `public/images/screenshots/`, which the home page also uses. Add `size="small"`, `"medium"` or `"phone"` for tall pictures.
- **The numbered button map** on the first page is `src/components/ButtonMap.astro`. Its lists draw both the numbers and the text under the picture, so adding a line renumbers everything. Its screenshot is `public/images/guide/screen.webp`.
- **Links between pages** are relative (`../chopping/`), so they work both locally and under `/chopwell/`.

The first page says which beta the guide was checked against; update that line when you go through it again. When the app renames Omaha CW7 and Whole Grains, delete the note in `guide/instruments.mdx` and retake `public/images/guide/instruments.webp`.

## Publish

Public website: [oblonggrape.com/chopwell/](https://oblonggrape.com/chopwell/).

The main `oblonggrape/oblonglabs` deployment builds this repository from `main`
and publishes it under `/chopwell/`. To preview the permanent address locally:

```sh
SITE_URL=https://oblonggrape.com BASE_PATH=/chopwell/ npm run build
BASE_PATH=/chopwell/ npm run preview
```

The site works locally at `/` without these variables. The build output is `dist/`.

After editing this site, commit and push to `main` in `oblonggrape/chopwell-home`.
Then run **Actions → Deploy website to GitHub Pages → Run workflow** in
[`oblonggrape/oblonglabs`](https://github.com/oblonggrape/oblonglabs/actions)
to update the public website. Pushing to `main` in `oblonglabs` also rebuilds it.

The workflow in this repository continues to publish a separate GitHub Pages
copy using its repository base path. It does not refresh the shared domain;
use the Oblong Labs workflow for that.

Built using [Starlight component overrides](https://starlight.astro.build/guides/overriding-components/) and [custom CSS](https://starlight.astro.build/guides/css-and-tailwind/).
