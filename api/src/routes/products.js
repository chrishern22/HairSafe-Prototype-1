// US-04 — product catalog reads (recommendations live under /api/recommendations).
import { Router } from 'express';
import { supabase, requireDb, dbError } from '../lib/supabase.js';

const r = Router();
r.use(requireDb);

// GET /api/products?care_step_id&price_tier&hair_type_id&hair_issue_id
r.get('/', async (req, res) => {
  try {
    const { care_step_id, price_tier, hair_type_id, hair_issue_id } = req.query;
    let q = supabase.from('products')
      .select('product_id, name, brand, price_tier, recommendation_reason, product_url, requires_heat_styling, care_steps(name, sort_order)');
    if (care_step_id) q = q.eq('care_step_id', care_step_id);
    if (price_tier) q = q.eq('price_tier', price_tier);
    const { data, error } = await q;
    if (error) throw error;

    let rows = data || [];
    if (hair_type_id || hair_issue_id) {
      const ids = rows.map((p) => p.product_id);
      const [t, i] = await Promise.all([
        hair_type_id ? supabase.from('product_hair_type').select('product_id').in('product_id', ids).eq('hair_type_id', hair_type_id) : { data: null },
        hair_issue_id ? supabase.from('product_hair_issue').select('product_id').in('product_id', ids).eq('hair_issue_id', hair_issue_id) : { data: null },
      ]);
      const tSet = t.data ? new Set(t.data.map((x) => x.product_id)) : null;
      const iSet = i.data ? new Set(i.data.map((x) => x.product_id)) : null;
      rows = rows.filter((p) =>
        (tSet ? tSet.has(p.product_id) : false) || (iSet ? iSet.has(p.product_id) : false));
    }

    res.json({
      products: rows.map((p) => ({
        id: p.product_id, name: p.name, brand: p.brand, tier: p.price_tier,
        reason: p.recommendation_reason, url: p.product_url,
        requiresHeat: p.requires_heat_styling,
        step: p.care_steps?.name, stepOrder: p.care_steps?.sort_order,
      })),
    });
  } catch (e) { dbError(res, e); }
});

export default r;
