# api

Express API for HairSafe. Serves the stylist directory, quiz recommendations,
appointments, reviews, and Q&A content to the client. Auth (customer and
hairstylist roles) is handled through Supabase Auth — see
[../docs/PRD.md](../docs/PRD.md) and [../docs/TASKS.md](../docs/TASKS.md).

## Run locally

```bash
cd api
cp .env.example .env   # fill in Supabase + Google values when implemented
npm install
npm run dev            # http://localhost:3000 — GET /api/health returns {"status":"ok"}
```

All routes are stubs for Prototype 1: `GET /api/stylists` and `GET /api/qna`
return seed data; everything else returns `501 { "message": "Not implemented" }`.
