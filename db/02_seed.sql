-- ============================================================
-- HairSafe — Seed data (Prototype 2)
-- Matches the Analyst's live seed (exported 1:1 from the project DB).
-- Run AFTER db/01_schema.sql on a clean project.
-- ============================================================

-- hairtype (4 rows)
insert into hairtype (hair_type_id, name, description) values ('77777777-7777-7777-7777-777777777701', 'Type 1 - Straight', 'Naturally straight strands with high shine and tendency for scalp oiliness.');
insert into hairtype (hair_type_id, name, description) values ('77777777-7777-7777-7777-777777777702', 'Type 2 - Wavy', 'Loose S-shaped waves prone to frizz in humidity.');
insert into hairtype (hair_type_id, name, description) values ('77777777-7777-7777-7777-777777777703', 'Type 3 - Curly', 'Defined springy ringlets requiring moisture and frizz control.');
insert into hairtype (hair_type_id, name, description) values ('77777777-7777-7777-7777-777777777704', 'Type 4 - Coily', 'Tightly coiled Z-pattern strands needing rich hydration and gentle detangling.');

-- hairissue (4 rows)
insert into hairissue (hair_issue_id, name, description) values ('88888888-8888-8888-8888-888888888801', 'Breakage', 'Snapping or split ends caused by tension, dryness, or heat.');
insert into hairissue (hair_issue_id, name, description) values ('88888888-8888-8888-8888-888888888802', 'Thinning', 'Reduced density or shedding requiring gentle scalp support.');
insert into hairissue (hair_issue_id, name, description) values ('88888888-8888-8888-8888-888888888803', 'Dryness & Frizz', 'Lack of moisture retention causing rough cuticles.');
insert into hairissue (hair_issue_id, name, description) values ('88888888-8888-8888-8888-888888888804', 'Heat Damage', 'Loss of curl elasticity from high-temperature styling tools.');

-- specialization (5 rows)
insert into specialization (specialization_id, name, description) values ('55555555-5555-5555-5555-555555555501', 'Silk Press', 'Smooth, glossy heat-styled finish on natural hair without chemical relaxers.');
insert into specialization (specialization_id, name, description) values ('55555555-5555-5555-5555-555555555502', 'Knotless Braids', 'Lightweight protective braiding technique starting with natural hair.');
insert into specialization (specialization_id, name, description) values ('55555555-5555-5555-5555-555555555503', 'Curly Cut & Shaping', 'Dry-cutting method tailored to natural curl spring and pattern.');
insert into specialization (specialization_id, name, description) values ('55555555-5555-5555-5555-555555555504', 'Dimensional Balayage', 'Low-maintenance painted highlights designed to grow out softly.');
insert into specialization (specialization_id, name, description) values ('55555555-5555-5555-5555-555555555505', 'Scalp & Bond Repair', 'Restorative treatments targeting breakage and dryness.');

-- carestep (4 rows)
insert into carestep (care_step_id, name, sort_order) values ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaa1', 'cleaning', 1);
insert into carestep (care_step_id, name, sort_order) values ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaa2', 'conditioning', 2);
insert into carestep (care_step_id, name, sort_order) values ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaa3', 'styling', 3);
insert into carestep (care_step_id, name, sort_order) values ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaa4', 'heat protection', 4);

