# api

Express API for HairSafe (Level 2). Serves the stylist directory,
recommendations, products, appointments, reviews, saved stylists, and Q&A
content. Auth (customer / stylist / admin roles) will use Supabase Auth.

Prototype 2 status: **mock-data stubs** — Supabase wiring, real persistence,
and `openapi.yaml` land in the backend step.

## Run locally

```bash
cd api
cp .env.example .env    # fill Supabase + Google values when backend is wired
npm install
npm run dev             # http://localhost:3000
```

## Endpoints (Level 2)

| Method | Path | Story | Status |
| --- | --- | --- | --- |
| GET | `/api/health` | — | live → `{status:"ok"}` |
| GET | `/api/stylists?view=top3\|all&maxDistance=&day=&minRating=` | US-02/03/07 | mock data |
| GET | `/api/stylists/:id` | US-07 | mock (incl. reviews) |
| POST/PATCH | `/api/stylists` · `/:id` · `/:id/photos` | US-11 | 501 stub |
| POST | `/api/recommendations` | US-02/04/05 | mock data |
| GET | `/api/products?careStep=&priceTier=&hairType=&issue=` | US-04 | mock data |
| GET | `/api/education?top20=1&hairType=&issue=` | US-06 | mock data |
| GET | `/api/reviews?stylistId=` | US-12 | mock read |
| GET/POST/DELETE | `/api/saved-stylists` | US-08 | 501 stub |
| POST/GET | `/api/quiz` · `/:id` | US-01 | 501 stub |
| GET/POST/PATCH/DEL | `/api/appointments` · `/:id/calendar` | US-08/09 | 501 stub |
| POST | `/api/reviews` | US-12 | 501 stub |
| GET/PATCH/DELETE | `/api/users/me` | US-10 | 501 stub |
| POST | `/api/auth/register` · `/login` · `/logout` | US-08/11 | 501 stub |
