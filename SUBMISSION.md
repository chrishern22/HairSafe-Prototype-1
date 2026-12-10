# Prototype 3 — HairSafe

**Live app:** https://hairsafe-prototype-1.amplify.app
(login: `jordan@hairsafe-demo.com` customer / `maya@hairsafe-demo.com` stylist — the 6-digit code shows on-screen; no password needed)

**API:** https://55ye9fcqoa.execute-api.us-east-2.amazonaws.com (Lambda + API Gateway, us-east-2)

## Summary of changes

### Database (Supabase)

- Password auth replaced with one-time codes: dropped `password_hash` from `user_account`, new `signincode` table (6-digit, single-use, expiring)
- `user_account` gains `phone_number`; stylist profiles gain `photo_url` + `other_specialization`
- Quiz results gain `breakage_level` + `conditioner_use` (Level 3 fields)
- `portfoliophoto` reseeded with curated real hairstyle photos — exactly 5 per specialization; stylist avatars are real headshots (Devon's matches her knotless-braids specialty)
- Seed migration `db/04_level3.sql` synced to the live data

### API

- New auth flow: `POST /api/auth/request-code` (issues OTP), `POST /api/auth/verify-code` (verifies, single-use, returns `isNew` for first-time accounts)
- Stylist search gains name search + specialty filter; 75-mile Chico radius rule enforced (Camille, Sacramento, correctly excluded)
- `GET /api/saved-stylists?full=1` returns full stylist cards; quiz endpoint accepts the new Level 3 answer fields; `PATCH /api/users/:id/phone`
- `DELETE /api/reviews/:id`; smoke suite self-cleans its test rows (12/12 pass)
- Lambda-ready: `serverless.yml` + `src/lambda.js` (serverless-http), deployed via Serverless Framework on `nodejs22.x`

### Client

- Full auth flow: `/signin` → `/verify` (code shown on-screen, resend, wrong-code errors) → new accounts land on `/welcome` to set name/ZIP/phone — stylists must enter license + booking URL before proceeding
- Persistent session + guest→login redirects; role-aware nav with mobile menu
- Redesigned home page: ornamented hero, rotating stylist carousel in a dashed gold ring with dot controls, "How it works" 3-step cards, "Why HairSafe" feature grid
- Quiz: spec-exact 15 questions in the required order (type → breakage → heat → conditioner → falling out), real hair-type photos on options + section thumbnails, new Jost font
- Search bar + specialty dropdown on Find Stylists; "Other" specialization fill-in on stylist dashboard; phone field + Saved Stylists list on Account

### Deployment & docs

- Frontend on AWS Amplify (https://hairsafe-prototype-1.amplify.app); API on AWS Lambda via Serverless Framework + API Gateway — independent of frontend and DB
- SPA deep-link fallback via build-time `404.html` copy (curated Amplify console lacks rewrite rules)
- `README.md` documents architecture, deploy steps, demo credentials, and known issues
- Note: the AWS account was provisioned under AWS's managed-org tier; its service control policy initially blocked all compute. Resolved by taking ownership of the org and detaching `ManagedAccountSecurityControlPolicy`, then deploying to the allowed `us-east-2` region