-- User (10 rows)
insert into "User" (user_id, display_name, email, password_hash, role, zip_code, created_at) values ('11111111-1111-1111-1111-111111111101', 'Jahmal Admin', 'admin@hairsafe-demo.com', '$2b$10$hashedpasswordadmin001', 'admin', '95928', '2026-12-04T21:30:41.847229+00:00');
insert into "User" (user_id, display_name, email, password_hash, role, zip_code, created_at) values ('11111111-1111-1111-1111-111111111102', 'Maya Lin', 'maya@hairsafe-demo.com', '$2b$10$hashedpasswordstylist01', 'stylist', '95928', '2026-12-04T21:30:41.847229+00:00');
insert into "User" (user_id, display_name, email, password_hash, role, zip_code, created_at) values ('11111111-1111-1111-1111-111111111103', 'Elena Vance', 'elena@hairsafe-demo.com', '$2b$10$hashedpasswordstylist02', 'stylist', '95926', '2026-12-04T21:30:41.847229+00:00');
insert into "User" (user_id, display_name, email, password_hash, role, zip_code, created_at) values ('11111111-1111-1111-1111-111111111104', 'Devon Brooks', 'devon@hairsafe-demo.com', '$2b$10$hashedpasswordstylist03', 'stylist', '95973', '2026-12-04T21:30:41.847229+00:00');
insert into "User" (user_id, display_name, email, password_hash, role, zip_code, created_at) values ('11111111-1111-1111-1111-111111111105', 'Talia Ortiz', 'talia@hairsafe-demo.com', '$2b$10$hashedpasswordstylist04', 'stylist', '95965', '2026-12-04T21:30:41.847229+00:00');
insert into "User" (user_id, display_name, email, password_hash, role, zip_code, created_at) values ('11111111-1111-1111-1111-111111111106', 'Camille Rivera', 'camille@hairsafe-demo.com', '$2b$10$hashedpasswordstylist05', 'stylist', '95814', '2026-12-04T21:30:41.847229+00:00');
insert into "User" (user_id, display_name, email, password_hash, role, zip_code, created_at) values ('11111111-1111-1111-1111-111111111107', 'Jordan Lee', 'jordan@hairsafe-demo.com', '$2b$10$hashedpasswordcust001', 'customer', '95926', '2026-12-04T21:30:41.847229+00:00');
insert into "User" (user_id, display_name, email, password_hash, role, zip_code, created_at) values ('11111111-1111-1111-1111-111111111108', 'Aaliyah Green', 'aaliyah@hairsafe-demo.com', '$2b$10$hashedpasswordcust002', 'customer', '95928', '2026-12-04T21:30:41.847229+00:00');
insert into "User" (user_id, display_name, email, password_hash, role, zip_code, created_at) values ('11111111-1111-1111-1111-111111111109', 'Samira Patel', 'samira@hairsafe-demo.com', '$2b$10$hashedpasswordcust003', 'customer', '95973', '2026-12-04T21:30:41.847229+00:00');
insert into "User" (user_id, display_name, email, password_hash, role, zip_code, created_at) values ('11111111-1111-1111-1111-111111111110', 'Noah Kim', 'noah@hairsafe-demo.com', '$2b$10$hashedpasswordcust004', 'customer', null, '2026-12-04T21:30:41.847229+00:00');

