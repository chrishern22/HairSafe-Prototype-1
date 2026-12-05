-- ============================================================
-- HairSafe — Seed data (Prototype 2)
-- Run AFTER db/01_schema.sql on a clean project.
-- UUID prefixes are per-table so references are easy to trace.
-- ============================================================

-- ---------- Reference data ----------

insert into hair_types (hair_type_id, name, description) values
  ('11111111-0000-0000-0000-000000000001','Type 1 — Straight','Lies flat, no natural curl pattern.'),
  ('11111111-0000-0000-0000-000000000002','Type 2 — Wavy','Loose S-pattern waves.'),
  ('11111111-0000-0000-0000-000000000003','Type 3 — Curly','Defined ringlets or spirals.'),
  ('11111111-0000-0000-0000-000000000004','Type 4 — Coily','Tight coils or zig-zag pattern.');

insert into hair_issues (hair_issue_id, name, description) values
  ('22222222-0000-0000-0000-000000000001','breakage','Snapping, splitting, or short broken strands.'),
  ('22222222-0000-0000-0000-000000000002','thinning','Loss of density or visible shedding.'),
  ('22222222-0000-0000-0000-000000000003','dryness/frizz','Dry, frizzy, or hard-to-manage texture.'),
  ('22222222-0000-0000-0000-000000000004','heat damage','Damage from hot tools — limp, rough, or stringy hair.');

insert into specializations (specialization_id, name, description) values
  ('33333333-0000-0000-0000-000000000001','Silk Press','Smooth, straight finish on natural hair without chemicals.'),
  ('33333333-0000-0000-0000-000000000002','Curly Cut & Shaping','Dry cutting techniques that shape curls as they fall.'),
  ('33333333-0000-0000-0000-000000000003','Knotless Braids','Protective braided style with less tension on edges.'),
  ('33333333-0000-0000-0000-000000000004','Balayage & Vivid Color','Hand-painted highlights and fashion color.'),
  ('33333333-0000-0000-0000-000000000005','Fades & Tapers','Precision short cuts, fades, and line-ups.'),
  ('33333333-0000-0000-0000-000000000006','Loc Maintenance','Retwists, styling, and long-term loc care.');

insert into care_steps (care_step_id, name, sort_order) values
  ('44444444-0000-0000-0000-000000000001','cleaning',1),
  ('44444444-0000-0000-0000-000000000002','conditioning',2),
  ('44444444-0000-0000-0000-000000000003','styling',3),
  ('44444444-0000-0000-0000-000000000004','heat protection',4);

-- ---------- Users (5 stylists + 1 customer + 1 admin) ----------

insert into users (user_id, display_name, email, password_hash, role, zip_code) values
  ('55555555-0000-0000-0000-000000000001','Admin (Jahmal)','admin@hairsafe.local','SEED_ONLY','admin',null),
  ('55555555-0000-0000-0000-000000000002','Demo Customer','customer@hairsafe.local','SEED_ONLY','customer','95926'),
  ('55555555-0000-0000-0000-000000000011','Jasmine Ortiz','jasmine@stylists.hairsafe.local','SEED_ONLY','stylist','95928'),
  ('55555555-0000-0000-0000-000000000012','Andre Walker','dre@stylists.hairsafe.local','SEED_ONLY','stylist','95926'),
  ('55555555-0000-0000-0000-000000000013','Maria Soto','maria@stylists.hairsafe.local','SEED_ONLY','stylist','95928'),
  ('55555555-0000-0000-0000-000000000014','Kayla Nguyen','kayla@stylists.hairsafe.local','SEED_ONLY','stylist','95965'),
  ('55555555-0000-0000-0000-000000000015','Tiana Brooks','tiana@stylists.hairsafe.local','SEED_ONLY','stylist','95814');

-- ---------- Stylist profiles (4 within 75 mi of Chico, 1 Sacramento ~90 mi) ----------

insert into stylist_profiles
  (stylist_profile_id, user_id, display_name, bio, license_number, city, zip_code, latitude, longitude, booking_url, status)
