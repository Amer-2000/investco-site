# INVESTCO GROUP – standalone website (exported from Site123)

A plain HTML/CSS/JS copy of the Site123 site: no Site123 scripts, ads or "powered by" badge.
It works on any static host (cPanel, Netlify, Vercel, GitHub Pages, Cloudflare Pages).

## 1. Get the images and the video first
The images and the hero video are still on Site123's CDN. Pull them into `assets/` once:

- **Windows:** double-click `download-media.bat`
- **Mac / Linux:** `bash download-media.sh`

## 2. Contact form
Site123 handled form submissions for you. Here the form is set up in `assets/js/app.js`:

```js
var FORM_ENDPOINT = '';                        // e.g. https://formspree.io/f/xxxxxxx
var CONTACT_EMAIL = 'info@investco-group.com';
```

- If `FORM_ENDPOINT` is empty, pressing **Send** opens the visitor's email app with the message filled in, addressed to `CONTACT_EMAIL`.
- To get messages straight to your inbox, create a free form on Formspree (or Web3Forms) and paste its URL into `FORM_ENDPOINT`.

## 3. Structure
```
index.html                     Home (hero video slider, sectors, about, values, FAQ, contact)
sector-*.html                  6 sector pages
sector-certification/*.html    31 certification detail pages (ISO 9001, 14001, 22000…)
investco-news.html             Group news
world-news.html                Live world headlines (loaded in the browser through rss2json)
assets/css/                    tailwind.css, theme.css (colours and fonts), main, components, layout
assets/js/                     i18n*.js (Arabic/English text), app.js, faq.js, hero-slider.js, world-news.js
```

- **Colours and fonts:** `assets/css/theme.css`
- **Arabic and English text:** `assets/js/i18n.js` (shared text), `i18n-sectors.js`, `i18n-cert.js` and `i18n-news.js`. The page HTML holds the Arabic text, and the English toggle swaps it at runtime.
- The certification pages were `sector-certification/iso-9001-…` on Site123. They are now `sector-certification/iso-9001-….html`, so they also work when opened straight from disk.
