# HairSafe

A luxury black-and-gold web app that helps people in the Chico area find and book
the right local hairstylist for their hair. Guests can browse stylists, search,
read the hair-care Q&A, and book on a stylist's own site without an account.
Customers sign in with an email + one-time code, take a 15-question quiz, and get
matched hairstyles, top-3 stylists, and products per care step. Stylists manage a
license-verified profile with photos, services, and a booking/Linktree link.
**HairSafe never handles payments or stores addresses.**

**Live app:** https://hairsafe-prototype-1.amplify.app — API: https://55ye9fcqoa.execute-api.us-east-2.amazonaws.com (Lambda, us-east-2)

## Architecture

| Layer | Tech | Where |
| --- | --- | --- |
| Frontend | React 19 + Vite (mobile-first, React Router) | `client/` → AWS Amplify |
| Backend API | Node/Express (`http://localhost:3000` locally) | `api/` → AWS Lambda + API Gateway via Serverless Framework (`api/serverless.yml`, us-east-2) |
| Database | Supabase Postgres (live, seeded) | `db/` scripts |

The frontend **never** talks to Supabase directly — every read/write goes through
the API (`/api/*`), which holds the service-role key server-side. `api/openapi.yaml`
documents every route; `tests/smoke.sh` exercises the API end-to-end.

## Repository layout

```
/client/            # React app — pages map 1:1 to the site map
  public/avatars/   # seeded stylist profile photos (SVG)
  public/portfolio/ # seeded portfolio images — 5 per specialization (SVG)
/api/               # Express API — routes/, lib/, src/lambda.js (Lambda entry),
                    # openapi.yaml, serverless.yml, README.md
/db/                # 01_schema.sql · 02_seed.sql · 03_policies.sql · 04_level3.sql
/tests/             # smoke.sh (curl checks) · requests.http (REST client)
amplify.yml         # Amplify build spec (builds client/ → dist)
.env.example        # required env vars (copy to .env — never commit .env)
```

## User roles (Level 3)

- **Guests** — browse/search stylists, read the Q&A, open booking links (no login).
- **Customers** — email + 6-digit-code sign-in, quiz, recommendations, saved
  stylists, appointments + reminders + Google Calendar, reviews, manage/delete
  minimal data (name, email, optional ZIP, optional phone).
- **Hairstylists** — same OTP sign-in (stylist role), profile editor (license,
  services, specializations incl. custom "Other", portfolio, availability,
  booking link), rating monitor status.
- **Admin** — seeded `admin` role reserved for content management.

## Local development

```bash
# 1) Environment — copy and fill with your Supabase project keys
cp .env.example .env          # SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, PORT=3000

# 2) API — http://localhost:3000
cd api && npm install && npm run dev

# 3) Client — http://localhost:5173 (Vite proxies /api → :3000)
cd client && npm install && npm run dev

# 4) Smoke test (needs the API running)
cd .. && bash tests/smoke.sh
```

## Deployment

```bash
# API → Lambda (needs AWS credentials configured + serverless v3)
cd api
export SUPABASE_URL=… SUPABASE_SERVICE_ROLE_KEY=…
npx serverless@3 deploy            # prints the API Gateway endpoint

# Frontend → Amplify
#   Console: New app → Host web app → connect this GitHub repo (amplify.yml
#   auto-detected, appRoot=client). Set env var VITE_API_URL=<endpoint>.
#   SPA fallback: postbuild copies dist/index.html → dist/404.html (the
#   curated AWS (new) console lacks rewrite rules; deep links render with a
#   404 status but full app content).
```

## Demo accounts

Sign in at `/signin` with any email — the 6-digit code is shown on-screen
(prototype delivery). Seeded accounts:

| Email | Role | Notes |
| --- | --- | --- |
| `jordan@hairsafe-demo.com` | customer | saved stylists, appointments, reviews |
| `maya@hairsafe-demo.com` | stylist | Maya Lin Studio profile + portfolio |

The nav's **Guest / Customer / Stylist** buttons are demo-only role previews
(per the spec); real sign-in is the email-code flow.

## Known issues / incomplete

- **Email delivery is simulated** — the one-time code is returned in the API
  response and shown on the verify page (no SMTP wired). Swap in Supabase Auth
  `signInWithOtp` or an SMTP provider for production.
- **Portfolio photos are curated CC-licensed images** served from
  `client/public/` — stylist *uploads* remain a 501 stub until Supabase
  Storage is wired (`POST /api/stylists/:id/portfolio`).
- **Google Calendar** — "Add to Google Calendar" opens a prefilled event link;
  OAuth sync is not implemented.
- **Rating monitor** — `GET /api/stylists/monitor` reports who *would* be
  warned/locked; automatic enforcement isn't scheduled.
- Payments intentionally out of scope — booking happens on the stylist's own site.

## Docs

`docs/PRD.md` · `docs/SITE_MAP.md` · `docs/TASKS.md` · `docs/WORKSPACE_RULES.md`