values
  ('66666666-0000-0000-0000-000000000001','55555555-0000-0000-0000-000000000011',
   'Gilded Crown Studio — Jasmine Ortiz','Curl and coil specialist. Silk presses, twist-outs, and natural hair care.',
   'CA-COS-884920','Chico','95928',39.7285,-121.8375,'https://example.com/book/gilded-crown-studio','active'),
  ('66666666-0000-0000-0000-000000000002','55555555-0000-0000-0000-000000000012',
   'Campus Cuts by Dre','Fades, tapers, and loc maintenance a short walk from CSU Chico.',
   'CA-COS-771205','Chico','95926',39.7306,-121.8469,'https://example.com/book/campus-cuts-by-dre','active'),
  ('66666666-0000-0000-0000-000000000003','55555555-0000-0000-0000-000000000013',
   'The Gilt Comb — Maria Soto','Braids and protective styles: box braids, knotless, cornrows.',
   'CA-COS-902114','Chico','95926',39.7401,-121.8621,'https://example.com/book/the-gilt-comb','warned'),
  ('66666666-0000-0000-0000-000000000004','55555555-0000-0000-0000-000000000014',
   'Feather River Styles — Kayla Nguyen','Colorist focused on blonding, balayage, and vivid color.',
   'CA-COS-648320','Oroville','95965',39.5138,-121.5564,'https://example.com/book/feather-river-styles','active'),
  ('66666666-0000-0000-0000-000000000005','55555555-0000-0000-0000-000000000015',
   'Capital Curls — Tiana Brooks','Curly color and cutting studio in Midtown Sacramento.',
   'CA-COS-315577','Sacramento','95814',38.5816,-121.4944,'https://example.com/book/capital-curls','active'); -- ~90 mi: excluded by 75-mile rule

-- ---------- Services (3 per stylist) ----------

insert into services (stylist_profile_id, name, description, price) values
  ('66666666-0000-0000-0000-000000000001','Silk Press','Shampoo, blowout, and press on natural hair.',85.00),
  ('66666666-0000-0000-0000-000000000001','Twist-Out','Two-strand twist set and take-down.',65.00),
  ('66666666-0000-0000-0000-000000000001','Trim & Shape','Dry trim and curl shaping.',40.00),
  ('66666666-0000-0000-0000-000000000002','Fade','Skin or shadow fade with razor finish.',30.00),
  ('66666666-0000-0000-0000-000000000002','Loc Retwist','Wash, retwist, and style.',60.00),
  ('66666666-0000-0000-0000-000000000002','Line-Up','Edges and neckline cleanup.',15.00),
  ('66666666-0000-0000-0000-000000000003','Knotless Braids','Mid-back knotless box braids.',180.00),
  ('66666666-0000-0000-0000-000000000003','Cornrows','Straight-back or design cornrows.',70.00),
  ('66666666-0000-0000-0000-000000000003','Kids Braids','Ages 4–12, simple braided styles.',60.00),
  ('66666666-0000-0000-0000-000000000004','Full Balayage','Hand-painted highlights, gloss included.',160.00),
  ('66666666-0000-0000-0000-000000000004','Partial Highlight','Face-framing and crown foils.',110.00),
  ('66666666-0000-0000-0000-000000000004','Gloss / Toner','Refresh tone and shine.',45.00),
  ('66666666-0000-0000-0000-000000000005','Curly Cut & Shaping','Dry curly cut with shape-up.',95.00),
  ('66666666-0000-0000-0000-000000000005','Balayage on Curls','Curl-friendly painted dimension.',175.00),
  ('66666666-0000-0000-0000-000000000005','Deep Conditioning Add-On','Steam treatment with cut.',25.00);

-- ---------- Availability ----------

