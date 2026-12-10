-- ============================================================
-- HairSafe — Level 3 migration (Prototype 3 / final)
-- Run AFTER 01_schema.sql + 02_seed.sql on the live database.
-- Changes per Level 3 Specification §3 "Structure (Updates to the
-- Data Model)":
--   User          - password_hash removed (email + one-time code sign-in)
--                 + phone_number (optional, US-10)
--   QuizResult    + breakage_level, conditioner_use (detailed quiz, US-01)
--   StylistProfile+ other_specialization (fill-in "Other", US-11)
--                 + photo_url (profile picture; spec §3 assumes it exists —
--                   home rotation + profile page read it)
--   signincode    helper table for the email one-time-code flow (US-15).
--                 Not an ERD entity — auth infrastructure only.
-- ============================================================

alter table "User" drop column if exists password_hash;
alter table "User" add column if not exists phone_number varchar(20);

alter table quizresult
  add column if not exists breakage_level varchar(20)
    check (breakage_level in ('none','some','a lot')),
  add column if not exists conditioner_use varchar(20)
    check (conditioner_use in ('never','sometimes','often'));

alter table stylistprofile
  add column if not exists other_specialization varchar(120),
  add column if not exists photo_url text;

-- ---------- Email one-time-code sign-in (US-15) ----------
-- One active code per email; 10-minute expiry, single use.
create table if not exists signincode (
  signin_code_id uuid primary key default gen_random_uuid(),
  email          varchar(160) not null,
  requested_role varchar(20) not null check (requested_role in ('customer','stylist')),
  code_hash      text not null,               -- sha256 of the 6-digit code
  expires_at     timestamptz not null,
  used_at        timestamptz,
  created_at     timestamptz not null default now()
);
create index if not exists signincode_email_idx on signincode (email, created_at desc);

grant select, insert, update, delete on signincode to service_role;

-- ---------- Profile pictures for seeded stylists ----------
-- Avatars are static JPGs shipped in client/public/avatars/ (real headshots
-- gold). Real stylists replace these via portfolio uploads later.
update stylistprofile set photo_url = '/avatars/maya.jpg'
  where stylist_profile_id = '22222222-2222-2222-2222-222222222201';
update stylistprofile set photo_url = '/avatars/elena.jpg'
  where stylist_profile_id = '22222222-2222-2222-2222-222222222202';
update stylistprofile set photo_url = '/avatars/devon.jpg'
  where stylist_profile_id = '22222222-2222-2222-2222-222222222203';
update stylistprofile set photo_url = '/avatars/talia.jpg'
  where stylist_profile_id = '22222222-2222-2222-2222-222222222204';
update stylistprofile set photo_url = '/avatars/camille.jpg'
  where stylist_profile_id = '22222222-2222-2222-2222-222222222205';

-- ---------- Portfolio photos: 5 per specialization (Level 3 §4c #5) ----------
-- The Level 2 seed pointed every image_url at https://unsplash.com, which
-- renders as broken images. Replace with real sample images shipped as
-- static JPGs in client/public/portfolio/ (they deploy with the frontend,
-- so the URL resolves in local dev and on Amplify).
delete from portfoliophoto;

insert into portfoliophoto (stylist_profile_id, specialization_id, image_url)
select sp.stylist_profile_id, sp.specialization_id,
       '/portfolio/' ||
       case sp.specialization_id::text
         when '55555555-5555-5555-5555-555555555501' then 'silk-press'
         when '55555555-5555-5555-5555-555555555502' then 'knotless-braids'
         when '55555555-5555-5555-5555-555555555503' then 'curly-cut'
         when '55555555-5555-5555-5555-555555555504' then 'balayage'
         else 'scalp-repair'
       end || '-' || n.n || '.jpg'
from (values
       ('22222222-2222-2222-2222-222222222201'::uuid, '55555555-5555-5555-5555-555555555501'::uuid),
       ('22222222-2222-2222-2222-222222222201'::uuid, '55555555-5555-5555-5555-555555555505'::uuid),
       ('22222222-2222-2222-2222-222222222202'::uuid, '55555555-5555-5555-5555-555555555503'::uuid),
       ('22222222-2222-2222-2222-222222222203'::uuid, '55555555-5555-5555-5555-555555555502'::uuid),
       ('22222222-2222-2222-2222-222222222204'::uuid, '55555555-5555-5555-5555-555555555504'::uuid)
     ) as sp(stylist_profile_id, specialization_id)
cross join generate_series(1, 5) as n(n)
-- curated real photos: silk-press 3, knotless-braids 4, curly-cut 5,
-- balayage 5, scalp-repair 3 (quality over quantity)
where n.n <= case sp.specialization_id::text
       when '55555555-5555-5555-5555-555555555501' then 3
       when '55555555-5555-5555-5555-555555555502' then 4
       when '55555555-5555-5555-5555-555555555505' then 3
       else 5
     end;
