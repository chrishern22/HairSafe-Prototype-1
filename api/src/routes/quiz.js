// US-01 — save quiz results. Quiz question content lives in the client;
// this endpoint persists the derived result + junction rows.
import { Router } from 'express';
import { supabase, requireDb, dbError } from '../lib/supabase.js';

const r = Router();
r.use(requireDb);

const HEAT = ['never', 'sometimes', 'often'];
const BREAKAGE = ['none', 'some', 'a lot'];     // Level 3 US-01
const CONDITIONER = ['never', 'sometimes', 'often'];
const isUuid = (v) => /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v);

// POST /api/quiz-results
// body: { user_id, answers{q1..q15}, hair_type_id, heat_styling_frequency,
//         hair_issue_ids[], specialization_ids[] }
r.post('/', async (req, res) => {
  try {
    const b = req.body || {};
    const errors = [];
    if (!isUuid(b.user_id || '')) errors.push('user_id must be a valid user uuid');
    if (!b.answers || typeof b.answers !== 'object') errors.push('answers object is required');
    else {
      const missing = Array.from({ length: 15 }, (_, i) => `q${i + 1}`).filter((k) => b.answers[k] == null);
      if (missing.length) errors.push(`answers missing ${missing.length} question(s): ${missing.join(', ')}`);
    }
    if (!isUuid(b.hair_type_id || '')) errors.push('hair_type_id must be a valid uuid');
    if (!HEAT.includes(b.heat_styling_frequency))
      errors.push(`heat_styling_frequency must be one of ${HEAT.join(', ')}`);
    if (b.breakage_level != null && !BREAKAGE.includes(b.breakage_level))
      errors.push(`breakage_level must be one of ${BREAKAGE.join(', ')}`);
    if (b.conditioner_use != null && !CONDITIONER.includes(b.conditioner_use))
      errors.push(`conditioner_use must be one of ${CONDITIONER.join(', ')}`);
    if (errors.length) return res.status(400).json({ message: 'Invalid quiz result', errors });

    const { data: user, error: ue } = await supabase
      .from('User').select('user_id').eq('user_id', b.user_id).single();
    if (ue || !user) return res.status(404).json({ message: 'User not found' });

    const { data: row, error } = await supabase
      .from('quizresult')
      .insert({
        user_id: b.user_id,
        hair_type_id: b.hair_type_id,
        heat_styling_frequency: b.heat_styling_frequency,
        breakage_level: b.breakage_level || null,
        conditioner_use: b.conditioner_use || null,
        answers: b.answers,
      })
      .select()
      .single();
    if (error) throw error;

    const issueRows = (b.hair_issue_ids || []).map((id) => ({ quiz_result_id: row.quiz_result_id, hair_issue_id: id }));
    const specRows = (b.specialization_ids || []).map((id) => ({ quiz_result_id: row.quiz_result_id, specialization_id: id }));
    if (issueRows.length) await supabase.from('quizresultissue').insert(issueRows);
    if (specRows.length) await supabase.from('quizresultspecialization').insert(specRows);

    res.status(201).json({ quizResult: { id: row.quiz_result_id, takenAt: row.taken_at } });
  } catch (e) { dbError(res, e); }
});

// GET /api/quiz-results/latest?user_id= — most recent result for a user.
r.get('/latest', async (req, res) => {
  try {
    if (!isUuid(req.query.user_id || '')) return res.status(400).json({ message: 'user_id query param required' });
    const { data, error } = await supabase
      .from('quizresult').select('*')
      .eq('user_id', req.query.user_id)
      .order('taken_at', { ascending: false }).limit(1);
    if (error) throw error;
    if (!data?.length) return res.status(404).json({ message: 'No quiz result for user' });
    res.json({ quizResult: data[0] });
  } catch (e) { dbError(res, e); }
});

export default r;
