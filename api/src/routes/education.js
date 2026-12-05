// US-06 — Top 20 hair-care Q&A + targeted education tips.
import { Router } from 'express';
import { supabase, requireDb, dbError } from '../lib/supabase.js';

const r = Router();
r.use(requireDb);

// GET /api/education?top20=1|targeted=1&hair_type_id&hair_issue_ids=a,b
r.get('/', async (req, res) => {
  try {
    const { top20, targeted, hair_type_id, hair_issue_ids } = req.query;
    let q = supabase.from('education_articles')
      .select('article_id, question, answer, source_name, source_url, is_top_20, hair_type_id, hair_issue_id')
      .order('question', { ascending: true });

    if (targeted === '1' || targeted === 'true') q = q.eq('is_top_20', false);
    else if (top20 !== '0' && top20 !== 'false') q = q.eq('is_top_20', true);
    if (hair_type_id) q = q.eq('hair_type_id', hair_type_id);
    if (hair_issue_ids) q = q.in('hair_issue_id', String(hair_issue_ids).split(','));

    const { data, error } = await q;
    if (error) throw error;
    res.json({
      articles: (data || []).map((a) => ({
        id: a.article_id, q: a.question, a: a.answer,
        sourceName: a.source_name, sourceUrl: a.source_url,
        isTop20: a.is_top_20, hairTypeId: a.hair_type_id, hairIssueId: a.hair_issue_id,
      })),
    });
  } catch (e) { dbError(res, e); }
});

export default r;