insert into availabilities (stylist_profile_id, day_of_week, start_time, end_time) values
  ('66666666-0000-0000-0000-000000000001',2,'09:00','17:00'),
  ('66666666-0000-0000-0000-000000000001',3,'09:00','17:00'),
  ('66666666-0000-0000-0000-000000000001',4,'09:00','17:00'),
  ('66666666-0000-0000-0000-000000000001',6,'10:00','15:00'),
  ('66666666-0000-0000-0000-000000000002',1,'12:00','19:00'),
  ('66666666-0000-0000-0000-000000000002',2,'12:00','19:00'),
  ('66666666-0000-0000-0000-000000000002',3,'12:00','19:00'),
  ('66666666-0000-0000-0000-000000000002',4,'12:00','19:00'),
  ('66666666-0000-0000-0000-000000000002',5,'12:00','19:00'),
  ('66666666-0000-0000-0000-000000000003',2,'08:00','16:00'),
  ('66666666-0000-0000-0000-000000000003',4,'08:00','16:00'),
  ('66666666-0000-0000-0000-000000000003',6,'08:00','16:00'),
  ('66666666-0000-0000-0000-000000000004',3,'10:00','18:00'),
  ('66666666-0000-0000-0000-000000000004',4,'10:00','18:00'),
  ('66666666-0000-0000-0000-000000000004',5,'10:00','18:00'),
  ('66666666-0000-0000-0000-000000000004',6,'09:00','14:00'),
  ('66666666-0000-0000-0000-000000000005',2,'09:00','17:00'),
  ('66666666-0000-0000-0000-000000000005',3,'09:00','17:00'),
  ('66666666-0000-0000-0000-000000000005',4,'09:00','17:00'),
  ('66666666-0000-0000-0000-000000000005',5,'09:00','17:00');

-- ---------- Junctions: stylist specializations + hair types ----------

insert into stylist_specialization (stylist_profile_id, specialization_id) values
  ('66666666-0000-0000-0000-000000000001','33333333-0000-0000-0000-000000000001'),
  ('66666666-0000-0000-0000-000000000001','33333333-0000-0000-0000-000000000002'),
  ('66666666-0000-0000-0000-000000000002','33333333-0000-0000-0000-000000000005'),
  ('66666666-0000-0000-0000-000000000002','33333333-0000-0000-0000-000000000006'),
  ('66666666-0000-0000-0000-000000000003','33333333-0000-0000-0000-000000000003'),
  ('66666666-0000-0000-0000-000000000004','33333333-0000-0000-0000-000000000004'),
  ('66666666-0000-0000-0000-000000000004','33333333-0000-0000-0000-000000000002'),
  ('66666666-0000-0000-0000-000000000005','33333333-0000-0000-0000-000000000002'),
  ('66666666-0000-0000-0000-000000000005','33333333-0000-0000-0000-000000000004');

insert into stylist_hair_type (stylist_profile_id, hair_type_id) values
  ('66666666-0000-0000-0000-000000000001','11111111-0000-0000-0000-000000000003'),
  ('66666666-0000-0000-0000-000000000001','11111111-0000-0000-0000-000000000004'),
  ('66666666-0000-0000-0000-000000000002','11111111-0000-0000-0000-000000000004'),
  ('66666666-0000-0000-0000-000000000003','11111111-0000-0000-0000-000000000004'),
  ('66666666-0000-0000-0000-000000000003','11111111-0000-0000-0000-000000000003'),
  ('66666666-0000-0000-0000-000000000004','11111111-0000-0000-0000-000000000001'),
  ('66666666-0000-0000-0000-000000000004','11111111-0000-0000-0000-000000000002'),
  ('66666666-0000-0000-0000-000000000004','11111111-0000-0000-0000-000000000003'),
  ('66666666-0000-0000-0000-000000000005','11111111-0000-0000-0000-000000000002'),
  ('66666666-0000-0000-0000-000000000005','11111111-0000-0000-0000-000000000003');

-- ---------- Portfolio photos: 5 per specialization, per stylist ----------
-- Spec rule 6 requires photos for each specialization (5 each).

insert into portfolio_photos (stylist_profile_id, specialization_id, image_url)
select ss.stylist_profile_id,
       ss.specialization_id,
       'https://placehold.co/400x300/141414/D4AF37?text=' ||
         replace((select name from specializations
                  where specialization_id = ss.specialization_id), ' ', '+') ||
         '+' || n
