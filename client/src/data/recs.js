// Quiz → recommendations derivation + stylist ranking (mock, Prototype 2).
import { QUIZ_QUESTIONS, GOAL_TO_SPECS, STYLISTS, PRODUCTS, EDU_ARTICLES, inArea, avgRating, stylistReviews } from './mock.js';

// Turn raw {q1..q15} answers into { hairType, issues[], heatFreq, styleGoal, preferredSpecs[] }
export function deriveQuiz(answers) {
  const issues = new Set();
  let styleGoal = null;
  for (const q of QUIZ_QUESTIONS) {
    const a = answers[q.id];
    if (a == null) continue;
    if (typeof q.map === 'string') continue;           // hairType/heatFreq/styleGoal handled below
    if (q.map && q.map[a]) issues.add(q.map[a]);
  }
  return {
    answers,
    hairType: { straight: 'type1', wavy: 'type2', curly: 'type3', coily: 'type4' }[answers.q1] || null,
    issues: [...issues],
    heatFreq: answers.q11 || null,
    styleGoal,
    preferredSpecs: GOAL_TO_SPECS[answers.q15] || [],
  };
}

// Shown when /recommendations is opened without taking the quiz.
export const DEMO_QUIZ = deriveQuiz({
  q1: 'curly', q2: 'medium', q3: 'medium', q4: 'normal', q5: 'some',
  q6: 'sometimes', q7: 'a-little', q8: 'most-days', q9: 'no', q10: 'dryness-frizz',
  q11: 'sometimes', q12: 'few-week', q13: 'occasionally', q14: 'never', q15: 'defined-curls',
});

// Score: specialization overlap (2 pts) + hair type match (3 pts), then avg rating.
export function rankStylists(derived, { onlyInArea = true } = {}) {
  return STYLISTS
    .filter((s) => s.status !== 'locked')
    .filter((s) => (onlyInArea ? inArea(s) : true))
    .map((s) => {
      let score = 0;
      if (derived) {
        score += s.specializations.filter((x) => derived.preferredSpecs.includes(x)).length * 2;
        if (derived.hairType && s.hairTypes.includes(derived.hairType)) score += 3;
      }
      return { ...s, score, rating: avgRating(s.id), reviewCount: stylistReviews(s.id).length };
    })
    .sort((a, b) => b.score - a.score || b.rating - a.rating || a.distanceMiles - b.distanceMiles);
}

// One product per tier per step, preferring matches to hair type / issues.
export function recommendedProducts(derived) {
  const steps = ['cleaning', 'conditioning', 'styling'];
  if (derived.heatFreq === 'sometimes' || derived.heatFreq === 'often') steps.push('heat protection');
  const out = {};
  for (const step of steps) {
    out[step] = ['budget', 'mid_range', 'high_end'].map((tier) => {
      const pool = PRODUCTS.filter((p) => p.step === step && p.tier === tier);
      return (
        pool.find((p) => p.hairTypes.includes(derived.hairType) && p.issues.some((i) => derived.issues.includes(i))) ||
        pool.find((p) => p.hairTypes.includes(derived.hairType) || p.issues.some((i) => derived.issues.includes(i))) ||
        pool[0]
      );
    });
  }
  return out;
}

export function recommendedArticles(derived) {
  return EDU_ARTICLES.filter(
    (a) => a.hairType === derived.hairType || derived.issues.includes(a.issue),
  );
}
