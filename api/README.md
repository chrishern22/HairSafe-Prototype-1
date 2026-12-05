# HairSafe API (Prototype 2)

Express server on `http://localhost:3000` backed by a **live Supabase** PostgreSQL
database via the **service-role key**. The React client calls this API for all
data — it never talks to Supabase directly and never sees the service key.

Full route documentation: [`openapi.yaml`](./openapi.yaml) (OpenAPI 3.0).

## Setup

```bash
cd api
npm install
```

### Environment variables

Create `api/.env` (or the repo-root `.env` — both are loaded; api/.env wins):

| Variable | Required | Purpose |
|---|---|---|
| `SUPABASE_URL` | yes | `https://<project>.supabase.co` (Project Settings → API) |
| `SUPABASE_SERVICE_ROLE_KEY` | yes* | service-role key — server-only, never shipped to the client |
| `SUPABASE_SECRET_KEY` | yes* | accepted as a fallback if no service-role key is set |
| `PORT` | no | defaults to `3000` |

\* One of the two key names must be set. Without them the server still boots,
`/api/health` returns `503` with `db: "not-configured"`, and data routes return
`503` — handy for frontend-only work.

### Load the database first

In the Supabase SQL editor, run (in order):

1. `db/01_schema.sql` — tables, PKs/FKs, constraints
2. `db/02_seed.sql` — Chico/Oroville/Sacramento sample data

### Run

```bash
cd api && npm run dev          # API on :3000
cd client && npm run dev       # React client on :5173 (Vite)
```

The client reads `VITE_API_URL` (default `http://localhost:3000`).

### Smoke test

```bash
./tests/smoke.sh                        # BASE_URL defaults to http://localhost:3000
BASE_URL=http://localhost:3000 ./tests/smoke.sh
```

Exercises 4+ GETs (health, stylists, top-3, education, recommendations, stylist
detail), POST writes (review, saved-stylist), DELETE saved-stylist, and two
`400` validation checks. Exits non-zero on any failure.

## Endpoints

### Reads

| Route | Purpose |
|---|---|
| `GET /api/health` | Server + Supabase connectivity (`db: connected`) |
| `GET /api/reference` | Hair types, issues, specializations, care steps |
| `GET /api/stylists` | Non-locked stylists ≤75 mi of Chico; `mode=top3\|all`, `maxDistance`, `minPrice`, `maxPrice`, `city`, `dayOfWeek`, `minRating`, `hair_type_id`, `specialization_ids` |
| `GET /api/stylists/:id` | Full profile: license, services, availability, portfolio grouped by specialization, reviews (null user → "Anonymous User") |
| `GET /api/stylists/monitor` | US-13 rating-monitor status check |
| `GET /api/recommendations` | `quiz_result_id` **or** `hair_type_id`/`heat_styling_frequency`/`hair_issue_ids`/`specialization_ids` → hairstyles + top-3 stylists + 3-tier products per care step |
| `GET /api/education` | `?top20=1` (default) or `?targeted=1` + `hair_type_id`/`hair_issue_ids` |
| `GET /api/products` | `?care_step_id`, `?price_tier`, `?hair_type_id`, `?hair_issue_id` |
| `GET /api/appointments?user_id=` | User's appointments |
| `GET /api/reviews?stylistId=` | Public stylist reviews |
| `GET /api/saved-stylists?user_id=` | Customer's saved stylists |
| `GET /api/quiz-results/latest?user_id=` | Most recent quiz result |

### Writes

| Route | Purpose |
|---|---|
| `POST /api/users` | Signup (stylists: `license_number` required → creates profile) |
| `POST /api/users/login` | Prototype login (seeded demo accounts accept any password) |
| `PATCH /api/users/:id` | Update display name / email / ZIP only |
| `DELETE /api/users/:id` | Deletes personal data; reviews become anonymous |
| `POST /api/quiz-results` | Validate all 15 answers + save result + junctions |
| `POST /api/appointments` | Record external booking (15-min reminder default) |
| `PATCH /api/appointments/:id` | Toggle reminder / mark in calendar / status |
| `POST /api/reviews` | Stars 1–5 + comment ≥10 chars; optional `appointment_id`, `photo_urls` |
| `POST /api/saved-stylists` | Save stylist |
| `DELETE /api/saved-stylists` | Unsave stylist |
| `PATCH /api/stylists/:id` | Stylist edits profile, services, availability, specializations |

### Stubs (later work)

| Route | Status |
|---|---|
| `POST /api/stylists/:id/portfolio` | 501 — photo upload pending Supabase Storage |
| `POST /api/auth/signup` / `POST /api/auth/login` | 501 — real auth = Supabase Auth (US-07) |

## Architecture rules

- Service-role key lives **only** in `.env` (gitignored); the client gets
  shaped JSON, never raw table access.
- Distance is computed server-side (haversine) from Chico `39.7285, -121.8375`;
  Sacramento-seeded stylists are excluded past 75 miles.
- `locked` stylists are hidden everywhere; `warned` stay visible with a badge.
- No phone numbers, home addresses, or payment fields anywhere in the API.