from stylist_specialization ss
cross join generate_series(1, 5) as n;

-- ---------- Products (3 tiers per care step = 12) ----------

insert into products (product_id, care_step_id, name, brand, price_tier, recommendation_reason, product_url, requires_heat_styling) values
  ('77777777-0000-0000-0000-000000000001','44444444-0000-0000-0000-000000000001','Curl & Shine Shampoo','SheaMoisture','budget','Gentle sulfate-free cleanse that keeps natural oils — ideal for textured hair on a student budget.','https://www.sheamoisture.com',false),
  ('77777777-0000-0000-0000-000000000002','44444444-0000-0000-0000-000000000001','Honey Hydration Shampoo','Design Essentials','mid_range','Aloe and honey add moisture while cleansing — good for dry or frizz-prone hair between salon visits.','https://designessentials.com',false),
  ('77777777-0000-0000-0000-000000000003','44444444-0000-0000-0000-000000000001','Curlsmith Wash & Scrub','Curlsmith','high_end','Detoxifying wash that removes buildup without stripping — best for curls weighed down by product.','https://curlsmith.com',false),
  ('77777777-0000-0000-0000-000000000004','44444444-0000-0000-0000-000000000002','Rosemary Mint Conditioner','Mielle','budget','Strengthening conditioner aimed at breakage and shedding at a low price point.','https://mielleorganics.com',false),
  ('77777777-0000-0000-0000-000000000005','44444444-0000-0000-0000-000000000002','Babassu Deep Conditioner','Mielle','mid_range','Protein-moisture balance deep conditioner — a weekly treatment for breakage-prone hair.','https://mielleorganics.com',false),
  ('77777777-0000-0000-0000-000000000006','44444444-0000-0000-0000-000000000002','No.5 Bond Maintenance Conditioner','Olaplex','high_end','Bond-repair formula for chemically or heat-damaged hair — the splurge pick for serious repair.','https://olaplex.com',false),
  ('77777777-0000-0000-0000-000000000007','44444444-0000-0000-0000-000000000003','Pineapple Leave-In','Mielle','budget','Lightweight leave-in that keeps coils and curls soft without heavy buildup.','https://mielleorganics.com',false),
  ('77777777-0000-0000-0000-000000000008','44444444-0000-0000-0000-000000000003','Curl Defining Cream','SheaMoisture','mid_range','Curl-enhancing cream with coconut and hibiscus — defines without crunch on wash-and-gos.','https://www.sheamoisture.com',false),
  ('77777777-0000-0000-0000-000000000009','44444444-0000-0000-0000-000000000003','Curl Defining Styling Soufflé','Curlsmith','high_end','High-definition gel-cream for springy curls — premium pick for frizz control.','https://curlsmith.com',false),
  ('77777777-0000-0000-0000-000000000010','44444444-0000-0000-0000-000000000004','Heat Shield Spray','TRESemmé','budget','Affordable heat protection up to 450°F for occasional hot-tool users.','https://www.tresemme.com',true),
  ('77777777-0000-0000-0000-000000000011','44444444-0000-0000-0000-000000000004','Blowout Primer','Design Essentials','mid_range','Protects through blowouts and silk presses while adding slip for detangling.','https://designessentials.com',true),
  ('77777777-0000-0000-0000-000000000012','44444444-0000-0000-0000-000000000004','No.9 Bond Protector Serum','Olaplex','high_end','Bond-building heat shield for frequent stylers — protects to 450°F and fights frizz for days.','https://olaplex.com',true);

