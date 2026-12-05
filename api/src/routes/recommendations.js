// US-02 / US-04 / US-05 — hairstyles, top 3 stylists, products per care step.
import { Router } from 'express';
import { supabase, requireDb, dbError } from '../lib/supabase.js';
import { fetchStylists, matchScore } from '../lib/stylists.js';

const r = Router();
r.use(requireDb);

const csv = (v) => (v ? String(v).split(',').filter(Boolean) : []);

// GET /api/recommendations?quiz_result_id=X
//   or ?hair_type_id&heat_styling_frequency&hair_issue_ids=a,b&specialization_ids=a,b
r.get('/', async (req, res) => {
  try {
    let { hair_type_id, heat_styling_frequency, hair_issue_ids, specialization_ids } = req.query;
    let issueIds = csv(hair_issue_ids);
    let specIds = csv(specialization_ids);

    // Resolve from a stored quiz result when provided.
    if (req.query.quiz_result_id) {
      const { data: qr, error } = await supabase
        .from('quiz_results').select('*').eq('quiz_result_id', req.query.quiz_result_id).single();
      if (error || !qr) return res.status(404).json({ message: 'Quiz result not found' });
      const [iss, spec] = await Promise.all([
        supabase.from('quiz_result_issue').select('hair_issue_id').eq('quiz_result_id', qr.quiz_result_id),
        supabase.from('quiz_result_specialization').select('specialization_id').eq('quiz_result_id', qr.quiz_result_id),
      ]);
      hair_type_id = qr.hair_type_id;
      heat_styling_frequency = qr.heat_styling_frequency;
      issueIds = (iss.data || []).map((x) => x.hair_issue_id);
      specIds = (spec.data || []).map((x) => x.specialization_id);
    }

    // Recommended hairstyles = the specializations picked in the quiz.
    let hairstyles = [];
    if (specIds.length) {
      const { data, error } = await supabase
        .from('specializations').select('specialization_id, name, description').in('specialization_id', specIds);
      if (error) throw error;
      hairstyles = (data || []).map((s) => ({ id: s.specialization_id, name: s.name, description: s.description }));
    }

    // Top 3 stylists: specialization + hair-type match, ranked by rating, ≤75 mi.
    const stylists = await fetchStylists();
    const topStylists = stylists
      .filter((s) => s.distanceMiles == null || s.distanceMiles <= 75)
      .map((s) => ({ ...s, score: matchScore(s, { specializationIds: specIds, hairTypeId: hair_type_id }) }))
      .sort((a, b) => b.score - a.score || b.avgRating - a.avgRating || (a.distanceMiles ?? 999) - (b.distanceMiles ?? 999))
      .slice(0, 3);

    // Products: 3 tiers per care step; heat protection only for sometimes/often.
    const includeHeat = heat_styling_frequency === 'sometimes' || heat_styling_frequency === 'often';
    const { data: prows, error: perr } = await supabase
      .from('products')
      .select('product_id, name, brand, price_tier, recommendation_reason, product_url, requires_heat_styling, care_steps(name, sort_order), product_hair_type(hair_type_id), product_hair_issue(hair_issue_id)');
    if (perr) throw perr;

    const shaped = (p) => ({
      id: p.product_id, name: p.name, brand: p.brand, tier: p.price_tier,
      reason: p.recommendation_reason, url: p.product_url,
      step: p.care_steps?.name, stepOrder: p.care_steps?.sort_order,
    });
    const eligible = (prows || []).filter((p) => !p.requires_heat_styling || includeHeat);
    const scoreProduct = (p) =>
      (hair_type_id && (p.product_hair_type || []).some((x) => x.hair_type_id === hair_type_id) ? 2 : 0) +
      (p.product_hair_issue || []).filter((x) => issueIds.includes(x.hair_issue_id)).length;

    const byStep = {};
    for (const p of eligible) {
      const step = p.care_steps?.name;
      if (!step) continue;
      (byStep[step] ||= { order: p.care_steps.sort_order, tiers: {} });
      const tier = byStep[step].tiers[p.price_tier] ||= [];
      tier.push({ p, score: scoreProduct(p) });
    }
    const products = {};
    for (const [step, grp] of Object.entries(byStep)) {
      products[step] = {
        order: grp.order,
        picks: Object.fromEntries(
          ['budget', 'mid_range', 'high_end'].map((tier) => {
            const pool = grp.tiers[tier] || [];
            pool.sort((a, b) => b.score - a.score);
            return [tier, pool.length ? shaped(pool[0].p) : null];
          }),
        ),
      };
    }

    res.json({ hairstyles, topStylists, products, heatProtectionIncluded: includeHeat });
  } catch (e) { dbError(res, e); }
});

export default r;
