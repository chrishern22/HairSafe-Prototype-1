-- ============================================================
-- HairSafe — Level 2 Schema (Prototype 2)
-- 15 entities + 7 junction tables per Level 2 Specification §3c.
-- Table names use the spec's exact entity names (lowercase singular;
-- "User" stays capitalized/quoted as in the spec).
-- Privacy rule: NO payment info, phone numbers, or home addresses.
-- ============================================================

create extension if not exists pgcrypto; -- for gen_random_uuid()

-- ---------- Reference / lookup entities ----------

create table hairtype (
  hair_type_id uuid primary key default gen_random_uuid(),
  name         varchar(60) not null unique,   -- 'Type 1 — Straight' … 'Type 4 — Coily'
  description  text
);

create table hairissue (
  hair_issue_id uuid primary key default gen_random_uuid(),
  name          varchar(60) not null unique,  -- breakage | thinning | dryness/frizz | heat damage
  description   text
);

create table specialization (
  specialization_id uuid primary key default gen_random_uuid(),
  name              varchar(80) not null unique, -- also = recommended hairstyles
  description       text
);

create table carestep (
  care_step_id uuid primary key default gen_random_uuid(),
  name         varchar(40) not null unique check (name in ('cleaning','conditioning','styling','heat protection')),
  sort_order   integer not null default 0
);

-- ---------- Core entities ----------

create table "User" (
  user_id       uuid primary key default gen_random_uuid(),
  display_name  varchar(80) not null,
  email         varchar(160) not null unique,
  role          varchar(20) not null check (role in ('customer','stylist','admin')),
  zip_code      varchar(10),                  -- optional; only personal geo data kept
  phone_number  varchar(20),                  -- optional (Level 3 US-10)
  created_at    timestamptz not null default now()
);

create table stylistprofile (
  stylist_profile_id uuid primary key default gen_random_uuid(),
  user_id            uuid not null unique references "User"(user_id) on delete cascade,
  display_name       varchar(120) not null,
  bio                text,
  license_number     varchar(40) not null,    -- required; verified by license number
  city               varchar(60) not null,
  zip_code           varchar(10) not null,
  latitude           numeric(9,6),
  longitude          numeric(9,6),
  booking_url        text not null,           -- own site, Instagram, or Linktree
  photo_url          text,                    -- profile picture (Level 3)
  other_specialization varchar(120),          -- fill-in "Other" spec (Level 3 US-11)
  status             varchar(20) not null default 'active' check (status in ('active','warned','locked')),
  created_at         timestamptz not null default now(),
  warning_issued_at  timestamptz
);

create table service (
  service_id         uuid primary key default gen_random_uuid(),
  stylist_profile_id uuid not null references stylistprofile(stylist_profile_id) on delete cascade,
  name               varchar(120) not null,
  description        text,
  price              numeric(8,2) not null check (price >= 0)
);

create table availability (
  availability_id    uuid primary key default gen_random_uuid(),
  stylist_profile_id uuid not null references stylistprofile(stylist_profile_id) on delete cascade,
  day_of_week        integer not null check (day_of_week between 0 and 6), -- 0 = Sunday
  start_time         time not null,
  end_time           time not null,
  check (end_time > start_time)
);

create table portfoliophoto (
  portfolio_photo_id uuid primary key default gen_random_uuid(),
  stylist_profile_id uuid not null references stylistprofile(stylist_profile_id) on delete cascade,
  specialization_id  uuid not null references specialization(specialization_id) on delete cascade,
  image_url          text not null,
  uploaded_at        timestamptz not null default now()
);

create table quizresult (
  quiz_result_id         uuid primary key default gen_random_uuid(),
  user_id                uuid not null references "User"(user_id) on delete cascade,
  hair_type_id           uuid references hairtype(hair_type_id),
  heat_styling_frequency varchar(20) not null check (heat_styling_frequency in ('never','sometimes','often')),
  breakage_level         varchar(20) check (breakage_level in ('none','some','a lot')),      -- Level 3 US-01
  conditioner_use        varchar(20) check (conditioner_use in ('never','sometimes','often')), -- Level 3 US-01
  answers                jsonb not null default '{}',  -- all 15 answers
  taken_at               timestamptz not null default now()
);

create table product (
  product_id             uuid primary key default gen_random_uuid(),
  care_step_id           uuid not null references carestep(care_step_id) on delete cascade,
  name                   varchar(140) not null,
  brand                  varchar(80) not null,
  price_tier             varchar(20) not null check (price_tier in ('high_end','mid_range','budget')),
  recommendation_reason  text not null,
  product_url            text,
  requires_heat_styling  boolean not null default false
);

