-- ============================================================
-- HairSafe — Level 2 Schema (Prototype 2)
-- 15 entities + 7 junction tables per Level 2 Specification §3c.
-- Table names are snake_case plurals of the spec's entity names;
-- junction tables keep the spec's exact names in snake_case.
-- Privacy rule: NO payment info, phone numbers, or home addresses.
-- ============================================================

create extension if not exists pgcrypto; -- for gen_random_uuid()

-- ---------- Reference / lookup entities ----------

create table hair_types (
  hair_type_id uuid primary key default gen_random_uuid(),
  name         text not null unique,      -- e.g. 'Type 3 — Curly'
  description  text
);

create table hair_issues (
  hair_issue_id uuid primary key default gen_random_uuid(),
  name          text not null unique,     -- breakage, thinning, dryness/frizz, heat damage
  description   text
);

create table specializations (
  specialization_id uuid primary key default gen_random_uuid(),
  name              text not null unique, -- e.g. 'Silk Press' (also recommended hairstyles)
  description       text
);

create table care_steps (
  care_step_id uuid primary key default gen_random_uuid(),
  name         text not null unique check (name in ('cleaning','conditioning','styling','heat protection')),
  sort_order   integer not null default 0
);

-- ---------- Core entities ----------

create table users (
  user_id       uuid primary key default gen_random_uuid(),
  display_name  text not null,
  email         text not null unique,
  password_hash text not null,
  role          text not null check (role in ('customer','stylist','admin')),
  zip_code      text,                     -- optional; only personal geo data kept
  created_at    timestamptz not null default now()
);

create table stylist_profiles (
  stylist_profile_id uuid primary key default gen_random_uuid(),
  user_id            uuid not null unique references users(user_id) on delete cascade, -- 1:1, stylists only
  display_name       text not null,
  bio                text,
  license_number     text not null,         -- required; verified by license number
  city               text not null,
  zip_code           text not null,
  latitude           numeric(9,6),
  longitude          numeric(9,6),
  booking_url        text not null,          -- own site, Instagram, or Linktree
  status             text not null default 'active' check (status in ('active','warned','locked')),
  created_at         timestamptz not null default now(),
  warning_issued_at  timestamptz
);

create table services (
  service_id         uuid primary key default gen_random_uuid(),
  stylist_profile_id uuid not null references stylist_profiles(stylist_profile_id) on delete cascade,
  name               text not null,
  description        text,
  price              numeric(8,2) not null check (price >= 0)
);

create table availabilities (
  availability_id    uuid primary key default gen_random_uuid(),
  stylist_profile_id uuid not null references stylist_profiles(stylist_profile_id) on delete cascade,
  day_of_week        integer not null check (day_of_week between 0 and 6), -- 0 = Sunday
  start_time         time not null,
  end_time           time not null,
  check (end_time > start_time)
);

create table portfolio_photos (
  portfolio_photo_id uuid primary key default gen_random_uuid(),
  stylist_profile_id uuid not null references stylist_profiles(stylist_profile_id) on delete cascade,
  specialization_id  uuid not null references specializations(specialization_id) on delete cascade,
  image_url          text not null,
  uploaded_at        timestamptz not null default now()
);

create table quiz_results (
  quiz_result_id         uuid primary key default gen_random_uuid(),
  user_id                uuid not null references users(user_id) on delete cascade,
  hair_type_id           uuid references hair_types(hair_type_id),
  heat_styling_frequency text not null check (heat_styling_frequency in ('never','sometimes','often')),
  answers                jsonb not null default '{}',   -- all 15 answers
  taken_at               timestamptz not null default now()
);

create table products (
  product_id             uuid primary key default gen_random_uuid(),
  care_step_id           uuid not null references care_steps(care_step_id) on delete cascade,
  name                   text not null,
  brand                  text,
  price_tier             text not null check (price_tier in ('high_end','mid_range','budget')),
  recommendation_reason  text not null,
  product_url            text,
  requires_heat_styling  boolean not null default false
);

create table appointments (
  appointment_id           uuid primary key default gen_random_uuid(),
  user_id                  uuid not null references users(user_id) on delete cascade,
  stylist_profile_id       uuid not null references stylist_profiles(stylist_profile_id) on delete cascade,
  service_id               uuid references services(service_id) on delete set null,
  scheduled_at             timestamptz not null,
  status                   text not null default 'upcoming' check (status in ('upcoming','completed','cancelled')),
  reminder_minutes_before  integer not null default 15,
  added_to_google_calendar boolean not null default false,
  reminder_sent_at         timestamptz
);

