# شقق الرياض

Private single-user dashboard for family rentals in Riyadh. This repo holds only the page code; listings, photos and notes live in a private Supabase project and are served after login.

- `index.html`, `app.js`, `app.css`: static site on GitHub Pages, no build step.
- `geo.json`: centre points of Riyadh districts, from [homaily/Saudi-Arabia-Regions-Cities-and-Districts](https://github.com/homaily/Saudi-Arabia-Regions-Cities-and-Districts).
- Supabase Edge Function `api`: login, data, marks and user reports, saved searches, run requests, adding an ad by link.
- Supabase Edge Function `photos`: copies the photos of a saved ad, named after the source file.
- Database: `job_start()` tells the twice-daily task what to read, `ingest()` saves without duplicates and keeps history.

Secrets (Supabase > Edge Functions > Secrets): `DASH_USERNAME`, `DASH_PASSWORD` (10+ characters), and optionally `JOB_FIRE_TOKEN` so the run button starts the search at once.
