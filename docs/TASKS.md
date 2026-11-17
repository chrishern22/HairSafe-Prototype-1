# HairSafe — Task List

Tasks are grouped by feature and mapped to user stories (see [PRD.md](PRD.md#15-user-stories-v1-scope)). Task IDs are used in branch names and commit messages (see [WORKSPACE_RULES.md](WORKSPACE_RULES.md)).

---

## 0. Foundation

### T-01 — Scaffold React client
- **Feature / story:** Foundation (all stories)
- **Description:** Vite + React app in `/client` with React Router, a mobile-first base layout (header nav + single-column main), and placeholder pages for every screen.
- **Acceptance criteria:**
  - `npm run dev` in `/client` serves the app at `localhost:5173`.
  - `npm run build` completes with no errors.
  - Layout renders without horizontal scroll at 360px width.
  - Every route in SITE_MAP.md resolves to a page (no blank 404s).

### T-02 — Scaffold Express API
- **Feature / story:** Foundation (all stories)
- **Description:** Express app in `/api` with `helmet`, CORS limited to the client origin, central JSON error handler, `GET /api/health`, and one router file per resource.
- **Acceptance criteria:**
  - `npm run dev` in `/api` serves on port 3000; `GET /api/health` returns `200 {"status":"ok"}`.
  - Unknown routes return JSON `404`; thrown errors return JSON `500` (no stack traces in responses).
  - `api/.env.example` lists every required variable.
  - All route files exist and return `501 Not implemented` or seed data.

### T-03 — Supabase schema + seed data
- **Feature / story:** Foundation; US-01–US-10
- **Description:** Initial migration creating `users`, `stylist_profiles`, `quiz_results`, `appointments`, `reviews`, `qna` with enums, indexes, and RLS; seed script with sample Chico stylists and the top-20 Q&A.
- **Acceptance criteria:**
  - Migration applies cleanly to an empty database via `supabase db reset`.
  - Seed includes ≥ 5 sample stylists with complete profile fields and all 20 Q&A items.
  - RLS is enabled on every table; no table stores payment information.
  - **Status:** SQL written; Q&A seed inserts pending (Q&A currently seeds via `api/src/data/qna.js`).

### T-04 — OpenAPI spec
- **Feature / story:** Foundation
- **Description:** Document all v1 endpoints, params, and response schemas in `docs/openapi.yaml`.
- **Acceptance criteria:**
  - Spec passes an OpenAPI linter.
  - Every endpoint in PRD §2.4 has request params and example responses.

### T-05 — CI pipeline
- **Feature / story:** Foundation
- **Description:** GitHub Actions workflow running install + lint + build for `client` and `api` on every PR.
- **Acceptance criteria:**
  - Workflow runs on PRs to `main` and `develop`.
  - A failing step blocks merge via branch protection.

---

## 1. Accounts (US-07, US-08, US-09)

### T-10 — Supabase Auth integration
- **Feature / story:** Accounts; US-07, US-09
- **Description:** Implement `POST /api/auth/register|login|logout` through Supabase Auth with a `role` claim (CUSTOMER/STYLIST); wire client auth state and protect customer/stylist-only routes.
- **Acceptance criteria:**
  - A new user can register, log in, and log out end-to-end.
  - `role` selects which account type is created and which nav items/routes appear.
  - Log-out is reachable in ≤ 1 tap from every screen (shared-device requirement).

### T-11 — Manage my information
- **Feature / story:** Accounts › manage my information; US-08
- **Description:** Implement `GET/PATCH/DELETE /api/users/me` and the `/account` screen so customers can view, edit, and delete their personal data.
- **Acceptance criteria:**
  - Customer sees all personal data HairSafe stores about them on `/account`.
  - Edits to name/phone persist; delete removes the account and cascades quiz results, appointments, and reviews.
  - Deleting the account requires explicit confirmation.

### T-12 — Stylist profile editor
- **Feature / story:** Stylist Profile; US-09
- **Description:** `/stylist/dashboard` form for display name, bio, services + prices, specialties, location, weekly availability, and external booking URL → `POST/PATCH /api/stylists`.
- **Acceptance criteria:**
  - A logged-in stylist can create and edit all profile fields listed in the spec.
  - Saved profile appears in the `/stylists` directory with the new data.
  - Booking URL is validated as a URL and saved to `booking_url`.

## 2. Hair Quiz (US-01)

### T-20 — Quiz flow
- **Feature / story:** Hair Quiz; US-01
- **Description:** `/quiz` screen with questions on hair type and hair issues; `POST /api/quiz` persists `quiz_results` and returns recommendations; redirect to ranked `/stylists`.
- **Acceptance criteria:**
  - Quiz can be completed on a phone in under ~2 minutes (short by spec).
  - Submitting stores a `quiz_results` row and navigates to `/stylists`.
  - Results screen shows both stylist and education recommendations.

### T-21 — Matching + ranking logic
- **Feature / story:** Find Stylists › recommended stylists; US-01, US-02
- **Description:** Score `stylist_profiles.specialties`/`services` against quiz tags; blend with `average_rating` to order the directory.
- **Acceptance criteria:**
  - Stylists matching the quiz's hair type/issues rank above non-matches.
  - Among equal matches, higher `average_rating` sorts first.
  - No quiz on file → directory falls back to rating order.

## 3. Find Stylists (US-02, US-03)

### T-30 — Directory screen
- **Feature / story:** Find Stylists; US-02
- **Description:** `/stylists` cards showing name, photo, rating, price tier, location, specialties, and services; `/stylists/:id` detail page.
- **Acceptance criteria:**
  - Every card shows rating, price tier, location, specialties, and at least one service.
  - Tapping a card opens the stylist's profile page.
  - Works end-to-end against `stylist_profiles` (not just seed data).

### T-31 — Filters
- **Feature / story:** Find Stylists › filters; US-03
- **Description:** `?priceTier=&location=&available=` query params on `GET /api/stylists` + FilterBar UI writing filters to the URL.
- **Acceptance criteria:**
  - Each filter narrows the list correctly; combined filters intersect.
  - Filter state survives Back navigation (lives in the URL).
  - Empty results show a friendly "no stylists match" state.

## 4. Learn (US-04)

### T-40 — Q&A + personalized tips
- **Feature / story:** Learn; US-04
- **Description:** `/learn` renders the top-20 Q&A; when a quiz result exists, matching `qna.tags` surface first as quiz-based tips.
- **Acceptance criteria:**
  - All 20 published Q&A items render.
  - Logged-in users with a quiz result see their tags' questions highlighted/first.
  - No quiz → canonical `sort_order` order.

## 5. Appointments (US-05, US-06, US-07)

### T-50 — External booking redirect
- **Feature / story:** Appointments › go to stylist's booking page; US-05
- **Description:** "Book" button on stylist profile opens `booking_url` in a new tab.
- **Acceptance criteria:**
  - Link opens in a new tab to the stylist's own site — never an in-app checkout.
  - No payment data is requested or stored anywhere in the flow.

### T-51 — Appointment tracking
- **Feature / story:** Appointments › view my appointments; US-06, US-07
- **Description:** `/appointments` lists the customer's appointments (upcoming/past); create/cancel via `POST/PATCH/DELETE /api/appointments`.
- **Acceptance criteria:**
  - Customer can record an appointment (stylist, service, date/time) and see it listed.
  - Status transitions SCHEDULED → COMPLETED/CANCELLED work.
  - Only the owning customer sees their appointments (RLS).

### T-52 — Google Calendar + 15-minute reminder
- **Feature / story:** Appointments › reminder + Google Calendar; US-06
- **Description:** `POST /api/appointments/:id/calendar` creates a Google Calendar event; a scheduled job marks/sends a reminder 15 minutes before `starts_at`.
- **Acceptance criteria:**
  - Connected customers get a calendar event with correct time and stylist info.
  - A reminder fires 15 minutes before the appointment (channel per client answer — spec question 2).
  - `calendar_event_id` and `reminder_sent` persist on the appointment row.

## 6. Reviews (US-10)

### T-60 — Review submission
- **Feature / story:** Reviews; US-10
- **Description:** `/reviews/new` form — star rating (1–5), text, optional photo upload — tied to a COMPLETED appointment → `POST /api/reviews`.
- **Acceptance criteria:**
  - Rating 1–5 required; text and photos optional.
  - Only completed appointments are reviewable; one review per appointment.
  - Photos upload successfully and appear on the review.

### T-61 — Display reviews + rating rollups
- **Feature / story:** Reviews, Find Stylists; US-10, US-02
- **Description:** Render reviews on `/stylists/:id`; maintain `average_rating`/`review_count` on `stylist_profiles`.
- **Acceptance criteria:**
  - Reviews (stars, text, photos) appear on the stylist's profile.
  - Rollup fields update within the same request that creates/deletes a review.
  - Directory cards show the updated average rating.
