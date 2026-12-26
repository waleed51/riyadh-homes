# riyadh-homes

Private single-user dashboard for a rental search. This repository holds only the page shell: no listings, no photos, no credentials.

- **Front end:** static files on GitHub Pages. No build step.
- **Data, photos, login:** Supabase project `rhkbfmmnbvqhpgmponuc`. Tables have row level security on with no policies, so only the server functions can read them.
- **Login:** Edge Function `api` checks the `DASH_USERNAME` and `DASH_PASSWORD` secrets. Password must be 10+ characters. Changing it signs every device out.
- **Daily merge:** SQL function `public.ingest(jsonb)`. New id is inserted; a known id is written only when price, ad licence, FAL number, status or stage changes, and each change is kept in `listing_history`.
- **Own domain:** set the `ALLOWED_ORIGIN` secret to the new origin.
- **Vendor:** PhotoSwipe 5.4.4 (MIT), Alexandria and IBM Plex Sans Arabic (OFL).