create table reviews (
  review_id          uuid primary key default gen_random_uuid(),
  user_id            uuid references users(user_id) on delete set null, -- NULL = "Anonymous User" after account deletion
  stylist_profile_id uuid not null references stylist_profiles(stylist_profile_id) on delete cascade,
  appointment_id     uuid unique references appointments(appointment_id) on delete set null, -- optional link
  star_rating        integer not null check (star_rating between 1 and 5),
  comment            text,
  created_at         timestamptz not null default now()
);

create table review_photos (
  review_photo_id uuid primary key default gen_random_uuid(),
  review_id       uuid not null references reviews(review_id) on delete cascade,
  image_url       text not null,
  uploaded_at     timestamptz not null default now()
);

create table education_articles (
  article_id    uuid primary key default gen_random_uuid(),
  question      text not null,
  answer        text not null,
  source_name   text,
  source_url    text,
  is_top_20     boolean not null default false,
  hair_type_id  uuid references hair_types(hair_type_id),   -- optional: targets a hair type
  hair_issue_id uuid references hair_issues(hair_issue_id)  -- optional: targets a concern
);

-- ---------- Junction tables (M:N, spec §3c exact names) ----------

create table saved_stylist (            -- SavedStylist: user saves a stylist
  user_id            uuid not null references users(user_id) on delete cascade,
  stylist_profile_id uuid not null references stylist_profiles(stylist_profile_id) on delete cascade,
  saved_at           timestamptz not null default now(),
  primary key (user_id, stylist_profile_id)
);

create table stylist_specialization (   -- StylistSpecialization
  stylist_profile_id uuid not null references stylist_profiles(stylist_profile_id) on delete cascade,
  specialization_id  uuid not null references specializations(specialization_id) on delete cascade,
  primary key (stylist_profile_id, specialization_id)
);

create table stylist_hair_type (        -- StylistHairType
  stylist_profile_id uuid not null references stylist_profiles(stylist_profile_id) on delete cascade,
  hair_type_id       uuid not null references hair_types(hair_type_id) on delete cascade,
  primary key (stylist_profile_id, hair_type_id)
);

create table quiz_result_issue (        -- QuizResultIssue: concerns identified
  quiz_result_id uuid not null references quiz_results(quiz_result_id) on delete cascade,
  hair_issue_id  uuid not null references hair_issues(hair_issue_id) on delete cascade,
  primary key (quiz_result_id, hair_issue_id)
);

create table quiz_result_specialization ( -- QuizResultSpecialization: preferred styles
  quiz_result_id    uuid not null references quiz_results(quiz_result_id) on delete cascade,
  specialization_id uuid not null references specializations(specialization_id) on delete cascade,
  primary key (quiz_result_id, specialization_id)
);

create table product_hair_type (        -- ProductHairType
  product_id   uuid not null references products(product_id) on delete cascade,
  hair_type_id uuid not null references hair_types(hair_type_id) on delete cascade,
  primary key (product_id, hair_type_id)
);

create table product_hair_issue (       -- ProductHairIssue
  product_id    uuid not null references products(product_id) on delete cascade,
  hair_issue_id uuid not null references hair_issues(hair_issue_id) on delete cascade,
  primary key (product_id, hair_issue_id)
);

-- ---------- Indexes for common lookups ----------
create index stylist_profiles_city_idx   on stylist_profiles (city);
create index stylist_profiles_status_idx on stylist_profiles (status) where status = 'active';
create index services_stylist_idx        on services (stylist_profile_id);
create index availability_stylist_idx    on availabilities (stylist_profile_id, day_of_week);
create index portfolio_stylist_idx       on portfolio_photos (stylist_profile_id, specialization_id);
create index quiz_results_user_idx       on quiz_results (user_id, taken_at desc);
create index products_care_step_idx      on products (care_step_id, price_tier);
create index appointments_user_idx       on appointments (user_id, scheduled_at);
create index appointments_stylist_idx    on appointments (stylist_profile_id, scheduled_at);
create index reviews_stylist_idx         on reviews (stylist_profile_id);
create index education_top20_idx         on education_articles (is_top_20) where is_top_20;
