// Level 2 mock data for API stubs — mirrors db/02_seed.sql and client mock.
// Removed once Supabase wiring lands (backend task).

export const hairTypes = [
  { id: 'type1', name: 'Type 1 — Straight' },
  { id: 'type2', name: 'Type 2 — Wavy' },
  { id: 'type3', name: 'Type 3 — Curly' },
  { id: 'type4', name: 'Type 4 — Coily' },
];

export const hairIssues = [
  { id: 'breakage', name: 'breakage' },
  { id: 'thinning', name: 'thinning' },
  { id: 'dryness-frizz', name: 'dryness/frizz' },
  { id: 'heat-damage', name: 'heat damage' },
];

export const specializations = [
  { id: 'silk-press', name: 'Silk Press' },
  { id: 'curly-cut', name: 'Curly Cut & Shaping' },
  { id: 'knotless-braids', name: 'Knotless Braids' },
  { id: 'balayage-color', name: 'Balayage & Vivid Color' },
  { id: 'fades-tapers', name: 'Fades & Tapers' },
  { id: 'loc-maintenance', name: 'Loc Maintenance' },
];

export const careSteps = [
  { id: 'cleaning', name: 'cleaning', sortOrder: 1 },
  { id: 'conditioning', name: 'conditioning', sortOrder: 2 },
  { id: 'styling', name: 'styling', sortOrder: 3 },
  { id: 'heat-protection', name: 'heat protection', sortOrder: 4 },
];