create table appointment (
  appointment_id           uuid primary key default gen_random_uuid(),
  user_id                  uuid not null references "User"(user_id) on delete cascade,
  stylist_profile_id       uuid not null references stylistprofile(stylist_profile_id) on delete cascade,
  service_id               uuid not null references service(service_id) on delete set null,
  scheduled_at             timestamptz not null,
  status                   varchar(20) not null default 'upcoming' check (status in ('upcoming','completed','cancelled')),
  reminder_minutes_before  integer not null default 15,
  added_to_google_calendar boolean not null default false,
  reminder_sent_at         timestamptz
);

create table review (
  review_id          uuid primary key default gen_random_uuid(),
  user_id            uuid references "User"(user_id) on delete set null, -- NULL = "Anonymous User"
  stylist_profile_id uuid not null references stylistprofile(stylist_profile_id) on delete cascade,
  appointment_id     uuid unique references appointment(appointment_id) on delete set null,
  star_rating        integer not null check (star_rating between 1 and 5),
  comment            text,
  created_at         timestamptz not null default now()
);

create table reviewphoto (
  review_photo_id uuid primary key default gen_random_uuid(),
  review_id       uuid not null references review(review_id) on delete cascade,
  image_url       text not null,
  uploaded_at     timestamptz not null default now()
);

create table educationarticle (
  article_id    uuid primary key default gen_random_uuid(),
  question      text not null,
  answer        text not null,
  source_name   varchar(80),
  source_url    text,
  is_top_20     boolean not null default false,
  hair_type_id  uuid references hairtype(hair_type_id),
  hair_issue_id uuid references hairissue(hair_issue_id)
);

-- ---------- Junction tables (M:N, spec §3c exact names) ----------

create table savedstylist (
  user_id            uuid not null references "User"(user_id) on delete cascade,
  stylist_profile_id uuid not null references stylistprofile(stylist_profile_id) on delete cascade,
  saved_at           timestamptz not null default now(),
  primary key (user_id, stylist_profile_id)
);

create table stylistspecialization (
  stylist_profile_id uuid not null references stylistprofile(stylist_profile_id) on delete cascade,
  specialization_id  uuid not null references specialization(specialization_id) on delete cascade,
  primary key (stylist_profile_id, specialization_id)
);

create table stylisthairtype (
  stylist_profile_id uuid not null references stylistprofile(stylist_profile_id) on delete cascade,
  hair_type_id       uuid not null references hairtype(hair_type_id) on delete cascade,
  primary key (stylist_profile_id, hair_type_id)
);

create table quizresultissue (
  quiz_result_id uuid not null references quizresult(quiz_result_id) on delete cascade,
  hair_issue_id  uuid not null references hairissue(hair_issue_id) on delete cascade,
  primary key (quiz_result_id, hair_issue_id)
);

create table quizresultspecialization (
  quiz_result_id    uuid not null references quizresult(quiz_result_id) on delete cascade,
  specialization_id uuid not null references specialization(specialization_id) on delete cascade,
  primary key (quiz_result_id, specialization_id)
);

create table producthairtype (
  product_id   uuid not null references product(product_id) on delete cascade,
  hair_type_id uuid not null references hairtype(hair_type_id) on delete cascade,
  primary key (product_id, hair_type_id)
);

create table producthairissue (
  product_id    uuid not null references product(product_id) on delete cascade,
  hair_issue_id uuid not null references hairissue(hair_issue_id) on delete cascade,
  primary key (product_id, hair_issue_id)
);

-- ---------- Email one-time-code sign-in (Level 3 US-15) ----------
-- Helper table, not an ERD entity: one active 6-digit code per email,
-- 10-minute expiry, single use.
create table signincode (
  signin_code_id uuid primary key default gen_random_uuid(),
  email          varchar(160) not null,
  requested_role varchar(20) not null check (requested_role in ('customer','stylist')),
  code_hash      text not null,               -- sha256 of the 6-digit code
  expires_at     timestamptz not null,
  used_at        timestamptz,
  created_at     timestamptz not null default now()
);
create index signincode_email_idx on signincode (email, created_at desc);

-- ---------- Service-role access (API uses the service-role key) ----------
grant usage on schema public to service_role;
grant select, insert, update, delete on all tables in schema public to service_role;
alter default privileges in schema public
  grant select, insert, update, delete on tables to service_role;

-- ---------- Indexes for common lookups ----------
create index stylistprofile_city_idx    on stylistprofile (city);
create index stylistprofile_status_idx  on stylistprofile (status) where status = 'active';
create index service_stylist_idx        on service (stylist_profile_id);
create index availability_stylist_idx   on availability (stylist_profile_id, day_of_week);
create index portfolio_stylist_idx      on portfoliophoto (stylist_profile_id, specialization_id);
create index quizresult_user_idx        on quizresult (user_id, taken_at desc);
create index product_care_step_idx      on product (care_step_id, price_tier);
create index appointment_user_idx       on appointment (user_id, scheduled_at);
create index appointment_stylist_idx    on appointment (stylist_profile_id, scheduled_at);
create index review_stylist_idx         on review (stylist_profile_id);
create index education_top20_idx        on educationarticle (is_top_20) where is_top_20;
