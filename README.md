# شقق الرياض

Private single-user dashboard for family rentals in Riyadh. This repo holds only the page code; listings, photos and notes live in a private Supabase project and are served after login.

- `index.html`, `main.js`, `logic.js`, `app.css`: static, phone-first site on GitHub Pages, no build step. `logic.js` holds the filters, warnings and score.
- `vendor/`: PhotoSwipe (MIT) and Leaflet (BSD-2). Map tiles: OpenStreetMap. Font: Readex Pro (OFL).
- `geo.json`: centre points of Riyadh districts, from [homaily/Saudi-Arabia-Regions-Cities-and-Districts](https://github.com/homaily/Saudi-Arabia-Regions-Cities-and-Districts).
- Supabase Edge Function `api`: login, data, marks and user reports, saved searches, run requests, adding an ad by link.
- Supabase Edge Function `photos`: copies the photos of a saved ad, named after the source file.
- Database: `job_start()` tells the twice-daily task what to read, `ingest()` saves without duplicates and keeps history.

- `sw.js`: keeps the page and photos on the phone, and shows notifications.
- Photos: bayut and wasalt photos are copied in the ad's own order. aqar.fm answers other sites and servers with unrelated pictures, so its photos are never copied; the page links to the ad and lets the person add their own screenshots.
- Place search: OpenStreetMap Nominatim, only when the person asks for a place.

Secrets (Supabase > Edge Functions > Secrets): `DASH_USERNAME`, `DASH_PASSWORD` (10+ characters).
Optional: `JOB_FIRE_URL` and `JOB_FIRE_TOKEN` from a Claude routine's API trigger, so the search button starts the search by itself.
