# prangout.com

A single-page memorial for **Prang Out** — the London streetwear label, 2010 to 2016.

White paper, black ink, no build step.

## Stack

Static HTML, CSS and one small ES module. No frameworks, no bundler, no npm.
Everything in this repo is what gets served.

## Structure

```
index.html                     the page
favicon.ico                    multi-size legacy icon
site.webmanifest               PWA icon metadata
robots.txt  sitemap.xml
vercel.json                    caching + security headers
assets/
  css/tokens.css               every design value lives here
  css/style.css                components; no raw values
  js/archive.js                renders the masonry grid from the manifest
  data/archive.json            the manifest (empty = archive stays hidden)
  fonts/geared-slab-bold.woff2 subset webfont for the tagline
  img/logo/                    lockup, mark, favicons
  img/archive/                 archive media goes here
  img/og.png                   social card
```

## Local development

```sh
python3 -m http.server 5500
```

Then open <http://localhost:5500>.

## Adding to the archive

The masonry grid is built and waiting. It stays hidden while
`assets/data/archive.json` is an empty array, so the memorial reads as one
quiet screen until there is something to show.

1. Drop files into `assets/img/archive/`.
2. Add an entry per item to `assets/data/archive.json`:

```json
[
  {
    "src": "/assets/img/archive/tee-01.webp",
    "alt": "Black tee, screen printed octopus",
    "caption": "Optional",
    "width": 1200,
    "height": 1600
  }
]
```

`type` may be `"image"` (default) or `"video"`. Including `width` and `height`
prevents layout shift. Only same-origin paths beginning with `/` are accepted.

The grid appears automatically on the next load. Nothing else to change.

## Type

- **Bodoni Moda** — the years and the thank-you line (Google Fonts)
- **Archivo** — labels and microcopy (Google Fonts)
- **Geared Slab Bold** — the tagline, served as a subset webfont from
  `assets/fonts/`. Source files are kept out of the repo; only the subset ships.

## Deployment

Deployed on Vercel from `main`. Any push to `main` goes live.
