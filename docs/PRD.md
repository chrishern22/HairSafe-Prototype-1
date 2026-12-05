> **⚠ LEVEL 2 UPDATE (Prototype 2):** This PRD reflects Level 1. The Level 2 Specification supersedes it — US-01–US-13 renumbered (e.g., US-07 is now guest booking), products are now in scope, license numbers + portfolio photos are required on stylist profiles, a 75-mile distance rule applies, a rating monitor (warn → lock) exists, personal data is reduced to email + display name + optional ZIP, and the schema grew to 15 entities + 7 junction tables (see `db/01_schema.sql`). Key renames: Learn = US-06, Appointments = US-08/US-09, Reviews = US-12.

# HairSafe — Product Requirements Document

**Version:** 1.0 (Prototype 1 scaffold)
**Source:** `HairSafe__Level_1_Specification.pdf` (Level 1 Specification) and `Complete_User_Story_List__HairSafe.pdf`
**Analyst:** Penny Hall · **Client:** Jahmal Hutson · **Builder:** Christian Hernandez

---

## 1. Project title and description

**HairSafe** is a luxury-feeling, mobile-first responsive web application that helps people in the Chico area find and book the right local hairstylist for their hair. Stylists create profiles; customers take a short quiz about their hair type and issues, browse a ranked directory of stylists, and book through the stylist's own website or social media. A Q&A section teaches basic hair care.

### 1.1 Goals (client priority order)

1. **Booking** — a customer books with the right stylist and has a good experience.
2. **Education** — a Q&A of the top 20 hair-care questions, plus tips based on quiz results.
3. **Reminders** — neither the stylist nor the customer misses an appointment.

### 1.2 Key decisions

- Payments happen on the stylist's own platform. **HairSafe never stores payment information.**
- Two separate logins: customer and hairstylist.
- After the quiz, customers see **one** stylist list with filters; quiz results and star ratings decide ranking.
- Reviews support a star rating, text, and optional photos.
- Design is fixed luxury **black-and-gold** — no light/dark toggle.
- The site launches with sample stylist profiles, then adds real Chico-area stylists.
- Privacy is a core principle: collect only what is needed; users can view, update, and delete their data.

### 1.3 Users

| Group | Needs |
| --- | --- |
| **Customers** (primary) | Adults in the Chico area — many college students or busy professionals. A stylist who fits their hair; easy comparison of price, location, availability; simple booking; a reminder. |
| **Hairstylists** | Local independent stylists who already book/pay through their own site, Instagram, or Cash App. Fast profile setup; no payment handling; earn reviews. |
| **Administrator** (assumed, to confirm) | Jahmal or a designee; loads sample stylists and Q&A content. |

### 1.4 Usage context

- Responsive website designed for **phones first**; stylists may edit profiles on desktop.
- Environments: customers at home, on campus, on the go; stylists in the salon between clients.
- Assumes reliable internet. Some devices are shared → log-out must be easy.
- Stylists' booking sites are outside HairSafe's control. Calendar features need a Google account.

### 1.5 User stories (v1 scope)

| ID | User story | Feature |
| --- | --- | --- |
| US-01 | As a customer who isn't sure what my hair needs, I want to take a short quiz about my hair type and issues so that I get stylist and education recommendations that fit my needs. | Hair Quiz |
| US-02 | As a customer, I want to see stylists recommended from my quiz results and ranked by ratings, with their services and specialties shown, so that I can quickly find one who specializes in my kind of hair. | Find Stylists › recommended stylists |
| US-03 | As a customer with a budget and a schedule, I want to filter stylists by price, location, and availability so that I only see stylists who work for me. | Find Stylists › filters |
| US-04 | As a customer who wants to understand my hair, I want to read a Q&A of common hair-care questions and see education based on my quiz results so that I know how to care for my hair. | Learn |
| US-05 | As a customer ready to book, I want to be sent to my chosen stylist's own booking page so that I can book and pay them directly without giving HairSafe my payment information. | Appointments › external booking |
| US-06 | As a customer with an appointment, I want to add it to my Google Calendar and get a reminder 15 minutes before it so that I don't miss it. | Appointments › reminder + Google Calendar |
| US-07 | As a customer, I want to create an account so that I can track my appointments and hair-care progress over time. | Accounts; view my appointments |
| US-08 | As a privacy-conscious customer, I want to view, update, and delete my personal information so that I stay in control of my data. | Accounts › manage my information |
| US-09 | As a hairstylist, I want to log in with a stylist account and create a profile with my services, specialties, prices, location, availability, and booking link so that customers who need my skills can find me. | Stylist Profile |
| US-10 | As a customer who has had an appointment, I want to leave a star rating and review, with optional photos, so that other customers can choose with confidence and stylists get feedback. | Reviews |

### 1.6 Out of scope for v1

