# Chopwell website

A static Astro + Starlight site with a custom Earth Mode landing page and a Starlight first-steps guide.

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
- `src/content/docs/getting-started.mdx`: first-steps guide, rendered by Starlight.
- `public/images/track-fx.png`: actual app FX preview, copied from the local app diagnostics. The hero sequencer is an interactive browser illustration, not an app screenshot.

The demo generates its own kick, snare, and hi-hat sounds with Web Audio after a click. No audio files, tracking, form collection, or backend are used. The app icon, favicon, and Apple touch icon use the original Chopwell app assets.

## Publish

The build output is `dist/`. Use any static host. Set the final URL before building so Astro can generate canonical metadata and a sitemap:

```sh
SITE_URL=https://your-domain.example npm run build
```

For GitHub Pages under a repository path:

```sh
SITE_URL=https://YOUR-USERNAME.github.io BASE_PATH=/chopwell-home npm run build
```

The site works locally without these variables. Set real URLs, identity, and the final domain before launch. Publishing and search engine indexing are separate from this local first pass.

Built using [Starlight component overrides](https://starlight.astro.build/guides/overriding-components/) and [custom CSS](https://starlight.astro.build/guides/css-and-tailwind/).

## GitHub Pages deployment

The repository is `oblonggrape/chopwell-home`. The Pages workflow derives the site URL and repository base path from the GitHub owner and repository name on every push to `main`, so renaming either keeps the generated asset paths correct. In GitHub repository Settings → Pages, set Source to **GitHub Actions**.

Public website: https://oblonggrape.github.io/chopwell-home/
