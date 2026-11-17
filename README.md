# HairSafe

A mobile-first web app that helps people in the Chico area find and book the right local hairstylist for their hair. Customers take a short hair quiz, browse a ranked stylist directory, and book through the stylist's own website or social media — **HairSafe never handles payments**. Stylists create profiles with services, specialties, prices, availability, and their own booking link. A Q&A section teaches basic hair care.

## Repository layout

```
/client/     # React app (local dev: Vite) — mobile-first
/api/        # Express API (local dev: Node)
/supabase/   # SQL migrations + seeds
/docs/       # PRD, site map, task list, workspace rules
```

## Documentation

| Doc | Purpose |
| --- | --- |
| [docs/PRD.md](docs/PRD.md) | Product requirements and technical architecture (schema + API routes) |
| [docs/TASKS.md](docs/TASKS.md) | Development task list mapped to user stories US-01–US-10 |
| [docs/WORKSPACE_RULES.md](docs/WORKSPACE_RULES.md) | Naming, commits, branching, privacy guardrails |
| [docs/SITE_MAP.md](docs/SITE_MAP.md) | Hierarchical site map of all screens |

The original project specification is in [HairSafe__Level_1_Specification.pdf](HairSafe__Level_1_Specification.pdf).

## User roles

- **Customers** — hair quiz, stylist directory, appointments + reminders, reviews, manage/delete their own data (US-01–US-08, US-10).
- **Hairstylists** — separate login, profile with services/specialties/prices/location/availability/booking link (US-09).

## Out of scope (v1)

Payment processing, product recommendations/tracking, hair or scalp diagnosis, in-app messaging, social media integration, push notifications, light/dark theme toggle (fixed luxury black-and-gold theme).

## Tech stack

- **Client:** React + Vite, mobile-first responsive (PWA planned)
- **API:** Node.js + Express
- **Database:** Supabase (PostgreSQL) + Supabase Auth
- **External:** Google Calendar (reminders), stylists' own booking sites

## Getting started

```bash
# API — http://localhost:3000 (GET /api/health -> {"status":"ok"})
cd api && cp .env.example .env && npm install && npm run dev

# Client — http://localhost:5173 (/api proxied to the API)
cd client && npm install && npm run dev
```

Prototype 1 is a scaffold: pages and routes are placeholders mapped to user
stories. `/stylists` and `/learn` serve seed data from the API; everything else
returns `501 Not implemented` (see [docs/TASKS.md](docs/TASKS.md) for T-01–T-61).

**Team:** Analyst — Penny Hall · Client — Jahmal Hutson · Builder — Christian Hernandez
