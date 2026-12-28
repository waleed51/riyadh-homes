# Riyadh Homes

A private site for finding a family flat in Riyadh, with accounts, plans and an admin area. Arabic and English.

- `index.html` + `main.js`: the site. `core.js` (server calls, sheets, paging, icons), `i18n.js` + `en.js` (languages), `logic.js` (facts, filters, score), `cover.js` (crops a cover out of a screenshot), `sw.js` (offline copy, shared links and pictures, notifications).
- `shell.js` + `shell.css`: the side menu, top bar and user icons, shared by the site and the admin area. `tour.js`: the first-visit tour (`users.tour_at` marks it done).
- `setup.js`: the first search, asked one question at a time after the tour. "Not now" keeps the admin's default filters (`app_settings.default_filters`).
- `admin.html` + `admin.js` + `admin.css`: users, plans, features, search settings and logs. Super admins only.
- The server is the `api` Supabase edge function: `index.ts` routes, `lib.ts` sign-in and shared pieces, `app.ts` what a user can do, `admin.ts` what an admin can do.

## Access
- `users` belong to one `roles` row (a plan). `role_features` lists what the plan includes. `user_features` adds or removes single features for one person. `user_access(id)` works out the result and the server checks it on every call.
- Plans are rows, not code: any number, any name, one `is_default` for new accounts, an optional `run_limit`. The admin edits them in Plans.
- Core features are always on. Turning a feature off never deletes what the person saved.
- Passwords are kept only as PBKDF2 hashes. Sessions can be ended from the profile or the admin area.
- If the owner is locked out: set `pass_hash` and `pass_at` to null on their `users` row, set new `DASH_USERNAME` and `DASH_PASSWORD` secrets (10+ characters), and sign in with those.

## Limits
- One network: 80 requests in 10 seconds (in memory, `flood()`). One account: 240 a minute (`session_me`). Both answer 429.
- Sign-in, per 15 minutes: 6 wrong tries per account and network, 12 per network, 40 per account. A lock never affects the owner on another network until the last one.
- Requests over 64 KB and photos over 3 MB are refused. Counters live in `rate_hits`; stops show in the admin Security page.
- `app_settings.run_daily_limit`: manual searches per user per day (1). Admins have no limit.

## Data
- Shared, facts only: `listings`, `listing_history`, `districts`, `runs`. Nothing about a person is ever stored in them.
- One person's: `marks`, `mark_history`, `views`, `searches`, `trips`, `actions`, `job_requests`, `push_subs`, `sessions`, `user_features`. Each has `user_id not null` with `on delete cascade`, and a check keeps photos in the person's own folder.
- `comment on table` says which group each table is in. `admin_health()` counts anything that breaks these rules and shows in System health.
- An ad's `stage='excluded'` means the ad itself is unusable (wrong district, monthly price, already let). Taste (ground floor, singles, no living room) is a fact on the ad and each person's filter decides.
- `job_start()` returns `wants`: up to 6 groups of conditions, asked-for first, then the longest waiting. Accounts still on the default filters do not steer the search.

### Adding things
- A feature: a row in `features`, a `need(me,'key')` in the server and a `can('key')` in the page. Plans pick it up by themselves.
- A filter: a key in `DEF` and a line in `pass()` and `fit()` (logic.js), and in `clean()` (app.ts). Old saved searches get the default.
- A personal table: `user_id uuid not null references users on delete cascade`, row security on, no grants to `anon` or `authenticated`.

- Logs are separate: `audit_log` (admins), `actions` (users), `auth_log` (sign-ins), `error_log` (faults), `runs` and `job_requests` (searches).
- The browser keeps a copy in IndexedDB and asks only for what changed, 150 flats at a time.

## Photos
Bayut and Wasalt photos are copied in the ad's own order. aqar.fm answers other sites with unrelated pictures, so its photos are never copied: each person adds the cover from their own screenshot.

## Starting a search from the site
Admin area, Search and sources: paste the link and token of a Claude routine's API trigger. They are stored encrypted.
