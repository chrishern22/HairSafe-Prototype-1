// Static display constants — quiz questions are fixed UI content (there is no
// quiz_questions table); DB rows come from the API via lib/api.js.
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
export const MILE_LIMIT = 75;

const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
export const dayName = (d) => DAY_NAMES[d];

// Semantic quiz ids → DB row names (matched against /api/reference results).
export const SEMANTIC_TO_NAME = {
  hairType: {
    type1: 'Type 1 — Straight', type2: 'Type 2 — Wavy',
    type3: 'Type 3 — Curly', type4: 'Type 4 — Coily',
  },
  issue: {
    breakage: 'breakage', thinning: 'thinning',
    'dryness-frizz': 'dryness/frizz', 'heat-damage': 'heat damage',
  },
  spec: {
    'silk-press': 'Silk Press', 'curly-cut': 'Curly Cut & Shaping',
    'knotless-braids': 'Knotless Braids', 'balayage-color': 'Balayage & Vivid Color',
    'fades-tapers': 'Fades & Tapers', 'loc-maintenance': 'Loc Maintenance',
  },
};

export const specName = (id) => SPECIALIZATIONS.find((s) => s.id === id)?.name || id;