-- stylistprofile (5 rows)
insert into stylistprofile (stylist_profile_id, user_id, display_name, bio, license_number, city, zip_code, latitude, longitude, booking_url, status, created_at, warning_issued_at) values ('22222222-2222-2222-2222-222222222201', '11111111-1111-1111-1111-111111111102', 'Maya Lin Studio', 'Downtown Chico specialist in silk presses, healthy heat styling, and natural hair care.', 'CA-COS-884920', 'Chico', '95928', 39.7285, -121.8375, 'https://linktr.ee', 'active', '2026-12-04T21:30:41.847229+00:00', null);
insert into stylistprofile (stylist_profile_id, user_id, display_name, bio, license_number, city, zip_code, latitude, longitude, booking_url, status, created_at, warning_issued_at) values ('22222222-2222-2222-2222-222222222202', '11111111-1111-1111-1111-111111111103', 'Elena Vance Curls', 'Located near CSU Chico & The Avenues. Custom curly cuts, hydration therapy, and wash-and-go styling.', 'CA-COS-773104', 'Chico', '95926', 39.7392, -121.8458, 'https://instagram.com', 'active', '2026-12-04T21:30:41.847229+00:00', null);
insert into stylistprofile (stylist_profile_id, user_id, display_name, bio, license_number, city, zip_code, latitude, longitude, booking_url, status, created_at, warning_issued_at) values ('22222222-2222-2222-2222-222222222203', '11111111-1111-1111-1111-111111111104', 'Braids by Devon', 'Independent studio in Meriam Park specializing in knotless braids, loc maintenance, and protective styles.', 'CA-COS-910455', 'Chico', '95973', 39.7596, -121.8012, 'https://linktr.ee', 'active', '2026-12-04T21:30:41.847229+00:00', null);
insert into stylistprofile (stylist_profile_id, user_id, display_name, bio, license_number, city, zip_code, latitude, longitude, booking_url, status, created_at, warning_issued_at) values ('22222222-2222-2222-2222-222222222204', '11111111-1111-1111-1111-111111111105', 'Talia Color & Trim', 'Oroville stylist (~22 miles from Chico) focusing on low-damage balayage and scalp recovery.', 'CA-COS-652389', 'Oroville', '95965', 39.5138, -121.5564, 'https://taliacolor-demo.com', 'warned', '2026-12-04T21:30:41.847229+00:00', '2026-11-29T21:30:41.847229+00:00');
insert into stylistprofile (stylist_profile_id, user_id, display_name, bio, license_number, city, zip_code, latitude, longitude, booking_url, status, created_at, warning_issued_at) values ('22222222-2222-2222-2222-222222222205', '11111111-1111-1111-1111-111111111106', 'Camille Midtown Hair', 'Sacramento stylist (~90 miles from Chico) used to test the 75-mile radius filter.', 'CA-COS-541209', 'Sacramento', '95814', 38.5816, -121.4944, 'https://linktr.ee', 'active', '2026-12-04T21:30:41.847229+00:00', null);

-- service (5 rows)
insert into service (service_id, stylist_profile_id, name, description, price) values ('33333333-3333-3333-3333-333333333301', '22222222-2222-2222-2222-222222222201', 'Signature Silk Press', 'Includes clarifying wash, steam hydration mask, trim, and ceramic press.', 85.0);
insert into service (service_id, stylist_profile_id, name, description, price) values ('33333333-3333-3333-3333-333333333302', '22222222-2222-2222-2222-222222222202', 'Deva/Curly Dry Cut', 'Tailored curl-by-curl shape with botanical conditioning.', 75.0);
insert into service (service_id, stylist_profile_id, name, description, price) values ('33333333-3333-3333-3333-333333333303', '22222222-2222-2222-2222-222222222203', 'Medium Knotless Braids', 'Tension-free protective braids; braiding hair included.', 180.0);
insert into service (service_id, stylist_profile_id, name, description, price) values ('33333333-3333-3333-3333-333333333304', '22222222-2222-2222-2222-222222222204', 'Dimensional Balayage', 'Hand-painted highlights with bond-building gloss treatment.', 150.0);
insert into service (service_id, stylist_profile_id, name, description, price) values ('33333333-3333-3333-3333-333333333305', '22222222-2222-2222-2222-222222222205', 'Precision Layered Cut', 'Wash, blowout, and layered cut.', 65.0);

-- availability (5 rows)
insert into availability (availability_id, stylist_profile_id, day_of_week, start_time, end_time) values ('44444444-4444-4444-4444-444444444401', '22222222-2222-2222-2222-222222222201', 2, '09:00:00', '17:00:00');
insert into availability (availability_id, stylist_profile_id, day_of_week, start_time, end_time) values ('44444444-4444-4444-4444-444444444402', '22222222-2222-2222-2222-222222222201', 4, '10:00:00', '18:00:00');
insert into availability (availability_id, stylist_profile_id, day_of_week, start_time, end_time) values ('44444444-4444-4444-4444-444444444403', '22222222-2222-2222-2222-222222222202', 3, '09:30:00', '16:30:00');
insert into availability (availability_id, stylist_profile_id, day_of_week, start_time, end_time) values ('44444444-4444-4444-4444-444444444404', '22222222-2222-2222-2222-222222222203', 5, '08:00:00', '16:00:00');
insert into availability (availability_id, stylist_profile_id, day_of_week, start_time, end_time) values ('44444444-4444-4444-4444-444444444405', '22222222-2222-2222-2222-222222222204', 6, '10:00:00', '15:00:00');

