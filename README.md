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

Vercel project `prang-out`, linked to this repo. **Any push to `main` deploys to
production automatically.** There is no build step; Vercel serves the files as
they are. `vercel.json` supplies caching and security headers.

## Analytics

Google Analytics 4, measurement ID **`G-7Z2CD46XC6`** (property "Prang Out",
separate from the portfolio's property so the reports stay clean).

The tag sits in `<head>` in `index.html`. There is one page, so there is one
snippet — if a second page is ever added, it needs the same tag.

No consent banner, matching the pattern on edwardstone.design. Worth revisiting
if the site ever grows beyond a memorial page, since GA4 sets cookies and most
of the audience is UK-based.

## Domains

The canonical hostname is **www.prangout.com**. Everything else should end up
there or say so with a canonical tag.

| Hostname | Behaviour |
| --- | --- |
| `www.prangout.com` | The site. This is canonical. |
| `prangout.com` | Redirects to `www.prangout.com` |
| `www.prangout.com.au` | Serves its own copy of the site |
| `prangout.com.au` | Redirects to `www.prangout.com.au` |
| `prangout.net` | Not configured — still on registrar parking |

`.com.au` serving a second copy rather than redirecting is deliberate-ish and
harmless: every page carries `<link rel="canonical" href="https://www.prangout.com/">`,
so search engines treat the `.com` as authoritative. If you would rather it
bounced, set it to redirect in Vercel and nothing in this repo needs to change.

All three domains are registered at **GoDaddy**, using GoDaddy nameservers
(`*.domaincontrol.com`). DNS is per-domain — there is no shared zone, so each
domain you want live needs its own records.

### Pointing another domain at the site

Two separate steps, and **both are required**:

1. **DNS, at GoDaddy.** Delete the parking `A` records for `@` first or they
   conflict, then add an `A` record on `@` pointing at Vercel's IP. Leave `www`
   as a `CNAME` to `@` (GoDaddy's default — it works), or point it at
   `cname.vercel-dns.com`, which Vercel prefers.

2. **Vercel.** Add the domain under the project's Settings → Domains.

If you do only step 1, the request reaches Vercel but Vercel does not know which
project owns the hostname, and you get a plain-text `404` with
`X-Vercel-Error: DEPLOYMENT_NOT_FOUND`. That error means "DNS is right, the
domain is not attached" — it is not a DNS problem, so do not go back and fiddle
with records.

> **Do not copy an IP address out of this file.** Vercel's apex IP is
> account-specific and it changes. Read the value Vercel shows you when you add
> the domain. (This project was briefly misconfigured by trusting a documented
> IP that was correct in general and wrong for this account.)

Certificates are issued by Let's Encrypt automatically once DNS resolves.
Expect a few minutes where the hostname resolves but HTTPS fails — that is
provisioning, not a fault. Retry before debugging.
