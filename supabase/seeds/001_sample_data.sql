-- HairSafe seed data (Prototype 1)
-- Sample Chico-area stylist profiles + top-20 hair-care Q&A.
-- Stylist profiles need a users row; demo users use random UUIDs with a
-- recognizable seed email domain.

insert into public.users (id, email, name, role) values
  ('11111111-1111-1111-1111-111111111101', 'gilded-crown-studio@stylists.hairsafe.local', 'Jasmine Ortiz', 'STYLIST'),
  ('11111111-1111-1111-1111-111111111102', 'mane-and-gold@stylists.hairsafe.local', 'Kayla Nguyen', 'STYLIST'),
  ('11111111-1111-1111-1111-111111111103', 'campus-cuts-by-dre@stylists.hairsafe.local', 'Andre Walker', 'STYLIST'),
  ('11111111-1111-1111-1111-111111111104', 'the-gilt-comb@stylists.hairsafe.local', 'Maria Soto', 'STYLIST'),
  ('11111111-1111-1111-1111-111111111105', 'barber-and-bloom@stylists.hairsafe.local', 'Sam Reyes', 'STYLIST')
on conflict (id) do nothing;

insert into public.stylist_profiles
  (user_id, display_name, bio, location, specialties, services, price_tier, availability, booking_url, average_rating, review_count)
values
  ('11111111-1111-1111-1111-111111111101', 'Gilded Crown Studio — Jasmine Ortiz',
   'Curl and coil specialist. Silk presses, twist-outs, and natural hair care.',
   'Downtown Chico', '{curly,coily,natural-hair,silk-press}',
   '[{"name":"Silk press","price":85,"durationMin":90},{"name":"Twist-out","price":65,"durationMin":75},{"name":"Trim & shape","price":40,"durationMin":45}]',
   2, '{"tue":["09:00-17:00"],"wed":["09:00-17:00"],"thu":["09:00-17:00"],"sat":["10:00-15:00"]}',
   'https://example.com/book/gilded-crown-studio', 4.9, 27),
  ('11111111-1111-1111-1111-111111111102', 'Mane & Gold — Kayla Nguyen',
   'Colorist focused on blonding, balayage, and vivid color.',
   'The Avenues, Chico', '{color,balayage,blonding,wavy}',
   '[{"name":"Full balayage","price":160,"durationMin":180},{"name":"Partial highlight","price":110,"durationMin":120},{"name":"Gloss / toner","price":45,"durationMin":30}]',
   3, '{"wed":["10:00-18:00"],"thu":["10:00-18:00"],"fri":["10:00-18:00"],"sat":["09:00-14:00"]}',
   'https://example.com/book/mane-and-gold', 4.7, 19),
  ('11111111-1111-1111-1111-111111111103', 'Campus Cuts by Dre',
   'Fades, tapers, and loc maintenance a short walk from CSU Chico.',
   'Near CSU Chico campus', '{fades,locs,coily,short-cuts}',
   '[{"name":"Fade","price":30,"durationMin":40},{"name":"Loc retwist","price":60,"durationMin":90},{"name":"Line-up","price":15,"durationMin":15}]',
   1, '{"mon":["12:00-19:00"],"tue":["12:00-19:00"],"wed":["12:00-19:00"],"thu":["12:00-19:00"],"fri":["12:00-19:00"]}',
   'https://example.com/book/campus-cuts-by-dre', 4.8, 42),
  ('11111111-1111-1111-1111-111111111104', 'The Gilt Comb — Maria Soto',
   'Braids and protective styles: box braids, knotless, cornrows.',
   'The Esplanade, Chico', '{braids,protective-styles,coily}',
   '[{"name":"Knotless braids","price":180,"durationMin":300},{"name":"Cornrows","price":70,"durationMin":120},{"name":"Kids braids","price":60,"durationMin":90}]',
   2, '{"tue":["08:00-16:00"],"thu":["08:00-16:00"],"sat":["08:00-16:00"]}',
   'https://example.com/book/the-gilt-comb', 4.6, 15),
  ('11111111-1111-1111-1111-111111111105', 'Barber & Bloom — Sam Reyes',
   'Precision cuts and dry curly cuts for all textures.',
   'East Ave, Chico', '{curly,straight,precision-cuts}',
   '[{"name":"Dry curly cut","price":55,"durationMin":60},{"name":"Classic cut","price":35,"durationMin":40},{"name":"Beard trim","price":20,"durationMin":20}]',
   2, '{"mon":["09:00-17:00"],"wed":["09:00-17:00"],"fri":["09:00-17:00"],"sun":["10:00-14:00"]}',
   'https://example.com/book/barber-and-bloom', 4.5, 11);