-- portfoliophoto (5 rows)
insert into portfoliophoto (portfolio_photo_id, stylist_profile_id, specialization_id, image_url, uploaded_at) values ('66666666-6666-6666-6666-666666666601', '22222222-2222-2222-2222-222222222201', '55555555-5555-5555-5555-555555555501', 'https://unsplash.com', '2026-12-04T21:30:41.847229+00:00');
insert into portfoliophoto (portfolio_photo_id, stylist_profile_id, specialization_id, image_url, uploaded_at) values ('66666666-6666-6666-6666-666666666602', '22222222-2222-2222-2222-222222222201', '55555555-5555-5555-5555-555555555501', 'https://unsplash.com', '2026-12-04T21:30:41.847229+00:00');
insert into portfoliophoto (portfolio_photo_id, stylist_profile_id, specialization_id, image_url, uploaded_at) values ('66666666-6666-6666-6666-666666666603', '22222222-2222-2222-2222-222222222202', '55555555-5555-5555-5555-555555555503', 'https://unsplash.com', '2026-12-04T21:30:41.847229+00:00');
insert into portfoliophoto (portfolio_photo_id, stylist_profile_id, specialization_id, image_url, uploaded_at) values ('66666666-6666-6666-6666-666666666604', '22222222-2222-2222-2222-222222222203', '55555555-5555-5555-5555-555555555502', 'https://unsplash.com', '2026-12-04T21:30:41.847229+00:00');
insert into portfoliophoto (portfolio_photo_id, stylist_profile_id, specialization_id, image_url, uploaded_at) values ('66666666-6666-6666-6666-666666666605', '22222222-2222-2222-2222-222222222204', '55555555-5555-5555-5555-555555555504', 'https://unsplash.com', '2026-12-04T21:30:41.847229+00:00');

-- quizresult (3 rows)
insert into quizresult (quiz_result_id, user_id, hair_type_id, heat_styling_frequency, answers, taken_at) values ('99999999-9999-9999-9999-999999999901', '11111111-1111-1111-1111-111111111107', '77777777-7777-7777-7777-777777777703', 'sometimes', '{"q14_goal": "definition", "q4_scalp": "dry", "q13_length": "shoulder", "q1_texture": "curly", "q2_density": "medium", "q6_concern": "dryness", "q3_porosity": "high", "q7_breakage": "moderate", "q5_wash_freq": "weekly", "q8_heat_freq": "sometimes", "q9_heat_temp": "medium", "q15_time_spent": "30min", "q10_color_treated": false, "q12_humidity_frizz": true, "q11_protective_styles": true}', '2026-12-04T21:30:41.847229+00:00');
insert into quizresult (quiz_result_id, user_id, hair_type_id, heat_styling_frequency, answers, taken_at) values ('99999999-9999-9999-9999-999999999902', '11111111-1111-1111-1111-111111111108', '77777777-7777-7777-7777-777777777704', 'often', '{"q14_goal": "length_retention", "q4_scalp": "normal", "q13_length": "mid-back", "q1_texture": "coily", "q2_density": "thick", "q6_concern": "breakage", "q3_porosity": "low", "q7_breakage": "high", "q5_wash_freq": "biweekly", "q8_heat_freq": "often", "q9_heat_temp": "high", "q15_time_spent": "45min", "q10_color_treated": false, "q12_humidity_frizz": true, "q11_protective_styles": true}', '2026-12-04T21:30:41.847229+00:00');
insert into quizresult (quiz_result_id, user_id, hair_type_id, heat_styling_frequency, answers, taken_at) values ('99999999-9999-9999-9999-999999999903', '11111111-1111-1111-1111-111111111109', '77777777-7777-7777-7777-777777777702', 'never', '{"q14_goal": "volume", "q4_scalp": "oily", "q13_length": "lob", "q1_texture": "wavy", "q2_density": "fine", "q6_concern": "thinning", "q3_porosity": "medium", "q7_breakage": "low", "q5_wash_freq": "every_2_days", "q8_heat_freq": "never", "q9_heat_temp": "none", "q15_time_spent": "15min", "q10_color_treated": true, "q12_humidity_frizz": false, "q11_protective_styles": false}', '2026-12-04T21:30:41.847229+00:00');

