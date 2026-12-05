// US-07 — saved/favorited stylists for logged-in customers.
import { Router } from 'express';
import { supabase, requireDb, dbError } from '../lib/supabase.js';

const r = Router();
r.use(requireDb);

const isUuid = (v) => /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v);

// GET /api/saved-stylists?user_id= → { stylistIds: [...] }
r.get('/', async (req, res) => {
  try {
    if (!isUuid(req.query.user_id || '')) return res.status(400).json({ message: 'user_id query param required' });
    const { data, error } = await supabase
      .from('saved_stylist').select('stylist_profile_id, saved_at').eq('user_id', req.query.user_id);
    if (error) throw error;
    res.json({ stylistIds: (data || []).map((x) => x.stylist_profile_id) });
  } catch (e) { dbError(res, e); }
});

// POST /api/saved-stylists — body: { user_id, stylist_profile_id }
r.post('/', async (req, res) => {
  try {
    const b = req.body || {};
    if (!isUuid(b.user_id || '') || !isUuid(b.stylist_profile_id || ''))
      return res.status(400).json({ message: 'user_id and stylist_profile_id (uuids) are required' });
    const { error } = await supabase
      .from('saved_stylist')
      .upsert({ user_id: b.user_id, stylist_profile_id: b.stylist_profile_id });
    if (error) throw error;
    res.status(201).json({ saved: true });
  } catch (e) { dbError(res, e); }
});

// DELETE /api/saved-stylists?user_id&stylist_profile_id
r.delete('/', async (req, res) => {
  try {
    const { user_id, stylist_profile_id } = req.query;
    if (!isUuid(user_id || '') || !isUuid(stylist_profile_id || ''))
      return res.status(400).json({ message: 'user_id and stylist_profile_id query params required' });
    const { error } = await supabase
      .from('saved_stylist').delete()
      .eq('user_id', user_id).eq('stylist_profile_id', stylist_profile_id);
    if (error) throw error;
    res.json({ saved: false });
  } catch (e) { dbError(res, e); }
});

export default r;
