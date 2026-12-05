// 15-question quiz (fixed content — US-01) + answer → result derivation.
// No budget or current-product questions, per Level 2 spec.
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

// Goal → recommended specializations (semantic ids).
// Only cataloged specializations — short/loc goals have no dedicated spec in
// the seed catalog, so they fall back to rating-ranked stylists.
export const GOAL_TO_SPECS = {
  sleek: ['silk-press'],
  'defined-curls': ['curly-cut'],
  protective: ['knotless-braids'],
  color: ['balayage-color'],
  short: [],
  locs: [],
};

// Turn raw {q1..q15} answers into { hairType, issues[], heatFreq, preferredSpecs[] }.
export function deriveQuiz(answers) {
  const issues = new Set();
  for (const q of QUIZ_QUESTIONS) {
    const a = answers[q.id];
    if (a == null) continue;
    if (typeof q.map === 'string') continue;
    if (q.map && q.map[a]) issues.add(q.map[a]);
  }
  return {
    answers,
    hairType: { straight: 'type1', wavy: 'type2', curly: 'type3', coily: 'type4' }[answers.q1] || null,
    issues: [...issues],
    heatFreq: answers.q11 || null,
    preferredSpecs: GOAL_TO_SPECS[answers.q15] || [],
  };
}

// Shown when /recommendations is opened without taking the quiz.
export const DEMO_QUIZ = deriveQuiz({
  q1: 'curly', q2: 'medium', q3: 'medium', q4: 'normal', q5: 'some',
  q6: 'sometimes', q7: 'a-little', q8: 'most-days', q9: 'no', q10: 'dryness-frizz',
  q11: 'sometimes', q12: 'few-week', q13: 'occasionally', q14: 'never', q15: 'defined-curls',
});
