# Pencilwala: K. Krishan Kundara

A static website with no build step: a curved 3D gallery, portfolio, services, about, contact and WhatsApp contact throughout. There is no form: every button opens a prepared WhatsApp message.

## Run it

```bash
python3 -m http.server 4173
```

Open http://localhost:4173. Opening `index.html` by double-click does not work, because browsers block JavaScript modules on `file://`.

## Before launch

1. In `data/config.js` set `domain` (WhatsApp, YouTube and Instagram are already set).
2. Run `node tools/build-pages.mjs` to write the domain into the pages, `sitemap.xml` and `robots.txt`.
3. Run `node tools/check.mjs`.
4. Confirm the artwork titles and fill in mediums and dimensions in `data/artworks.js`.
5. Upload everything except `assets ` (the original ZIP), `tools`, `.claude` and this file to any static host.

Until `whatsapp` is set, the WhatsApp buttons show the prepared message with Copy and Instagram options.

## Add an artwork

1. Save the photo (JPEG or WebP, about 1600px on the long side) in the matching folder under `public/assets/`.
2. Add an entry to `ARTWORKS` in `data/artworks.js`:

```js
{
  id: 'river-at-dusk', title: 'River at Dusk', category: 'Paintings',
  image: 'public/assets/paintings/river-at-dusk.jpg',
  medium: 'Acrylic', description: 'One or two sentences.', alt: 'What the photo shows',
  featured: false, published: true,
},
```

3. Run `node tools/check.mjs`, then `node tools/build-pages.mjs` to refresh the sitemap.

Paintings hang on the outer wall. Photos of classes and demonstrations (`moment: true`, category `Live Demonstrations` or `Classes & Workshops`) hang on the inner wall. It then appears in the 3D gallery, portfolio, filters and service examples. `category` must be one of `CATEGORIES`. The corridor gets longer as works are added. Optional fields are listed at the top of `data/artworks.js`.

Entries with `published: false` stay hidden. Set `showPlaceholders: true` in the config to show them as "More artwork coming soon".

## Files

| Path | Purpose |
| --- | --- |
| `data/config.js` | Contact details, InBidz partner badge, domain, colours, gallery options |
| `data/artworks.js` | Artwork manifest, categories, artist photos |
| `data/services.js`, `data/pages.js` | Services copy, page titles and descriptions |
| `src/gallery.js` | Three.js scene, camera, input, texture streaming |
| `src/main.js` | Navigation, routing, gallery overlay |
| `src/portfolio.js`, `src/pages.js`, `src/whatsapp.js` | Views and WhatsApp messages |
| `*.html`, `sitemap.xml`, `robots.txt` | Written by `tools/build-pages.mjs`; do not edit by hand |

Add `?flat` to the gallery address to preview the version shown when WebGL is unavailable.