export const stylists = [
  {
    id: 'gilded-crown-studio',
    displayName: 'Gilded Crown Studio — Jasmine Ortiz',
    bio: 'Curl and coil specialist. Silk presses, twist-outs, and natural hair care.',
    licenseNumber: 'CA-COS-884920',
    city: 'Chico', zip: '95928', latitude: 39.7285, longitude: -121.8375, distanceMiles: 2.1,
    status: 'active',
    specializations: ['silk-press', 'curly-cut'],
    hairTypes: ['type3', 'type4'],
    services: [
      { name: 'Silk Press', description: 'Shampoo, blowout, and press on natural hair.', price: 85 },
      { name: 'Twist-Out', description: 'Two-strand twist set and take-down.', price: 65 },
      { name: 'Trim & Shape', description: 'Dry trim and curl shaping.', price: 40 },
    ],
    availability: [
      { dayOfWeek: 2, startTime: '09:00', endTime: '17:00' }, { dayOfWeek: 3, startTime: '09:00', endTime: '17:00' },
      { dayOfWeek: 4, startTime: '09:00', endTime: '17:00' }, { dayOfWeek: 6, startTime: '10:00', endTime: '15:00' },
    ],
    bookingUrl: 'https://example.com/book/gilded-crown-studio',
    averageRating: 4.5, reviewCount: 2,
  },
  {
    id: 'campus-cuts-by-dre',
    displayName: 'Campus Cuts by Dre',
    bio: 'Fades, tapers, and loc maintenance a short walk from CSU Chico.',
    licenseNumber: 'CA-COS-771205',
    city: 'Chico', zip: '95926', latitude: 39.7306, longitude: -121.8469, distanceMiles: 0.8,
    status: 'active',
    specializations: ['fades-tapers', 'loc-maintenance'],
    hairTypes: ['type4'],
    services: [
      { name: 'Fade', description: 'Skin or shadow fade with razor finish.', price: 30 },
      { name: 'Loc Retwist', description: 'Wash, retwist, and style.', price: 60 },
      { name: 'Line-Up', description: 'Edges and neckline cleanup.', price: 15 },
    ],
    availability: [
      { dayOfWeek: 1, startTime: '12:00', endTime: '19:00' }, { dayOfWeek: 2, startTime: '12:00', endTime: '19:00' },
      { dayOfWeek: 3, startTime: '12:00', endTime: '19:00' }, { dayOfWeek: 4, startTime: '12:00', endTime: '19:00' },
      { dayOfWeek: 5, startTime: '12:00', endTime: '19:00' },
    ],
    bookingUrl: 'https://example.com/book/campus-cuts-by-dre',
    averageRating: 5.0, reviewCount: 1,
  },
  {
    id: 'the-gilt-comb',
    displayName: 'The Gilt Comb — Maria Soto',
    bio: 'Braids and protective styles: box braids, knotless, cornrows.',
    licenseNumber: 'CA-COS-902114',
    city: 'Chico', zip: '95926', latitude: 39.7401, longitude: -121.8621, distanceMiles: 3.4,
    status: 'warned',
    specializations: ['knotless-braids'],
    hairTypes: ['type3', 'type4'],
    services: [
      { name: 'Knotless Braids', description: 'Mid-back knotless box braids.', price: 180 },
      { name: 'Cornrows', description: 'Straight-back or design cornrows.', price: 70 },
      { name: 'Kids Braids', description: 'Ages 4–12, simple braided styles.', price: 60 },
    ],
    availability: [
      { dayOfWeek: 2, startTime: '08:00', endTime: '16:00' }, { dayOfWeek: 4, startTime: '08:00', endTime: '16:00' },
      { dayOfWeek: 6, startTime: '08:00', endTime: '16:00' },
    ],
    bookingUrl: 'https://example.com/book/the-gilt-comb',
    averageRating: 3.0, reviewCount: 1,
  },
  {
    id: 'feather-river-styles',
    displayName: 'Feather River Styles — Kayla Nguyen',
    bio: 'Colorist focused on blonding, balayage, and vivid color.',
    licenseNumber: 'CA-COS-648320',
    city: 'Oroville', zip: '95965', latitude: 39.5138, longitude: -121.5564, distanceMiles: 24,
    status: 'active',
    specializations: ['balayage-color', 'curly-cut'],
    hairTypes: ['type1', 'type2', 'type3'],
    services: [
      { name: 'Full Balayage', description: 'Hand-painted highlights, gloss included.', price: 160 },
      { name: 'Partial Highlight', description: 'Face-framing and crown foils.', price: 110 },
      { name: 'Gloss / Toner', description: 'Refresh tone and shine.', price: 45 },
    ],
    availability: [
      { dayOfWeek: 3, startTime: '10:00', endTime: '18:00' }, { dayOfWeek: 4, startTime: '10:00', endTime: '18:00' },
      { dayOfWeek: 5, startTime: '10:00', endTime: '18:00' }, { dayOfWeek: 6, startTime: '09:00', endTime: '14:00' },
    ],
    bookingUrl: 'https://example.com/book/feather-river-styles',
    averageRating: 5.0, reviewCount: 1,
  },
  {
    id: 'capital-curls',
    displayName: 'Capital Curls — Tiana Brooks',
    bio: 'Curly color and cutting studio in Midtown Sacramento.',
    licenseNumber: 'CA-COS-315577',
    city: 'Sacramento', zip: '95814', latitude: 38.5816, longitude: -121.4944, distanceMiles: 90,
    status: 'active',
    specializations: ['curly-cut', 'balayage-color'],
    hairTypes: ['type2', 'type3'],
    services: [
      { name: 'Curly Cut & Shaping', description: 'Dry curly cut with shape-up.', price: 95 },
      { name: 'Balayage on Curls', description: 'Curl-friendly painted dimension.', price: 175 },
      { name: 'Deep Conditioning Add-On', description: 'Steam treatment with cut.', price: 25 },
    ],
    availability: [
      { dayOfWeek: 2, startTime: '09:00', endTime: '17:00' }, { dayOfWeek: 3, startTime: '09:00', endTime: '17:00' },
      { dayOfWeek: 4, startTime: '09:00', endTime: '17:00' }, { dayOfWeek: 5, startTime: '09:00', endTime: '17:00' },
    ],
    bookingUrl: 'https://example.com/book/capital-curls',
    averageRating: 0, reviewCount: 0,
  },
];