- Payment processing or storing financial data of any kind
- Selling or recommending products; routine/product tracking; hair/scalp diagnosis
- In-app messaging between customers and stylists
- Social media sharing/integrations
- Push notifications; light/dark theme toggle (fixed black-and-gold theme)

### 1.7 Open questions for the client (from spec)

1. Routine and product tracking in v1 or later? (currently deferred)
2. Reminders by email, text, or in-app?
3. Since booking happens on the stylist's site, should customers record their own appointments in HairSafe?
4. Who can leave reviews, and should they be approved first?

---

## 2. Technical architecture

### 2.1 Stack

- **Client:** React + Vite, mobile-first responsive (PWA installability planned)
- **API:** Node.js + Express
- **Database:** Supabase (PostgreSQL); auth via Supabase Auth
- **External:** Google Calendar API (US-06); stylists' own booking sites (US-05)

### 2.2 Repository layout

```
/client/             React app (Vite dev server, /api proxied to :3000)
  src/pages/         one file per screen (stubs for Prototype 1)
  src/components/    reusable UI pieces (stubs)
/api/                Express API
  src/routes/        one router per resource (stubs return 501 or seed data)
  src/data/          sample stylist + Q&A seed data used by stubs
  uploads/           review photo uploads (US-10; gitignored)
/supabase/
  migrations/        ordered SQL migrations (initial schema applied)
  seeds/             sample Chico stylists + top-20 Q&A
/docs/               PRD, TASKS, SITE_MAP, WORKSPACE_RULES
```

### 2.3 Data model

See `supabase/migrations/20261117000000_initial_schema.sql`. All tables use `snake_case`, UUID primary keys, and have RLS enabled.

| Table | Purpose | Key columns | Story |
| --- | --- | --- | --- |
| `users` | Account + role | `email`, `name`, `phone`, `role` (CUSTOMER/STYLIST/ADMIN) | US-07, US-08, US-09 |
| `stylist_profiles` | Public directory profile | `display_name`, `location`, `specialties[]`, `services` jsonb, `price_tier`, `availability` jsonb, `booking_url`, `average_rating`, `review_count` | US-02, US-03, US-05, US-09 |
| `quiz_results` | Quiz answers + recommendations | `hair_type`, `hair_issues[]`, `recommendations` jsonb | US-01 |
| `appointments` | Tracked appointments | `customer_id`, `stylist_id`, `service_name`, `starts_at`, `status`, `calendar_event_id`, `reminder_sent` — **no payment columns** | US-06, US-07 |
| `reviews` | Ratings + reviews | `appointment_id` (unique), `rating` 1–5, `body`, `photo_urls[]` | US-10 |
| `qna` | Q&A content | `question`, `answer`, `tags[]`, `sort_order`, `published` | US-04 |

### 2.4 API routes (all stubs for Prototype 1)

| Method | Path | Purpose | Story |
| --- | --- | --- | --- |
| GET | `/api/health` | Liveness check → `{status:"ok"}` | — |
| POST | `/api/auth/register` | Create customer or stylist account | US-07, US-09 |
| POST | `/api/auth/login` · `/logout` | Session auth | US-07, US-09 |
| GET/PATCH/DELETE | `/api/users/me` | View / update / delete personal data | US-08 |
| GET | `/api/stylists` | Directory: ranked + `?price=&location=&available=` filters — **returns seed data now** | US-02, US-03 |
| GET/POST/PATCH | `/api/stylists/:id` | Profile detail; create/update own profile | US-09 |
| POST | `/api/quiz` · GET `/api/quiz/:id` | Submit quiz → recommendations | US-01 |
| GET/POST | `/api/appointments` | List / record appointments | US-06, US-07 |
| POST | `/api/appointments/:id/calendar` | Google Calendar sync + 15-min reminder | US-06 |
| GET/POST | `/api/reviews` | List / create reviews (stars, text, photos) | US-10 |
| GET | `/api/qna` | Top-20 Q&A — **returns seed data now** | US-04 |

### 2.5 Booking + reminders flow

1. Customer picks a stylist → client opens the stylist's `booking_url` in a new tab (US-05). No payment data ever touches HairSafe.
2. Customer records the appointment in HairSafe (open question 1.7.3 pending confirmation).
3. `POST /api/appointments/:id/calendar` creates a Google Calendar event; a server-side hook sends a reminder 15 minutes before `starts_at` (US-06). Channel (email/text/in-app) pending client answer.

### 2.6 Privacy notes (US-08)

- Collect only what features require: name, email, optional phone; quiz answers; appointments.
- `GET/PATCH/DELETE /api/users/me` covers view/update/delete; account deletion cascades to quiz results, appointments, and reviews.
- Review photos upload to `api/uploads/` (dev); production target is Supabase Storage.
