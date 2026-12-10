// 15-question quiz (fixed content — US-01, Level 3 order):
// hair type → breakage → heat use → conditioner use → hair falling out,
// then strand/density/shrinkage, concerns, styling habits, style goal.
// No budget or current-product questions. New answers map to the Level 3
// QuizResult columns breakage_level and conditioner_use.
export const QUIZ_QUESTIONS = [
  { id: 'q1', icon: '💇', section: 'Hair type', text: 'When your hair air-dries with no product, what does it look like?', options: [
    ['straight', 'Pin straight, no bend'], ['wavy', 'Loose S-shaped waves'], ['curly', 'Defined ringlets or spirals'], ['coily', 'Tight coils or zig-zag pattern']], map: 'hairType',
    // §4c annotation — pictures on the quiz
    optionImgs: { straight: '/portfolio/silk-press-4.jpg', wavy: '/portfolio/curly-cut-2.jpg', curly: '/portfolio/curly-cut-3.jpg', coily: '/portfolio/curly-cut-1.jpg' } },
  { id: 'q2', icon: '✂️', section: 'Hair type', text: 'How much breakage do you see (snapped hairs, split ends)?', options: [
    ['none', 'None — my ends look healthy'], ['some', 'Some — a few split ends or short pieces'], ['a lot', 'A lot — constant breakage']], map: 'breakageLevel' },
  { id: 'q3', icon: '🔥', section: 'Hair type', text: 'How often do you use heat tools (flat iron, blow dryer, curling wand)?', options: [
    ['never', 'Never'], ['sometimes', 'Sometimes — a few times a month'], ['often', 'Often — weekly or more']], map: 'heatFreq' },
  { id: 'q4', icon: '🧴', section: 'Hair type', text: 'How often do you use conditioner or a leave-in?', options: [
    ['never', 'Never'], ['sometimes', 'Sometimes'], ['often', 'Every wash or nearly']], map: 'conditionerUse' },
  { id: 'q5', icon: '🍂', section: 'Hair type', text: 'Is your hair falling out or thinning?', options: [
    ['no', 'No — shedding looks normal'], ['a-little', 'A little — more strands than usual'], ['noticeable', 'Yes — noticeable shedding or thinner areas']],
    map: { 'a-little': 'thinning', noticeable: 'thinning' } },
  { id: 'q6', icon: '🧵', section: 'Texture', text: 'How thick is a single strand?', options: [['fine','Fine — hard to feel between fingers'],['medium','Medium'],['coarse','Coarse — easy to feel'],['unsure','Not sure']] },
  { id: 'q7', icon: '🌾', section: 'Texture', text: 'How dense is your hair overall?', options: [['low','Thin — scalp shows easily'],['medium','Medium'],['high','Thick — lots of hair'],['unsure','Not sure']] },
  { id: 'q8', icon: '⏱️', section: 'Texture', text: 'After washing, how long does your hair take to dry?', options: [['fast','Very fast'],['normal','Average'],['slow','Takes forever'],['unsure','Not sure']] },
  { id: 'q9', icon: '📏', section: 'Texture', text: 'How much does your hair shrink when it dries?', options: [['none','None'],['some','A little'],['lots','A lot — much shorter than wet']] },
  { id: 'q10', icon: '🌵', section: 'Hair concerns', text: 'How often is your hair dry or frizzy?', options: [['rarely','Rarely'],['sometimes','Sometimes'],['most-days','Most days']], map: { 'most-days': 'dryness-frizz', sometimes: 'dryness-frizz' } },
  { id: 'q11', icon: '⚠️', section: 'Hair concerns', text: 'What is your biggest hair concern right now?', options: [['breakage','Breakage'],['thinning','Thinning / shedding'],['dryness-frizz','Dryness / frizz'],['heat-damage','Heat damage'],['none','None — pretty happy overall']], map: { breakage: 'breakage', thinning: 'thinning', 'dryness-frizz': 'dryness-frizz', 'heat-damage': 'heat-damage' } },
  { id: 'q12', icon: '🚿', section: 'Styling habits', text: 'How often do you wash your hair?', options: [['daily','Daily'],['few-week','2–3 times a week'],['weekly','About once a week'],['less','Less than weekly']] },
  { id: 'q13', icon: '🪮', section: 'Styling habits', text: 'How often do you wear protective styles (braids, twists, wigs)?', options: [['never','Never'],['occasionally','Occasionally'],['often','Often']] },
  { id: 'q14', icon: '🎨', section: 'Styling habits', text: 'When did you last color or chemically treat your hair?', options: [['never','Never'],['past-year','Within the past year'],['regularly','Regularly']] },
  { id: 'q15', icon: '✨', section: 'Styling habits', text: 'Which style goal sounds most like you?', options: [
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

// Turn raw {q1..q15} answers into
// { hairType, issues[], heatFreq, breakageLevel, conditionerUse, preferredSpecs[] }.
export function deriveQuiz(answers) {
  const issues = new Set();
  for (const q of QUIZ_QUESTIONS) {
    const a = answers[q.id];
    if (a == null) continue;
    if (typeof q.map === 'string') continue;
    if (q.map && q.map[a]) issues.add(q.map[a]);
  }
  if (answers.q2 === 'a lot') issues.add('breakage'); // heavy breakage reads as a concern too
  return {
    answers,
    hairType: { straight: 'type1', wavy: 'type2', curly: 'type3', coily: 'type4' }[answers.q1] || null,
    issues: [...issues],
    heatFreq: answers.q3 || null,
    breakageLevel: answers.q2 || null,
    conditionerUse: answers.q4 || null,
    preferredSpecs: GOAL_TO_SPECS[answers.q15] || [],
  };
}

// Shown when /recommendations is opened without taking the quiz.
export const DEMO_QUIZ = deriveQuiz({
  q1: 'curly', q2: 'some', q3: 'sometimes', q4: 'often', q5: 'a-little',
  q6: 'medium', q7: 'medium', q8: 'normal', q9: 'some',
  q10: 'most-days', q11: 'dryness-frizz',
  q12: 'few-week', q13: 'occasionally', q14: 'never', q15: 'defined-curls',
});