-- product (10 rows)
insert into product (product_id, care_step_id, name, brand, price_tier, recommendation_reason, product_url, requires_heat_styling) values ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbb1', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaa1', 'No. 4 Bond Maintenance Shampoo', 'Olaplex', 'high_end', 'Rebuilds broken disulfide bonds to reduce breakage on heat-styled or fragile hair.', 'https://example.com', false);
insert into product (product_id, care_step_id, name, brand, price_tier, recommendation_reason, product_url, requires_heat_styling) values ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbb2', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaa1', 'Rosemary Mint Strengthening Shampoo', 'Mielle Organics', 'mid_range', 'Gently cleanses buildup while infusing biotin to support thinning or stressed strands.', 'https://example.com', false);
insert into product (product_id, care_step_id, name, brand, price_tier, recommendation_reason, product_url, requires_heat_styling) values ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbb3', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaa1', 'Coconut & Hibiscus Curl & Shine Shampoo', 'SheaMoisture', 'budget', 'Sulfate-free cleanser that removes residue without stripping natural curl moisture.', 'https://example.com', false);
insert into product (product_id, care_step_id, name, brand, price_tier, recommendation_reason, product_url, requires_heat_styling) values ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbb4', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaa2', 'Don''t Despair, Repair! Deep Conditioning Mask', 'Briogeo', 'high_end', 'Intensive weekly hydration mask ideal for dry, brittle curls and coils.', 'https://example.com', false);
insert into product (product_id, care_step_id, name, brand, price_tier, recommendation_reason, product_url, requires_heat_styling) values ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbb5', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaa2', 'Moisture Retention Leave-In Conditioner', 'Camille Rose', 'mid_range', 'Softens tight curls and coils for easier detangling and less mechanical breakage.', 'https://example.com', false);
insert into product (product_id, care_step_id, name, brand, price_tier, recommendation_reason, product_url, requires_heat_styling) values ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbb6', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaa2', 'Extreme Length Conditioner with Biotin', 'Redken', 'mid_range', 'Fortifies mid-lengths and ends to prevent snapping.', 'https://example.com', false);
insert into product (product_id, care_step_id, name, brand, price_tier, recommendation_reason, product_url, requires_heat_styling) values ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbb7', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaa3', 'Curlsmith Hold Me Softly Style Balm', 'Curlsmith', 'high_end', 'Defines waves and curls with zero crunch or flaking.', 'https://example.com', false);
insert into product (product_id, care_step_id, name, brand, price_tier, recommendation_reason, product_url, requires_heat_styling) values ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbb8', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaa3', 'Flaxseed Elongating Curling Gel', 'Aunt Jackie''s', 'budget', 'Affordable humidity shield that locks in curl definition all day.', 'https://example.com', false);
insert into product (product_id, care_step_id, name, brand, price_tier, recommendation_reason, product_url, requires_heat_styling) values ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbb9', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaa4', 'No. 7 Bonding Oil Heat Protectant', 'Olaplex', 'high_end', 'Protects hair up to 450°F while adding glass-like shine for silk presses.', 'https://example.com', true);
insert into product (product_id, care_step_id, name, brand, price_tier, recommendation_reason, product_url, requires_heat_styling) values ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbb10', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaa4', 'Thermal Creations Heat Tamer Spray', 'TRESemmé', 'budget', 'Lightweight thermal barrier recommended whenever you flat-iron or blow-dry.', 'https://example.com', true);

