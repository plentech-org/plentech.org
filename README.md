# plentech.org

The concept website for **Plentech**: simple, strong, reliable, repairable appliances, designed and made in Australia.

Plentech is a concept. Nothing on this site is for sale.

## What's here

- `public/` is the whole website: plain HTML and CSS, with a few lines of JavaScript for the product filters and the mini PC options. No build step, no trackers, no outside requests. Fonts (Inter Tight and IBM Plex Mono, SIL Open Font License) are hosted in `public/assets/fonts`.
- `wrangler.jsonc` tells Cloudflare to serve the `public` folder.

## Viewing it locally

Open `public/index.html` in a browser.

## Publishing

Cloudflare deploys this repository automatically. Every push to `main` goes live.
