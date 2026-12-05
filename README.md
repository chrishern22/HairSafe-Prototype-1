# HairSafe

A mobile-first web app that helps people in the Chico area find and book the right local hairstylist for their hair. Customers take a short hair quiz, browse a ranked stylist directory, and book through the stylist's own website or social media — **HairSafe never handles payments**. Stylists create profiles with services, specialties, prices, availability, and their own booking link. A Q&A section teaches basic hair care.

## Repository layout

```
/client/     # React app (local dev: Vite) — mobile-first, mock data (Prototype 2)
/api/        # Express API (local dev: Node) — wired to Supabase in the backend step
/db/         # 01_schema.sql + 02_seed.sql — Level 2 schema (15 entities + 7 junctions)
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

## User roles (Level 2)

- **Guests** — browse stylists, read the Q&A, and open booking links without an account (US-07).
- **Customers** — 15-question hair quiz, recommendations (hairstyles, stylists, products), top-3 + all-stylists directory, saved stylists, appointments + reminders, reviews, manage/delete minimal personal data — email, display name, optional ZIP only (US-01–US-10, US-12).
- **Hairstylists** — license-verified profile: services, specializations, portfolio photos per specialization, prices, availability, booking/Linktree link; rating monitor (US-11, US-13).

## Out of scope (Level 2)

Payment processing or storing financial data, *selling* products (recommendations are in scope as of Level 2), hair or scalp diagnosis, in-app messaging, social media integration, push notifications, light/dark theme toggle (fixed luxury black-and-gold theme).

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