-- appointment (3 rows)
insert into appointment (appointment_id, user_id, stylist_profile_id, service_id, scheduled_at, status, reminder_minutes_before, added_to_google_calendar, reminder_sent_at) values ('cccccccc-cccc-cccc-cccc-ccccccccccc1', '11111111-1111-1111-1111-111111111107', '22222222-2222-2222-2222-222222222202', '33333333-3333-3333-3333-333333333302', '2026-11-24T21:30:41.847229+00:00', 'completed', 15, true, null);
insert into appointment (appointment_id, user_id, stylist_profile_id, service_id, scheduled_at, status, reminder_minutes_before, added_to_google_calendar, reminder_sent_at) values ('cccccccc-cccc-cccc-cccc-ccccccccccc2', '11111111-1111-1111-1111-111111111108', '22222222-2222-2222-2222-222222222201', '33333333-3333-3333-3333-333333333301', '2026-11-30T21:30:41.847229+00:00', 'completed', 15, true, null);
insert into appointment (appointment_id, user_id, stylist_profile_id, service_id, scheduled_at, status, reminder_minutes_before, added_to_google_calendar, reminder_sent_at) values ('cccccccc-cccc-cccc-cccc-ccccccccccc3', '11111111-1111-1111-1111-111111111109', '22222222-2222-2222-2222-222222222203', '33333333-3333-3333-3333-333333333303', '2026-12-07T21:30:41.847229+00:00', 'upcoming', 15, false, null);

-- review (4 rows)
insert into review (review_id, user_id, stylist_profile_id, appointment_id, star_rating, comment, created_at) values ('dddddddd-dddd-dddd-dddd-ddddddddddd1', '11111111-1111-1111-1111-111111111107', '22222222-2222-2222-2222-222222222202', 'cccccccc-cccc-cccc-cccc-ccccccccccc1', 5, 'Elena gave me the best curly cut I have ever had in Chico! Super knowledgeable about hydration.', '2026-12-04T21:30:41.847229+00:00');
insert into review (review_id, user_id, stylist_profile_id, appointment_id, star_rating, comment, created_at) values ('dddddddd-dddd-dddd-dddd-ddddddddddd2', '11111111-1111-1111-1111-111111111108', '22222222-2222-2222-2222-222222222201', 'cccccccc-cccc-cccc-cccc-ccccccccccc2', 5, 'Maya''s silk press lasted three weeks with zero heat damage. Booking via her Linktree was effortless.', '2026-12-04T21:30:41.847229+00:00');
insert into review (review_id, user_id, stylist_profile_id, appointment_id, star_rating, comment, created_at) values ('dddddddd-dddd-dddd-dddd-ddddddddddd3', null, '22222222-2222-2222-2222-222222222203', null, 5, 'Clean parts and painless knotless braids at Meriam Park! (Anonymous former user)', '2026-12-04T21:30:41.847229+00:00');
insert into review (review_id, user_id, stylist_profile_id, appointment_id, star_rating, comment, created_at) values ('dddddddd-dddd-dddd-dddd-ddddddddddd4', '11111111-1111-1111-1111-111111111109', '22222222-2222-2222-2222-222222222204', null, 2, 'Color turned out warmer than expected and appointment started late.', '2026-12-04T21:30:41.847229+00:00');

-- reviewphoto (2 rows)
insert into reviewphoto (review_photo_id, review_id, image_url, uploaded_at) values ('eeeeeeee-eeee-eeee-eeee-eeeeeeeeeee1', 'dddddddd-dddd-dddd-dddd-ddddddddddd1', 'https://unsplash.com', '2026-12-04T21:30:41.847229+00:00');
insert into reviewphoto (review_photo_id, review_id, image_url, uploaded_at) values ('eeeeeeee-eeee-eeee-eeee-eeeeeeeeeee2', 'dddddddd-dddd-dddd-dddd-ddddddddddd2', 'https://unsplash.com', '2026-12-04T21:30:41.847229+00:00');

