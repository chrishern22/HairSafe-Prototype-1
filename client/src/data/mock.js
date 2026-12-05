// ============================================================
// HairSafe — Prototype 2 mock data (local only, no API calls).
// Mirrors db/02_seed.sql and the Level 2 domain model.
// ============================================================

export const HAIR_TYPES = [
  { id: 'type1', label: 'Type 1 — Straight', short: 'straight' },
  { id: 'type2', label: 'Type 2 — Wavy', short: 'wavy' },
  { id: 'type3', label: 'Type 3 — Curly', short: 'curly' },
  { id: 'type4', label: 'Type 4 — Coily', short: 'coily' },
];

export const HAIR_ISSUES = [
  { id: 'breakage', label: 'Breakage' },
  { id: 'thinning', label: 'Thinning' },
  { id: 'dryness-frizz', label: 'Dryness / frizz' },
  { id: 'heat-damage', label: 'Heat damage' },
];

export const SPECIALIZATIONS = [
  { id: 'silk-press', name: 'Silk Press' },
  { id: 'curly-cut', name: 'Curly Cut & Shaping' },
  { id: 'knotless-braids', name: 'Knotless Braids' },
  { id: 'balayage-color', name: 'Balayage & Vivid Color' },
  { id: 'fades-tapers', name: 'Fades & Tapers' },
  { id: 'loc-maintenance', name: 'Loc Maintenance' },
];

export const CARE_STEPS = ['cleaning', 'conditioning', 'styling', 'heat protection'];

const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
export const dayName = (d) => DAY_NAMES[d];

