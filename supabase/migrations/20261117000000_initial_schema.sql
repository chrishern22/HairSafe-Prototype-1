-- HairSafe — initial schema (Prototype 1)
-- Users, StylistProfiles, QuizResults, Appointments, Reviews, QnA
-- See docs/PRD.md §5 for the data dictionary.

create type user_role as enum ('CUSTOMER', 'STYLIST', 'ADMIN');
create type hair_type as enum ('straight', 'wavy', 'curly', 'coily', 'unsure');
create type appointment_status as enum ('SCHEDULED', 'COMPLETED', 'CANCELLED');

-- US-07 account creation, US-08 view/update/delete personal data,
-- US-09 stylist login. Mirrors Supabase auth.users; app profile data only —
-- NEVER store payment information (client decision).
create table public.users (
  id          uuid primary key references auth.users (id) on delete cascade,
  email       text not null unique,
  name        text not null,
  phone       text,
  role        user_role not null default 'CUSTOMER',
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- US-09 stylist profile: services, specialties, prices, location,
-- availability, and the external booking link used by US-05.
create table public.stylist_profiles (
  id             uuid primary key default gen_random_uuid(),
  user_id        uuid not null unique references public.users (id) on delete cascade,
  display_name   text not null,
  bio            text,
  photo_url      text,
  location       text not null,             -- Chico area; US-03 location filter
  specialties    text[] not null default '{}',
  services       jsonb not null default '[]',  -- [{name, price, durationMin}]
  price_tier     smallint not null default 1 check (price_tier between 1 and 3),
  availability   jsonb not null default '{}',  -- {mon: ["09:00-17:00"], ...}
  booking_url    text not null,             -- stylist's own booking page (US-05)
  average_rating numeric(2,1) not null default 0,
  review_count   integer not null default 0,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);

-- US-01 quiz answers + snapshot of generated recommendations.
create table public.quiz_results (
  id              uuid primary key default gen_random_uuid(),
  user_id         uuid references public.users (id) on delete set null,
  hair_type       hair_type not null,
  hair_issues     text[] not null default '{}',
  recommendations jsonb not null default '{}', -- {stylistIds, educationTags}
  created_at      timestamptz not null default now()
);

-- US-06 / US-07 tracked appointments. Booking + payment happen on the
-- stylist's own platform (US-05) — no payment columns exist by design.
create table public.appointments (
  id                uuid primary key default gen_random_uuid(),
  customer_id       uuid not null references public.users (id) on delete cascade,
  stylist_id        uuid not null references public.stylist_profiles (id) on delete cascade,
  service_name      text not null,
  starts_at         timestamptz not null,
  status            appointment_status not null default 'SCHEDULED',
  booking_url       text,                  -- external link used (US-05)
  calendar_event_id text,                  -- Google Calendar event id (US-06)
  reminder_sent     boolean not null default false, -- 15-min reminder (US-06)
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);

-- US-10 star rating + text + optional photos, one per completed appointment.
create table public.reviews (
  id             uuid primary key default gen_random_uuid(),
  appointment_id uuid not null unique references public.appointments (id) on delete cascade,
  customer_id    uuid not null references public.users (id) on delete cascade,
  stylist_id     uuid not null references public.stylist_profiles (id) on delete cascade,
  rating         smallint not null check (rating between 1 and 5),
  body           text,
  photo_urls     text[] not null default '{}',
  created_at     timestamptz not null default now()
);

-- US-04 Q&A content: top 20 hair-care questions; tags feed quiz-based tips.
create table public.qna (
  id         uuid primary key default gen_random_uuid(),
  question   text not null,
  answer     text not null,
  tags       text[] not null default '{}',
  sort_order integer not null default 0,
  published  boolean not null default true
);

create index stylist_profiles_location_idx on public.stylist_profiles (location);
create index stylist_profiles_price_tier_idx on public.stylist_profiles (price_tier);
create index stylist_profiles_rating_idx on public.stylist_profiles (average_rating desc);
create index appointments_customer_idx on public.appointments (customer_id, starts_at);
create index appointments_stylist_idx on public.appointments (stylist_id, starts_at);
create index reviews_stylist_idx on public.reviews (stylist_id);
create index qna_sort_idx on public.qna (sort_order) where published;

-- Row level security on every table; real policies are added per task.
alter table public.users enable row level security;
alter table public.stylist_profiles enable row level security;
alter table public.quiz_results enable row level security;
alter table public.appointments enable row level security;
alter table public.reviews enable row level security;
alter table public.qna enable row level security;

-- Public read access for directory + Q&A content (Prototype 1 baseline).
create policy "stylists are publicly readable"
  on public.stylist_profiles for select using (true);
create policy "qna is publicly readable"
  on public.qna for select using (true);