insert into product_hair_type (product_id, hair_type_id)
select p.product_id, h.hair_type_id
from products p, hair_types h
where (p.name like '%Curl%' and h.name like 'Type 3%')
   or (p.name like '%Curl%' and h.name like 'Type 4%')
   or (p.name like '%Rosemary%' and h.name like 'Type 4%')
   or (p.name like '%Pineapple%' and h.name like 'Type 4%')
   or (p.name like '%Babassu%' and h.name like 'Type 3%')
   or (p.name like '%Honey%' and h.name like 'Type 2%')
   or (p.name like '%Honey%' and h.name like 'Type 3%')
   or (p.name like '%No.5%' and h.name like 'Type 2%')
   or (p.name like '%No.9%' and h.name like 'Type 1%')
   or (p.name like '%No.9%' and h.name like 'Type 2%')
   or (p.name like '%Heat Shield%' and h.name like 'Type 1%')
   or (p.name like '%Heat Shield%' and h.name like 'Type 2%')
   or (p.name like '%Blowout%' and h.name like 'Type 4%');

insert into product_hair_issue (product_id, hair_issue_id)
select p.product_id, i.hair_issue_id
from products p, hair_issues i
where (p.name like '%Rosemary%' and i.name = 'breakage')
   or (p.name like '%Rosemary%' and i.name = 'thinning')
   or (p.name like '%Babassu%' and i.name = 'breakage')
   or (p.name like '%No.5%' and i.name = 'heat damage')
   or (p.name like '%No.9%' and i.name = 'heat damage')
   or (p.name like '%Soufflé%' and i.name = 'dryness/frizz')
   or (p.name like '%Honey%' and i.name = 'dryness/frizz')
   or (p.name like '%Pineapple%' and i.name = 'dryness/frizz')
   or (p.name like '%Heat Shield%' and i.name = 'heat damage')
   or (p.name like '%Blowout%' and i.name = 'heat damage');

-- ---------- Quiz result for the demo customer ----------

insert into quiz_results (quiz_result_id, user_id, hair_type_id, heat_styling_frequency, answers) values
  ('88888888-0000-0000-0000-000000000001','55555555-0000-0000-0000-000000000002',
   '11111111-0000-0000-0000-000000000003','sometimes',
   '{"q1":"curly","q6":"sometimes","q7":"a little","q8":"most days","q9":"no","q10":"dryness-frizz","q11":"sometimes","q15":"defined-curls"}');

insert into quiz_result_issue (quiz_result_id, hair_issue_id) values
  ('88888888-0000-0000-0000-000000000001','22222222-0000-0000-0000-000000000003'),
  ('88888888-0000-0000-0000-000000000001','22222222-0000-0000-0000-000000000001');

insert into quiz_result_specialization (quiz_result_id, specialization_id) values
  ('88888888-0000-0000-0000-000000000001','33333333-0000-0000-0000-000000000002'),
  ('88888888-0000-0000-0000-000000000001','33333333-0000-0000-0000-000000000001');

insert into saved_stylist (user_id, stylist_profile_id) values
  ('55555555-0000-0000-0000-000000000002','66666666-0000-0000-0000-000000000001'),
  ('55555555-0000-0000-0000-000000000002','66666666-0000-0000-0000-000000000002');

-- ---------- Appointments ----------

insert into appointments
  (appointment_id, user_id, stylist_profile_id, service_id, scheduled_at, status, reminder_minutes_before, added_to_google_calendar)
values
  ('99999999-0000-0000-0000-000000000001','55555555-0000-0000-0000-000000000002','66666666-0000-0000-0000-000000000001',
   (select service_id from services where stylist_profile_id='66666666-0000-0000-0000-000000000001' and name='Silk Press'),
   now() + interval '5 days','upcoming',15,false),
  ('99999999-0000-0000-0000-000000000002','55555555-0000-0000-0000-000000000002','66666666-0000-0000-0000-000000000002',
   (select service_id from services where stylist_profile_id='66666666-0000-0000-0000-000000000002' and name='Fade'),
   now() - interval '10 days','completed',15,true),
  ('99999999-0000-0000-0000-000000000003','55555555-0000-0000-0000-000000000002','66666666-0000-0000-0000-000000000003',
   (select service_id from services where stylist_profile_id='66666666-0000-0000-0000-000000000003' and name='Cornrows'),
   now() - interval '30 days','completed',15,true);

-- ---------- Reviews (incl. one anonymous = deleted account) ----------