export const reviews = [
  { id: 'r1', stylistId: 'campus-cuts-by-dre', author: 'Demo Customer', starRating: 5, comment: "Sharpest fade I've had — quick, clean, and close to campus.", createdAt: '2026-11-20', photoUrls: ['https://placehold.co/400x300/141414/D4AF37?text=Customer+result+1'] },
  { id: 'r2', stylistId: 'gilded-crown-studio', author: 'Demo Customer', starRating: 5, comment: 'Jasmine understood my curls immediately. The silk press lasted two weeks.', createdAt: '2026-11-12', photoUrls: ['https://placehold.co/400x300/141414/D4AF37?text=Customer+result+2'] },
  { id: 'r3', stylistId: 'gilded-crown-studio', author: 'Anonymous User', starRating: 4, comment: 'Lovely studio and gentle on my edges.', createdAt: '2026-10-30', photoUrls: [] },
  { id: 'r4', stylistId: 'the-gilt-comb', author: 'Anonymous User', starRating: 3, comment: 'Braids looked great but the appointment ran long.', createdAt: '2026-10-22', photoUrls: [] },
  { id: 'r5', stylistId: 'feather-river-styles', author: 'Demo Customer', starRating: 5, comment: 'Kayla fixed my box-dye disaster. Worth the drive to Oroville.', createdAt: '2026-11-05', photoUrls: ['https://placehold.co/400x300/141414/D4AF37?text=Customer+result+3', 'https://placehold.co/400x300/141414/D4AF37?text=Customer+result+4'] },
];

export const products = [
  { id: 'p1', careStep: 'cleaning', priceTier: 'budget', name: 'Curl & Shine Shampoo', brand: 'SheaMoisture', recommendationReason: 'Gentle sulfate-free cleanse that keeps natural oils — ideal for textured hair on a student budget.', productUrl: 'https://www.sheamoisture.com', hairTypes: ['type3','type4'], hairIssues: ['dryness-frizz'], requiresHeatStyling: false },
  { id: 'p2', careStep: 'cleaning', priceTier: 'mid_range', name: 'Honey Hydration Shampoo', brand: 'Design Essentials', recommendationReason: 'Aloe and honey add moisture while cleansing — good for dry or frizz-prone hair.', productUrl: 'https://designessentials.com', hairTypes: ['type2','type3'], hairIssues: ['dryness-frizz'], requiresHeatStyling: false },
  { id: 'p3', careStep: 'cleaning', priceTier: 'high_end', name: 'Wash & Scrub Detox', brand: 'Curlsmith', recommendationReason: 'Detoxifying wash that removes buildup without stripping.', productUrl: 'https://curlsmith.com', hairTypes: ['type3','type4'], hairIssues: [], requiresHeatStyling: false },
  { id: 'p4', careStep: 'conditioning', priceTier: 'budget', name: 'Rosemary Mint Conditioner', brand: 'Mielle', recommendationReason: 'Strengthening conditioner aimed at breakage and shedding.', productUrl: 'https://mielleorganics.com', hairTypes: ['type4'], hairIssues: ['breakage','thinning'], requiresHeatStyling: false },
  { id: 'p5', careStep: 'conditioning', priceTier: 'mid_range', name: 'Babassu Deep Conditioner', brand: 'Mielle', recommendationReason: 'Protein-moisture balance weekly treatment for breakage-prone hair.', productUrl: 'https://mielleorganics.com', hairTypes: ['type3','type4'], hairIssues: ['breakage'], requiresHeatStyling: false },
  { id: 'p6', careStep: 'conditioning', priceTier: 'high_end', name: 'No.5 Bond Maintenance Conditioner', brand: 'Olaplex', recommendationReason: 'Bond-repair formula for chemically or heat-damaged hair.', productUrl: 'https://olaplex.com', hairTypes: ['type2','type3'], hairIssues: ['heat-damage','breakage'], requiresHeatStyling: false },
  { id: 'p7', careStep: 'styling', priceTier: 'budget', name: 'Pineapple Leave-In', brand: 'Mielle', recommendationReason: 'Lightweight leave-in keeping coils soft without buildup.', productUrl: 'https://mielleorganics.com', hairTypes: ['type3','type4'], hairIssues: ['dryness-frizz'], requiresHeatStyling: false },
  { id: 'p8', careStep: 'styling', priceTier: 'mid_range', name: 'Curl Defining Cream', brand: 'SheaMoisture', recommendationReason: 'Curl-enhancing cream — defines without crunch.', productUrl: 'https://www.sheamoisture.com', hairTypes: ['type2','type3'], hairIssues: ['dryness-frizz'], requiresHeatStyling: false },
  { id: 'p9', careStep: 'styling', priceTier: 'high_end', name: 'Curl Defining Styling Soufflé', brand: 'Curlsmith', recommendationReason: 'High-definition gel-cream — premium frizz control.', productUrl: 'https://curlsmith.com', hairTypes: ['type3','type4'], hairIssues: ['dryness-frizz'], requiresHeatStyling: false },
  { id: 'p10', careStep: 'heat protection', priceTier: 'budget', name: 'Heat Shield Spray', brand: 'TRESemmé', recommendationReason: 'Affordable heat protection up to 450°F for occasional styling.', productUrl: 'https://www.tresemme.com', hairTypes: ['type1','type2'], hairIssues: ['heat-damage'], requiresHeatStyling: true },
  { id: 'p11', careStep: 'heat protection', priceTier: 'mid_range', name: 'Blowout Primer', brand: 'Design Essentials', recommendationReason: 'Protects through blowouts and silk presses with slip for detangling.', productUrl: 'https://designessentials.com', hairTypes: ['type3','type4'], hairIssues: ['heat-damage'], requiresHeatStyling: true },
  { id: 'p12', careStep: 'heat protection', priceTier: 'high_end', name: 'No.9 Bond Protector Serum', brand: 'Olaplex', recommendationReason: 'Bond-building heat shield for frequent stylers.', productUrl: 'https://olaplex.com', hairTypes: ['type1','type2'], hairIssues: ['heat-damage'], requiresHeatStyling: true },
];

