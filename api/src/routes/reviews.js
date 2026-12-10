// US-12 — leave a review (stars + comment + optional photo URL / appointment link).
import { Router } from 'express';
import { supabase, requireDb, dbError } from '../lib/supabase.js';

const r = Router();
r.use(requireDb);

const isUuid = (v) => /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v);

// GET /api/reviews?stylistId= — public read of a stylist's reviews.
r.get('/', async (req, res) => {
  try {
    if (!isUuid(req.query.stylistId || '')) return res.status(400).json({ message: 'stylistId query param required' });
    const { data, error } = await supabase
      .from('review')
      .select('review_id, star_rating, comment, created_at, User(display_name), reviewphoto(image_url)')
      .eq('stylist_profile_id', req.query.stylistId)
      .order('created_at', { ascending: false });
    if (error) throw error;
    res.json({
      reviews: (data || []).map((rv) => ({
        id: rv.review_id,
        author: rv.User?.display_name || 'Anonymous User',
        anonymous: !rv.User,
        rating: rv.star_rating,
        comment: rv.comment,
        createdAt: rv.created_at?.slice(0, 10),
        photos: (rv.reviewphoto || []).map((x) => x.image_url),
      })),
    });
  } catch (e) { dbError(res, e); }
});

// POST /api/reviews — body: { stylist_profile_id, star_rating 1-5, comment,
//   user_id?, appointment_id?, photo_urls?[] }
r.post('/', async (req, res) => {
  try {
    const b = req.body || {};
    const errors = [];
    if (!isUuid(b.stylist_profile_id || '')) errors.push('stylist_profile_id must be a valid uuid');
    if (!Number.isInteger(b.star_rating) || b.star_rating < 1 || b.star_rating > 5)
      errors.push('star_rating must be an integer 1–5');
    if (typeof b.comment !== 'string' || b.comment.trim().length < 10)
      errors.push('comment must be at least 10 characters');
    if (b.user_id && !isUuid(b.user_id)) errors.push('user_id must be a valid uuid');
    if (b.appointment_id && !isUuid(b.appointment_id)) errors.push('appointment_id must be a valid uuid');
    if (b.photo_urls && (!Array.isArray(b.photo_urls) || b.photo_urls.some((u) => !/^https?:\/\//.test(u))))
      errors.push('photo_urls must be an array of http(s) URLs');
    if (errors.length) return res.status(400).json({ message: 'Invalid review', errors });

    const { data: st, error: se } = await supabase
      .from('stylistprofile').select('stylist_profile_id').eq('stylist_profile_id', b.stylist_profile_id).single();
    if (se || !st) return res.status(404).json({ message: 'Stylist not found' });

    const { data: row, error } = await supabase
      .from('review')
      .insert({
        stylist_profile_id: b.stylist_profile_id,
        star_rating: b.star_rating,
        comment: b.comment.trim(),
        user_id: b.user_id || null,
        appointment_id: b.appointment_id || null,
      })
      .select()
      .single();
    if (error) throw error;

    if (b.photo_urls?.length) {
      await supabase.from('reviewphoto')
        .insert(b.photo_urls.map((u) => ({ review_id: row.review_id, image_url: u })));
    }

    res.status(201).json({
      review: {
        id: row.review_id, stylistId: row.stylist_profile_id,
        rating: row.star_rating, comment: row.comment,
        createdAt: row.created_at?.slice(0, 10),
      },
    });
  } catch (e) { dbError(res, e); }
});


// DELETE /api/reviews/:id — remove a review (also used by tests/smoke.sh to
// clean up its row so repeated runs don't pollute the demo data).
r.delete('/:id', async (req, res) => {
  try {
    if (!isUuid(req.params.id)) return res.status(400).json({ message: 'id must be a valid uuid' });
    const { data, error } = await supabase
      .from('review').delete().eq('review_id', req.params.id).select('review_id');
    if (error) throw error;
    if (!data?.length) return res.status(404).json({ message: 'Review not found' });
    res.json({ deleted: true, id: req.params.id });
  } catch (e) { dbError(res, e); }
});

export default r;