insert into reviews (review_id, user_id, stylist_profile_id, appointment_id, star_rating, comment) values
  ('aaaaaaaa-0000-0000-0000-000000000001','55555555-0000-0000-0000-000000000002','66666666-0000-0000-0000-000000000002','99999999-0000-0000-0000-000000000002',5,'Sharpest fade I''ve had — quick, clean, and close to campus.'),
  ('aaaaaaaa-0000-0000-0000-000000000002','55555555-0000-0000-0000-000000000002','66666666-0000-0000-0000-000000000001',null,5,'Jasmine understood my curls immediately. The silk press lasted two weeks.'),
  ('aaaaaaaa-0000-0000-0000-000000000003',null,'66666666-0000-0000-0000-000000000001',null,4,'Lovely studio and gentle on my edges.'),           -- Anonymous User
  ('aaaaaaaa-0000-0000-0000-000000000004',null,'66666666-0000-0000-0000-000000000003',null,3,'Braids looked great but the appointment ran long.'),  -- Anonymous User
  ('aaaaaaaa-0000-0000-0000-000000000005','55555555-0000-0000-0000-000000000002','66666666-0000-0000-0000-000000000004',null,5,'Kayla fixed my box-dye disaster. Worth the drive to Oroville.');

insert into review_photos (review_id, image_url) values
  ('aaaaaaaa-0000-0000-0000-000000000001','https://placehold.co/400x300/141414/D4AF37?text=Customer+result+1'),
  ('aaaaaaaa-0000-0000-0000-000000000002','https://placehold.co/400x300/141414/D4AF37?text=Customer+result+2'),
  ('aaaaaaaa-0000-0000-0000-000000000005','https://placehold.co/400x300/141414/D4AF37?text=Customer+result+3'),
  ('aaaaaaaa-0000-0000-0000-000000000005','https://placehold.co/400x300/141414/D4AF37?text=Customer+result+4');

-- ---------- Education articles: top-20 Q&A + targeted tips ----------