-- educationarticle (4 rows)
insert into educationarticle (article_id, question, answer, source_name, source_url, is_top_20, hair_type_id, hair_issue_id) values ('ffffffff-ffff-ffff-ffff-fffffffffff1', 'How hot is too hot when using a flat iron for a silk press?', 'Keep flat irons under 375°F–400°F on healthy hair and always apply a silicone or bonding heat protectant first to prevent permanent cuticle damage.', 'American Academy of Dermatology', 'https://aad.org', true, '77777777-7777-7777-7777-777777777704', '88888888-8888-8888-8888-888888888804');
insert into educationarticle (article_id, question, answer, source_name, source_url, is_top_20, hair_type_id, hair_issue_id) values ('ffffffff-ffff-ffff-ffff-fffffffffff2', 'How often should I wash curly or coily hair?', 'Most Type 3 and Type 4 hair thrives on washing every 7 to 10 days with a sulfate-free shampoo so natural scalp oils can travel down the hair shaft.', 'Trichology Society Guide', 'https://example.com', true, '77777777-7777-7777-7777-777777777703', '88888888-8888-8888-8888-888888888803');
insert into educationarticle (article_id, question, answer, source_name, source_url, is_top_20, hair_type_id, hair_issue_id) values ('ffffffff-ffff-ffff-ffff-fffffffffff3', 'What causes breakage around the hairline and crown?', 'Tight ponytails, dry detangling, and sleeping on cotton pillowcases create friction. Switch to a satin bonnet or pillowcase and detangle with conditioner.', 'HairSafe Care Library', 'https://example.com', true, null, '88888888-8888-8888-8888-888888888801');
insert into educationarticle (article_id, question, answer, source_name, source_url, is_top_20, hair_type_id, hair_issue_id) values ('ffffffff-ffff-ffff-ffff-fffffffffff4', 'How can I tell if my hair needs protein or moisture?', 'If wet hair stretches excessively and feels mushy, it needs protein; if it snaps immediately with zero stretch, it needs deep moisture.', 'HairSafe Care Library', 'https://example.com', true, '77777777-7777-7777-7777-777777777702', '88888888-8888-8888-8888-888888888801');

-- savedstylist (3 rows)
insert into savedstylist (user_id, stylist_profile_id, saved_at) values ('11111111-1111-1111-1111-111111111107', '22222222-2222-2222-2222-222222222202', '2026-12-04T21:30:41.847229+00:00');
insert into savedstylist (user_id, stylist_profile_id, saved_at) values ('11111111-1111-1111-1111-111111111108', '22222222-2222-2222-2222-222222222201', '2026-12-04T21:30:41.847229+00:00');
insert into savedstylist (user_id, stylist_profile_id, saved_at) values ('11111111-1111-1111-1111-111111111108', '22222222-2222-2222-2222-222222222203', '2026-12-04T21:30:41.847229+00:00');

-- stylistspecialization (5 rows)
insert into stylistspecialization (stylist_profile_id, specialization_id) values ('22222222-2222-2222-2222-222222222201', '55555555-5555-5555-5555-555555555501');
insert into stylistspecialization (stylist_profile_id, specialization_id) values ('22222222-2222-2222-2222-222222222201', '55555555-5555-5555-5555-555555555505');
insert into stylistspecialization (stylist_profile_id, specialization_id) values ('22222222-2222-2222-2222-222222222202', '55555555-5555-5555-5555-555555555503');
insert into stylistspecialization (stylist_profile_id, specialization_id) values ('22222222-2222-2222-2222-222222222203', '55555555-5555-5555-5555-555555555502');
insert into stylistspecialization (stylist_profile_id, specialization_id) values ('22222222-2222-2222-2222-222222222204', '55555555-5555-5555-5555-555555555504');