// Labeled placeholder tiles (SVG data URIs) — real hair-work photos come
// from stylist uploads once the backend is wired; never random stock art.
const tile = (label, n) => {
  const bgs = ['#1c1a12', '#20201c', '#181a1c', '#1a141c', '#141a17'];
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='400' height='300'><rect width='400' height='300' fill='${bgs[n % bgs.length]}'/><rect x='10' y='10' width='380' height='280' fill='none' stroke='#D4AF37' stroke-width='2'/><text x='200' y='145' fill='#D4AF37' font-family='Georgia,serif' font-size='24' text-anchor='middle'>${label}</text><text x='200' y='178' fill='#9a9484' font-family='Georgia,serif' font-size='15' text-anchor='middle'>photo ${n} of 5</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

const specLabel = (id) => SPECIALIZATIONS.find((s) => s.id === id)?.name || id;

const portfolio = (seed, specIds) =>
  Object.fromEntries(
    specIds.map((s) => [s, [1, 2, 3, 4, 5].map((n) => tile(specLabel(s), n))]),
  );

const reviewTile = (n) => tile('Customer result', n);

// ---------- Stylists (4 within 75 mi of Chico + 1 Sacramento ~90 mi) ----------
export const STYLISTS = [
  {
    id: 'gilded-crown-studio',
    displayName: 'Gilded Crown Studio — Jasmine Ortiz',
    bio: 'Curl and coil specialist. Silk presses, twist-outs, and natural hair care — 9 years behind the chair.',
    licenseNumber: 'CA-COS-884920',
    city: 'Chico', zip: '95928', distanceMiles: 2.1,
    status: 'active',
    specializations: ['silk-press', 'curly-cut'],
    hairTypes: ['type3', 'type4'],
    services: [
      { name: 'Silk Press', description: 'Shampoo, blowout, and press on natural hair.', price: 85 },
      { name: 'Twist-Out', description: 'Two-strand twist set and take-down.', price: 65 },
      { name: 'Trim & Shape', description: 'Dry trim and curl shaping.', price: 40 },
    ],
    availability: [
      { day: 2, start: '09:00', end: '17:00' }, { day: 3, start: '09:00', end: '17:00' },
      { day: 4, start: '09:00', end: '17:00' }, { day: 6, start: '10:00', end: '15:00' },
    ],
    portfolio: portfolio('gilded', ['silk-press', 'curly-cut']),
    bookingUrl: 'https://example.com/book/gilded-crown-studio',
  },
  {
    id: 'campus-cuts-by-dre',
    displayName: 'Campus Cuts by Dre',
    bio: 'Fades, tapers, and loc maintenance a short walk from CSU Chico. Student-friendly prices.',
    licenseNumber: 'CA-COS-771205',
    city: 'Chico', zip: '95926', distanceMiles: 0.8,
    status: 'active',
    specializations: ['fades-tapers', 'loc-maintenance'],
    hairTypes: ['type4'],
    services: [
      { name: 'Fade', description: 'Skin or shadow fade with razor finish.', price: 30 },
      { name: 'Loc Retwist', description: 'Wash, retwist, and style.', price: 60 },
      { name: 'Line-Up', description: 'Edges and neckline cleanup.', price: 15 },
    ],
    availability: [
      { day: 1, start: '12:00', end: '19:00' }, { day: 2, start: '12:00', end: '19:00' },
      { day: 3, start: '12:00', end: '19:00' }, { day: 4, start: '12:00', end: '19:00' },
      { day: 5, start: '12:00', end: '19:00' },
    ],
    portfolio: portfolio('dre', ['fades-tapers', 'loc-maintenance']),
    bookingUrl: 'https://example.com/book/campus-cuts-by-dre',
  },
  {
    id: 'the-gilt-comb',
    displayName: 'The Gilt Comb — Maria Soto',
    bio: 'Braids and protective styles: box braids, knotless, cornrows. Gentle on edges.',
    licenseNumber: 'CA-COS-902114',
    city: 'Chico', zip: '95926', distanceMiles: 3.4,
    status: 'warned',
    specializations: ['knotless-braids'],
    hairTypes: ['type3', 'type4'],
    services: [
      { name: 'Knotless Braids', description: 'Mid-back knotless box braids.', price: 180 },
      { name: 'Cornrows', description: 'Straight-back or design cornrows.', price: 70 },
      { name: 'Kids Braids', description: 'Ages 4–12, simple braided styles.', price: 60 },
    ],
    availability: [
      { day: 2, start: '08:00', end: '16:00' }, { day: 4, start: '08:00', end: '16:00' },
      { day: 6, start: '08:00', end: '16:00' },
    ],
    portfolio: portfolio('gilt', ['knotless-braids']),
    bookingUrl: 'https://example.com/book/the-gilt-comb',
  },
  {
    id: 'feather-river-styles',
    displayName: 'Feather River Styles — Kayla Nguyen',
    bio: 'Colorist focused on blonding, balayage, and vivid color. Worth the drive from Chico.',
    licenseNumber: 'CA-COS-648320',
    city: 'Oroville', zip: '95965', distanceMiles: 24,
    status: 'active',
    specializations: ['balayage-color', 'curly-cut'],
    hairTypes: ['type1', 'type2', 'type3'],
    services: [
      { name: 'Full Balayage', description: 'Hand-painted highlights, gloss included.', price: 160 },
      { name: 'Partial Highlight', description: 'Face-framing and crown foils.', price: 110 },
      { name: 'Gloss / Toner', description: 'Refresh tone and shine.', price: 45 },
    ],
    availability: [
      { day: 3, start: '10:00', end: '18:00' }, { day: 4, start: '10:00', end: '18:00' },
      { day: 5, start: '10:00', end: '18:00' }, { day: 6, start: '09:00', end: '14:00' },
    ],
    portfolio: portfolio('feather', ['balayage-color', 'curly-cut']),
    bookingUrl: 'https://example.com/book/feather-river-styles',
  },
  {
    id: 'capital-curls',
    displayName: 'Capital Curls — Tiana Brooks',
    bio: 'Curly color and cutting studio in Midtown Sacramento.',
    licenseNumber: 'CA-COS-315577',
    city: 'Sacramento', zip: '95814', distanceMiles: 90,
    status: 'active',
    specializations: ['curly-cut', 'balayage-color'],
    hairTypes: ['type2', 'type3'],
    services: [
      { name: 'Curly Cut & Shaping', description: 'Dry curly cut with shape-up.', price: 95 },
      { name: 'Balayage on Curls', description: 'Curl-friendly painted dimension.', price: 175 },
      { name: 'Deep Conditioning Add-On', description: 'Steam treatment with cut.', price: 25 },
    ],
    availability: [
      { day: 2, start: '09:00', end: '17:00' }, { day: 3, start: '09:00', end: '17:00' },
      { day: 4, start: '09:00', end: '17:00' }, { day: 5, start: '09:00', end: '17:00' },
    ],
    portfolio: portfolio('capital', ['curly-cut', 'balayage-color']),
    bookingUrl: 'https://example.com/book/capital-curls',
  },
];

export const MILE_LIMIT = 75;
export const inArea = (s) => s.distanceMiles <= MILE_LIMIT;
export const activeStylists = () => STYLISTS.filter((s) => s.status !== 'locked');

// ---------- Reviews (one anonymous = deleted account demo) ----------
export const REVIEWS = [
  { id: 'r1', stylistId: 'campus-cuts-by-dre', author: 'Demo Customer', anonymous: false, rating: 5, comment: "Sharpest fade I've had — quick, clean, and close to campus.", createdAt: '2026-11-20', photos: [reviewTile(1)] },
  { id: 'r2', stylistId: 'gilded-crown-studio', author: 'Demo Customer', anonymous: false, rating: 5, comment: 'Jasmine understood my curls immediately. The silk press lasted two weeks.', createdAt: '2026-11-12', photos: [reviewTile(2)] },
  { id: 'r3', stylistId: 'gilded-crown-studio', author: 'Anonymous User', anonymous: true, rating: 4, comment: 'Lovely studio and gentle on my edges.', createdAt: '2026-10-30', photos: [] },
  { id: 'r4', stylistId: 'the-gilt-comb', author: 'Anonymous User', anonymous: true, rating: 3, comment: 'Braids looked great but the appointment ran long.', createdAt: '2026-10-22', photos: [] },
  { id: 'r5', stylistId: 'feather-river-styles', author: 'Demo Customer', anonymous: false, rating: 5, comment: 'Kayla fixed my box-dye disaster. Worth the drive to Oroville.', createdAt: '2026-11-05', photos: [reviewTile(3), reviewTile(4)] },
];

export const stylistReviews = (id) => REVIEWS.filter((r) => r.stylistId === id);
export const avgRating = (id) => {
  const rs = stylistReviews(id);
  return rs.length ? (rs.reduce((a, r) => a + r.rating, 0) / rs.length) : 0;
};

// ---------- Quiz (15 questions — no budget, no current products) ----------
export const QUIZ_QUESTIONS = [
  { id: 'q1', section: 'Hair type', text: 'When your hair air-dries with no product, what does it look like?', options: [
    ['straight', 'Pin straight, no bend'], ['wavy', 'Loose S-shaped waves'], ['curly', 'Defined ringlets or spirals'], ['coily', 'Tight coils or zig-zag pattern']], map: 'hairType' },
  { id: 'q2', section: 'Hair type', text: 'How thick is a single strand?', options: [['fine','Fine — hard to feel between fingers'],['medium','Medium'],['coarse','Coarse — easy to feel'],['unsure','Not sure']] },
  { id: 'q3', section: 'Hair type', text: 'How dense is your hair overall?', options: [['low','Thin — scalp shows easily'],['medium','Medium'],['high','Thick — lots of hair'],['unsure','Not sure']] },
  { id: 'q4', section: 'Hair type', text: 'After washing, how long does your hair take to dry?', options: [['fast','Very fast'],['normal','Average'],['slow','Takes forever'],['unsure','Not sure']] },
  { id: 'q5', section: 'Hair type', text: 'How much does your hair shrink when it dries?', options: [['none','None'],['some','A little'],['lots','A lot — much shorter than wet']] },
  { id: 'q6', section: 'Hair concerns', text: 'How often do you see breakage or split ends?', options: [['rarely','Rarely'],['sometimes','Sometimes'],['often','Often']], map: { often: 'breakage' } },
  { id: 'q7', section: 'Hair concerns', text: 'Do you notice thinning or shedding?', options: [['no','No'],['a-little','A little'],['noticeable','Noticeable shedding or thinner areas']], map: { 'a-little': 'thinning', noticeable: 'thinning' } },
  { id: 'q8', section: 'Hair concerns', text: 'How often is your hair dry or frizzy?', options: [['rarely','Rarely'],['sometimes','Sometimes'],['most-days','Most days']], map: { 'most-days': 'dryness-frizz', sometimes: 'dryness-frizz' } },
  { id: 'q9', section: 'Hair concerns', text: 'Do you see signs of heat damage (limp curls, rough ends)?', options: [['no','No'],['unsure','Not sure'],['yes','Yes']], map: { yes: 'heat-damage' } },
  { id: 'q10', section: 'Hair concerns', text: 'What is your biggest hair concern right now?', options: [['breakage','Breakage'],['thinning','Thinning / shedding'],['dryness-frizz','Dryness / frizz'],['heat-damage','Heat damage'],['none','None — pretty happy overall']], map: { breakage: 'breakage', thinning: 'thinning', 'dryness-frizz': 'dryness-frizz', 'heat-damage': 'heat-damage' } },
  { id: 'q11', section: 'Styling habits', text: 'How often do you use heat tools (flat iron, blow dryer, curling wand)?', options: [['never','Never'],['sometimes','Sometimes'],['often','Often']], map: 'heatFreq' },
  { id: 'q12', section: 'Styling habits', text: 'How often do you wash your hair?', options: [['daily','Daily'],['few-week','2–3 times a week'],['weekly','About once a week'],['less','Less than weekly']] },
  { id: 'q13', section: 'Styling habits', text: 'How often do you wear protective styles (braids, twists, wigs)?', options: [['never','Never'],['occasionally','Occasionally'],['often','Often']] },
  { id: 'q14', section: 'Styling habits', text: 'When did you last color or chemically treat your hair?', options: [['never','Never'],['past-year','Within the past year'],['regularly','Regularly']] },
  { id: 'q15', section: 'Styling habits', text: 'Which style goal sounds most like you?', options: [
    ['sleek','Sleek, smooth, straight looks'],['defined-curls','Defined, shaped curls'],['protective','Braids or other protective styles'],['color','Color, highlights, or vivid shades'],['short','Short cut, fade, or taper'],['locs','Locs or loc styling']], map: 'styleGoal' },
];

// Goal → recommended specializations
export const GOAL_TO_SPECS = {
  sleek: ['silk-press'],
  'defined-curls': ['curly-cut'],
  protective: ['knotless-braids'],
  color: ['balayage-color'],
  short: ['fades-tapers'],
  locs: ['loc-maintenance'],
};

// ---------- Products (3 tiers per care step) ----------
export const PRODUCTS = [
  { id: 'p1', step: 'cleaning', tier: 'budget', name: 'Curl & Shine Shampoo', brand: 'SheaMoisture', reason: 'Gentle sulfate-free cleanse that keeps natural oils — ideal for textured hair on a student budget.', url: 'https://www.sheamoisture.com', hairTypes: ['type3','type4'], issues: ['dryness-frizz'] },
  { id: 'p2', step: 'cleaning', tier: 'mid_range', name: 'Honey Hydration Shampoo', brand: 'Design Essentials', reason: 'Aloe and honey add moisture while cleansing — good for dry or frizz-prone hair between visits.', url: 'https://designessentials.com', hairTypes: ['type2','type3'], issues: ['dryness-frizz'] },
  { id: 'p3', step: 'cleaning', tier: 'high_end', name: 'Wash & Scrub Detox', brand: 'Curlsmith', reason: 'Detoxifying wash that removes buildup without stripping — best for curls weighed down by product.', url: 'https://curlsmith.com', hairTypes: ['type3','type4'], issues: [] },
  { id: 'p4', step: 'conditioning', tier: 'budget', name: 'Rosemary Mint Conditioner', brand: 'Mielle', reason: 'Strengthening conditioner aimed at breakage and shedding at a low price point.', url: 'https://mielleorganics.com', hairTypes: ['type4'], issues: ['breakage','thinning'] },
  { id: 'p5', step: 'conditioning', tier: 'mid_range', name: 'Babassu Deep Conditioner', brand: 'Mielle', reason: 'Protein-moisture balance deep conditioner — a weekly treatment for breakage-prone hair.', url: 'https://mielleorganics.com', hairTypes: ['type3','type4'], issues: ['breakage'] },
  { id: 'p6', step: 'conditioning', tier: 'high_end', name: 'No.5 Bond Maintenance Conditioner', brand: 'Olaplex', reason: 'Bond-repair formula for chemically or heat-damaged hair — the splurge pick for serious repair.', url: 'https://olaplex.com', hairTypes: ['type2','type3'], issues: ['heat-damage','breakage'] },
  { id: 'p7', step: 'styling', tier: 'budget', name: 'Pineapple Leave-In', brand: 'Mielle', reason: 'Lightweight leave-in that keeps coils and curls soft without heavy buildup.', url: 'https://mielleorganics.com', hairTypes: ['type3','type4'], issues: ['dryness-frizz'] },
  { id: 'p8', step: 'styling', tier: 'mid_range', name: 'Curl Defining Cream', brand: 'SheaMoisture', reason: 'Curl-enhancing cream with coconut and hibiscus — defines without crunch on wash-and-gos.', url: 'https://www.sheamoisture.com', hairTypes: ['type2','type3'], issues: ['dryness-frizz'] },
  { id: 'p9', step: 'styling', tier: 'high_end', name: 'Curl Defining Styling Soufflé', brand: 'Curlsmith', reason: 'High-definition gel-cream for springy curls — premium pick for frizz control.', url: 'https://curlsmith.com', hairTypes: ['type3','type4'], issues: ['dryness-frizz'] },
  { id: 'p10', step: 'heat protection', tier: 'budget', name: 'Heat Shield Spray', brand: 'TRESemmé', reason: 'Affordable heat protection up to 450°F for occasional hot-tool users.', url: 'https://www.tresemme.com', hairTypes: ['type1','type2'], issues: ['heat-damage'], requiresHeat: true },
  { id: 'p11', step: 'heat protection', tier: 'mid_range', name: 'Blowout Primer', brand: 'Design Essentials', reason: 'Protects through blowouts and silk presses while adding slip for detangling.', url: 'https://designessentials.com', hairTypes: ['type3','type4'], issues: ['heat-damage'], requiresHeat: true },
  { id: 'p12', step: 'heat protection', tier: 'high_end', name: 'No.9 Bond Protector Serum', brand: 'Olaplex', reason: 'Bond-building heat shield for frequent stylers — protects to 450°F and fights frizz for days.', url: 'https://olaplex.com', hairTypes: ['type1','type2'], issues: ['heat-damage'], requiresHeat: true },
];

// ---------- Education: top-20 Q&A + targeted articles ----------
export const QNA = [
  ['How often should I wash my hair?', 'It depends on your hair type. Straight and fine hair often needs washing every 1–2 days; curly and coily hair usually does better with once a week or less.', 'American Academy of Dermatology', 'https://www.aad.org'],
  ['What is my hair type and how do I find out?', 'Hair is grouped as straight (1), wavy (2), curly (3), or coily (4). Air-dry with no product and look at the natural pattern — our quiz can help.', 'Healthline', 'https://www.healthline.com'],
  ['How do I reduce frizz?', 'Frizz usually means your hair wants moisture. Use a hydrating conditioner, avoid brushing dry curls, and dry with a microfiber towel.', 'American Academy of Dermatology', 'https://www.aad.org'],
  ['What causes hair breakage?', 'Heat styling, tight styles, chemical processing, and rough detangling are the usual causes. Gentler handling and regular trims help.', 'Healthline', 'https://www.healthline.com'],
  ['How often should I get a trim?', 'Every 8–12 weeks works for most people; closer to 8 if you heat-style or see split ends.', 'Byrdie', 'https://www.byrdie.com'],
  ['Is it bad to use heat tools every day?', 'Daily heat can dry and weaken hair. Always use a protectant and keep tools on the lowest effective setting.', 'American Academy of Dermatology', 'https://www.aad.org'],
  ['How do I care for curly hair?', 'Moisture first: gentle cleansing, generous conditioning, detangling while wet, and leave-in products for definition.', 'NaturallyCurly', 'https://www.naturallycurly.com'],
  ['How do I care for coily / type 4 hair?', 'Wash less often, deep-condition regularly, seal moisture with oils or butters, and use protective styles to retain length.', 'NaturallyCurly', 'https://www.naturallycurly.com'],
  ['What are protective styles?', 'Braids, twists, and locs tuck away your ends and reduce daily manipulation, helping retain length.', 'Healthline', 'https://www.healthline.com'],
  ['How long do braids or knotless styles last?', 'Typically 4–8 weeks. Longer wear risks buildup and tension damage at the hairline.', 'Byrdie', 'https://www.byrdie.com'],
  ['Why is my scalp itchy or flaky?', 'Often dryness or product buildup. Try a gentle clarifying wash — see a dermatologist if it persists; HairSafe does not diagnose.', 'American Academy of Dermatology', 'https://www.aad.org'],
  ['How do I add moisture to dry hair?', 'Layer water-based products first, seal with a cream or oil, and deep-condition weekly.', 'NaturallyCurly', 'https://www.naturallycurly.com'],
  ['What is porosity and why does it matter?', 'Porosity is how easily hair absorbs moisture — it decides whether light or rich products work best for you.', 'Healthline', 'https://www.healthline.com'],
  ['How do I keep colored hair from fading?', 'Use color-safe sulfate-free shampoo, cooler water, and wash 2–3 times a week at most.', 'Byrdie', 'https://www.byrdie.com'],
  ['What should I do before a color or bleach appointment?', 'Arrive with day-old unwashed hair, avoid heavy products that week, and bring reference photos.', 'Allure', 'https://www.allure.com'],
  ['How do I maintain locs between appointments?', 'Cleanse the scalp with diluted shampoo, use light oils, and keep your retwist schedule — usually every 4–6 weeks.', 'Byrdie', 'https://www.byrdie.com'],
  ['How do I make a fade last longer?', 'Fades grow out in 2–3 weeks — protect at night with a durag or silk pillowcase and book line-ups between cuts.', 'GQ', 'https://www.gq.com'],
  ['How do I sleep with curly or textured hair?', 'Use a silk/satin pillowcase or bonnet and pineapple longer hair loosely on top.', 'NaturallyCurly', 'https://www.naturallycurly.com'],
  ['How do I choose the right stylist for my hair?', 'Match their specializations to your hair type and goals — check services, prices, distance, and reviews first.', 'HairSafe', 'https://example.com'],
  ['What should I bring to a first appointment with a new stylist?', 'Reference photos, your hair history (recent color or treatments), and arrive on time in the state your stylist requests.', 'Allure', 'https://www.allure.com'],
].map(([q, a, sourceName, sourceUrl]) => ({ q, a, sourceName, sourceUrl }));

// Targeted tips keyed by hair type / issue for "Recommended Education For You"
export const EDU_ARTICLES = [
  { q: 'How do I stop breakage on heat-styled hair?', a: 'Lower tool temps, add a weekly protein treatment, and never pass the iron over the same section twice.', sourceName: 'Olaplex Blog', sourceUrl: 'https://olaplex.com', hairType: 'type2', issue: 'breakage' },
  { q: 'Why is my type 3 hair thinning at the crown?', a: 'Tension from tight styles and over-manipulation are common culprits — alternate protective styles and see a dermatologist for persistent shedding.', sourceName: 'American Academy of Dermatology', sourceUrl: 'https://www.aad.org', hairType: 'type3', issue: 'thinning' },
  { q: 'How do I fight frizz in humid weather on type 2 hair?', a: 'Seal with a light anti-humectant cream and skip touching hair while it dries.', sourceName: 'NaturallyCurly', sourceUrl: 'https://www.naturallycurly.com', hairType: 'type2', issue: 'dryness-frizz' },
  { q: 'How do I address heat damage on coils?', a: 'Trim damaged ends gradually and use bond-repair treatments while growing out — damage cannot fully be reversed.', sourceName: 'Olaplex Blog', sourceUrl: 'https://olaplex.com', hairType: 'type4', issue: 'heat-damage' },
  { q: 'Best wash routine for straight, easily-greased hair?', a: 'Shampoo every 1–2 days focusing on the scalp; condition mid-lengths to ends only.', sourceName: 'American Academy of Dermatology', sourceUrl: 'https://www.aad.org', hairType: 'type1', issue: 'dryness-frizz' },
  { q: 'How do I keep coily hair moisturized between washes?', a: 'Refresh with a water-based spray each morning and reseal with a light oil on the ends.', sourceName: 'NaturallyCurly', sourceUrl: 'https://www.naturallycurly.com', hairType: 'type4', issue: 'dryness-frizz' },
];

// ---------- Demo users ----------
export const DEMO_CUSTOMER = {
  displayName: 'Demo Customer', email: 'customer@hairsafe.local', zip: '95926', role: 'customer',
};
export const DEMO_STYLIST = {
  displayName: 'Jasmine Ortiz', email: 'jasmine@stylists.hairsafe.local', role: 'stylist',
  stylistProfileId: 'gilded-crown-studio',
};

// ---------- Appointments (demo customer seed) ----------
export const SEED_APPOINTMENTS = [
  { id: 'a1', stylistId: 'gilded-crown-studio', service: 'Silk Press', date: '2026-12-12', time: '10:00', status: 'upcoming', reminder: true, inCalendar: false },
  { id: 'a2', stylistId: 'campus-cuts-by-dre', service: 'Fade', date: '2026-11-24', time: '16:00', status: 'completed', reminder: true, inCalendar: true },
];