insert into education_articles (question, answer, source_name, source_url, is_top_20, hair_type_id, hair_issue_id) values
  ('How often should I wash my hair?','It depends on your hair type. Straight and fine hair often needs washing every 1–2 days; curly and coily hair usually does better with once a week or less.','American Academy of Dermatology','https://www.aad.org',true,null,null),
  ('What is my hair type and how do I find out?','Hair is commonly grouped as straight (1), wavy (2), curly (3), or coily (4). Let your hair air-dry with no product and look at the natural pattern — our quiz can help.','Healthline','https://www.healthline.com',true,null,null),
  ('How do I reduce frizz?','Frizz usually means your hair wants moisture. Use a hydrating conditioner, avoid brushing dry curls, and dry with a microfiber towel.','American Academy of Dermatology','https://www.aad.org',true,null,'22222222-0000-0000-0000-000000000003'),
  ('What causes hair breakage?','Heat styling, tight styles, chemical processing, and rough detangling are the usual causes. Gentler handling and regular trims help.','Healthline','https://www.healthline.com',true,null,'22222222-0000-0000-0000-000000000001'),
  ('How often should I get a trim?','Every 8–12 weeks works for most people; closer to 8 if you heat-style or see split ends.','Byrdie','https://www.byrdie.com',true,null,null),
  ('Is it bad to use heat tools every day?','Daily heat can dry and weaken hair. Always use a protectant and keep tools on the lowest effective setting.','American Academy of Dermatology','https://www.aad.org',true,null,'22222222-0000-0000-0000-000000000004'),
  ('How do I care for curly hair?','Moisture first: gentle cleansing, generous conditioning, detangling while wet, and leave-in products for definition.','NaturallyCurly','https://www.naturallycurly.com',true,'11111111-0000-0000-0000-000000000003',null),
  ('How do I care for coily / type 4 hair?','Wash less often, deep-condition regularly, seal moisture with oils or butters, and use protective styles to retain length.','NaturallyCurly','https://www.naturallycurly.com',true,'11111111-0000-0000-0000-000000000004',null),
  ('What are protective styles?','Braids, twists, and locs tuck away your ends and reduce daily manipulation, helping retain length.','Healthline','https://www.healthline.com',true,'11111111-0000-0000-0000-000000000004',null),
  ('How long do braids or knotless styles last?','Typically 4–8 weeks. Longer wear risks buildup and tension damage at the hairline.','Byrdie','https://www.byrdie.com',true,null,null),
  ('Why is my scalp itchy or flaky?','Often dryness or product buildup. Try a gentle clarifying wash — see a dermatologist if it persists; HairSafe does not diagnose.','American Academy of Dermatology','https://www.aad.org',true,null,null),
  ('How do I add moisture to dry hair?','Layer water-based products first, seal with a cream or oil, and deep-condition weekly.','NaturallyCurly','https://www.naturallycurly.com',true,null,'22222222-0000-0000-0000-000000000003'),
  ('What is porosity and why does it matter?','Porosity is how easily hair absorbs moisture — it decides whether light or rich products work best for you.','Healthline','https://www.healthline.com',true,null,null),
  ('How do I keep colored hair from fading?','Use color-safe sulfate-free shampoo, cooler water, and wash 2–3 times a week at most.','Byrdie','https://www.byrdie.com',true,null,null),
  ('What should I do before a color or bleach appointment?','Arrive with day-old unwashed hair, avoid heavy products that week, and bring reference photos.','Allure','https://www.allure.com',true,null,null),
  ('How do I maintain locs between appointments?','Cleanse the scalp with diluted shampoo, use light oils, and keep your retwist schedule — usually every 4–6 weeks.','Byrdie','https://www.byrdie.com',true,null,null),
  ('How do I make a fade last longer?','Fades grow out in 2–3 weeks — protect at night with a durag or silk pillowcase and book line-ups between cuts.','GQ','https://www.gq.com',true,null,null),
  ('How do I sleep with curly or textured hair?','Use a silk/satin pillowcase or bonnet and pineapple longer hair loosely on top.','NaturallyCurly','https://www.naturallycurly.com',true,'11111111-0000-0000-0000-000000000003',null),
  ('How do I choose the right stylist for my hair?','Match their specializations to your hair type and goals — check services, prices, distance, and reviews first.','HairSafe','https://example.com',true,null,null),
  ('What should I bring to a first appointment with a new stylist?','Reference photos, your hair history (recent color or treatments), and arrive on time in the state your stylist requests.','Allure','https://www.allure.com',true,null,null),
  -- targeted (non-top-20) articles for "Recommended Education For You"
  ('How do I stop breakage on heat-styled hair?','Lower tool temps, add a weekly protein treatment, and never pass the iron over the same section twice.','Olaplex Blog','https://olaplex.com',false,'11111111-0000-0000-0000-000000000002','22222222-0000-0000-0000-000000000001'),
  ('Why is my type 3 hair thinning at the crown?','Tension from tight styles and over-manipulation are common culprits — alternate protective styles and see a dermatologist for persistent shedding.','American Academy of Dermatology','https://www.aad.org',false,'11111111-0000-0000-0000-000000000003','22222222-0000-0000-0000-000000000002'),
  ('How do I fight frizz in humid weather on type 2 hair?','Seal with a light anti-humectant cream and skip touching hair while it dries.','NaturallyCurly','https://www.naturallycurly.com',false,'11111111-0000-0000-0000-000000000002','22222222-0000-0000-0000-000000000003'),
  ('How do I reverse heat damage on coils?','You cannot fully reverse it — trim damaged ends gradually and use bond-repair treatments while growing out.','Olaplex Blog','https://olaplex.com',false,'11111111-0000-0000-0000-000000000004','22222222-0000-0000-0000-000000000004'),
  ('Best wash routine for straight, easily-greased hair?','Shampoo every 1–2 days focusing on the scalp, condition mid-lengths to ends only.','American Academy of Dermatology','https://www.aad.org',false,'11111111-0000-0000-0000-000000000001','22222222-0000-0000-0000-000000000003');