export const educationArticles = [
  { id: 'e1', question: 'How often should I wash my hair?', answer: 'Depends on hair type — straight/fine often 1–2 days; curly/coily once a week or less.', sourceName: 'American Academy of Dermatology', sourceUrl: 'https://www.aad.org', isTop20: true, hairTypeId: null, hairIssueId: null },
  { id: 'e2', question: 'How do I reduce frizz?', answer: 'Hydrating conditioner, no brushing dry curls, microfiber towel drying.', sourceName: 'American Academy of Dermatology', sourceUrl: 'https://www.aad.org', isTop20: true, hairTypeId: null, hairIssueId: 'dryness-frizz' },
  { id: 'e3', question: 'What causes hair breakage?', answer: 'Heat, tight styles, chemical processing, rough detangling.', sourceName: 'Healthline', sourceUrl: 'https://www.healthline.com', isTop20: true, hairTypeId: null, hairIssueId: 'breakage' },
  { id: 'e4', question: 'How do I care for curly hair?', answer: 'Gentle cleansing, generous conditioning, wet detangling, leave-ins.', sourceName: 'NaturallyCurly', sourceUrl: 'https://www.naturallycurly.com', isTop20: true, hairTypeId: 'type3', hairIssueId: null },
  { id: 'e5', question: 'How do I care for coily / type 4 hair?', answer: 'Wash less, deep-condition, seal moisture, protective styles.', sourceName: 'NaturallyCurly', sourceUrl: 'https://www.naturallycurly.com', isTop20: true, hairTypeId: 'type4', hairIssueId: null },
  { id: 'e6', question: 'Is daily heat styling bad?', answer: 'Yes — always use protectant and the lowest effective setting.', sourceName: 'American Academy of Dermatology', sourceUrl: 'https://www.aad.org', isTop20: true, hairTypeId: null, hairIssueId: 'heat-damage' },
];