-- stylisthairtype (7 rows)
insert into stylisthairtype (stylist_profile_id, hair_type_id) values ('22222222-2222-2222-2222-222222222201', '77777777-7777-7777-7777-777777777703');
insert into stylisthairtype (stylist_profile_id, hair_type_id) values ('22222222-2222-2222-2222-222222222201', '77777777-7777-7777-7777-777777777704');
insert into stylisthairtype (stylist_profile_id, hair_type_id) values ('22222222-2222-2222-2222-222222222202', '77777777-7777-7777-7777-777777777702');
insert into stylisthairtype (stylist_profile_id, hair_type_id) values ('22222222-2222-2222-2222-222222222202', '77777777-7777-7777-7777-777777777703');
insert into stylisthairtype (stylist_profile_id, hair_type_id) values ('22222222-2222-2222-2222-222222222203', '77777777-7777-7777-7777-777777777704');
insert into stylisthairtype (stylist_profile_id, hair_type_id) values ('22222222-2222-2222-2222-222222222204', '77777777-7777-7777-7777-777777777701');
insert into stylisthairtype (stylist_profile_id, hair_type_id) values ('22222222-2222-2222-2222-222222222204', '77777777-7777-7777-7777-777777777702');

-- quizresultissue (4 rows)
insert into quizresultissue (quiz_result_id, hair_issue_id) values ('99999999-9999-9999-9999-999999999901', '88888888-8888-8888-8888-888888888803');
insert into quizresultissue (quiz_result_id, hair_issue_id) values ('99999999-9999-9999-9999-999999999902', '88888888-8888-8888-8888-888888888801');
insert into quizresultissue (quiz_result_id, hair_issue_id) values ('99999999-9999-9999-9999-999999999902', '88888888-8888-8888-8888-888888888804');
insert into quizresultissue (quiz_result_id, hair_issue_id) values ('99999999-9999-9999-9999-999999999903', '88888888-8888-8888-8888-888888888802');

-- quizresultspecialization (4 rows)
insert into quizresultspecialization (quiz_result_id, specialization_id) values ('99999999-9999-9999-9999-999999999901', '55555555-5555-5555-5555-555555555503');
insert into quizresultspecialization (quiz_result_id, specialization_id) values ('99999999-9999-9999-9999-999999999902', '55555555-5555-5555-5555-555555555501');
insert into quizresultspecialization (quiz_result_id, specialization_id) values ('99999999-9999-9999-9999-999999999902', '55555555-5555-5555-5555-555555555502');
insert into quizresultspecialization (quiz_result_id, specialization_id) values ('99999999-9999-9999-9999-999999999903', '55555555-5555-5555-5555-555555555504');

-- producthairtype (7 rows)
insert into producthairtype (product_id, hair_type_id) values ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbb1', '77777777-7777-7777-7777-777777777703');
insert into producthairtype (product_id, hair_type_id) values ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbb1', '77777777-7777-7777-7777-777777777704');
insert into producthairtype (product_id, hair_type_id) values ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbb2', '77777777-7777-7777-7777-777777777702');
insert into producthairtype (product_id, hair_type_id) values ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbb3', '77777777-7777-7777-7777-777777777703');
insert into producthairtype (product_id, hair_type_id) values ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbb4', '77777777-7777-7777-7777-777777777703');
insert into producthairtype (product_id, hair_type_id) values ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbb5', '77777777-7777-7777-7777-777777777704');
insert into producthairtype (product_id, hair_type_id) values ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbb9', '77777777-7777-7777-7777-777777777704');

-- producthairissue (5 rows)
insert into producthairissue (product_id, hair_issue_id) values ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbb1', '88888888-8888-8888-8888-888888888801');
insert into producthairissue (product_id, hair_issue_id) values ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbb2', '88888888-8888-8888-8888-888888888802');
insert into producthairissue (product_id, hair_issue_id) values ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbb4', '88888888-8888-8888-8888-888888888803');
insert into producthairissue (product_id, hair_issue_id) values ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbb9', '88888888-8888-8888-8888-888888888804');
insert into producthairissue (product_id, hair_issue_id) values ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbb10', '88888888-8888-8888-8888-888888888804');

-- total: 108 rows across 22 tables
