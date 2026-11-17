# client

React client for HairSafe, built with Vite. Mobile-first responsive layout;
fixed luxury black-and-gold theme (no dark/light toggle per spec).

## Run locally

```bash
cd client
npm install
npm run dev        # http://localhost:5173 — /api proxied to localhost:3000
```

Pages are placeholders mapped to user stories US-01 through US-10. The
`/stylists` and `/learn` pages fetch from the API's seed-data endpoints, so
start `api` first (or those pages show a friendly "API not reachable" note).
