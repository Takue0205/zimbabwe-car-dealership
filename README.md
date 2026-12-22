# Drive — static car dealership website

Four pages, plain HTML / CSS / JavaScript, no build step, no dependencies.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Home: search bar, 6 featured cars, "Why buy from us" |
| `cars.html` | All cars with filters (make, price, year, fuel, transmission, body type) |
| `car.html` | Car details with photo gallery and WhatsApp button (`?id=car-id`) |
| `contact.html` | WhatsApp, phone, address, map, hours, short enquiry form |
| `css/styles.css` | Mobile-first styling; change `--accent` for the accent colour |
| `js/config.js` | **All dealership placeholders and contact details** |
| `js/cars.js` | **All car stock — the only file to edit to add, edit or sell a car** |
| `js/site.js` | Shared rendering, filters, gallery and WhatsApp links |

## Before going live

1. Open `js/config.js` and replace every `[...]` placeholder with your real
   dealership name, town, phone, WhatsApp number (include country code), email,
   address and opening hours.
2. For the live map, paste your Google Maps **Embed a map** iframe `src` into
   `DEALERSHIP.mapEmbedUrl`. Until then, the Contact page shows a clearly marked
   map placeholder with a "Open in Google Maps" link.
3. Edit `js/cars.js` to replace the sample cars with your own stock:
   - Copy a car object to add a new one (use a unique `id`).
   - Change values to edit a car.
   - Set `sold: true` to mark a car as sold (it stays listed with a SOLD badge
     and its WhatsApp button is replaced by "Ask about similar cars").
   - Set `featured: true` on up to 6 available cars for the Home page.
   - `photos` uses free Unsplash photo IDs (compressed on the fly via
     `w=480/800/1200&q=65`). To use your own photos, put local paths such as
     `"images/hilux-1.jpg"` in the `photos` array.
4. The "Drive" wordmark in the header and footer uses a red slanted "i";
   the dealership name used in titles, messages and the footer comes from
   `DEALERSHIP.name` in `js/config.js` (town is set to Bulawayo). Remaining
   `[...]` placeholders are your contact details and street address.

## Preview locally

Open the folder with any static server, for example:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`. Upload the whole folder to any static host
(Netlify, Vercel, cPanel, GitHub Pages) — no server-side code required.

## Notes

- The enquiry form and all car WhatsApp buttons open WhatsApp with the message
  pre-filled; no backend, login or online payment is needed.
- Photos use `srcset`, `loading="lazy"` and `decoding="async"`, and there are no
  web fonts. Animations use CSS transform/opacity only, are short, and turn off
  automatically when the device requests reduced motion.
