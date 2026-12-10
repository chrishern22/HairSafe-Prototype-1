// US-07 — saved/favorited stylists for logged-in customers.
import { Router } from 'express';
import { supabase, requireDb, dbError } from '../lib/supabase.js';

const r = Router();
r.use(requireDb);

const isUuid = (v) => /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v);

// GET /api/saved-stylists?user_id=[&full=1]
// Default: { stylistIds: [...] }. With full=1, returns complete stylist
// objects for the Saved Stylists list on the Account page (Level 3 §4c #11).
r.get('/', async (req, res) => {
  try {
    if (!isUuid(req.query.user_id || '')) return res.status(400).json({ message: 'user_id query param required' });
    const { data, error } = await supabase
      .from('savedstylist').select('stylist_profile_id, saved_at').eq('user_id', req.query.user_id);
    if (error) throw error;
    const ids = (data || []).map((x) => x.stylist_profile_id);
    if (req.query.full === '1' || req.query.full === 'true') {
      const { fetchStylists } = await import('../lib/stylists.js');
      const order = new Map(ids.map((id, i) => [id, i]));
      const stylists = (await fetchStylists())
        .filter((s) => order.has(s.id))
        .sort((a, b) => order.get(a.id) - order.get(b.id));
      return res.json({ stylistIds: ids, stylists });
    }
    res.json({ stylistIds: ids });
  } catch (e) { dbError(res, e); }
});

// POST /api/saved-stylists — body: { user_id, stylist_profile_id }
r.post('/', async (req, res) => {
  try {
    const b = req.body || {};
    if (!isUuid(b.user_id || '') || !isUuid(b.stylist_profile_id || ''))
      return res.status(400).json({ message: 'user_id and stylist_profile_id (uuids) are required' });
    const { error } = await supabase
      .from('savedstylist')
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
      .from('savedstylist').delete()
      .eq('user_id', user_id).eq('stylist_profile_id', stylist_profile_id);
    if (error) throw error;
    res.json({ saved: false });
  } catch (e) { dbError(res, e); }
});

export default r;
