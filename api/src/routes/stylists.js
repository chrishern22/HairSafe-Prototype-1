// US-02 / US-03 / US-07 — stylist directory, matching, and profile detail.
import { Router } from 'express';
import { supabase, requireDb, dbError } from '../lib/supabase.js';
import { fetchStylists, matchScore, MILE_LIMIT } from '../lib/stylists.js';

const r = Router();
r.use(requireDb);

const csv = (v) => (v ? String(v).split(',').filter(Boolean) : []);

// GET /api/stylists?mode=all|top3&maxDistance&minPrice&maxPrice&city&dayOfWeek
//                  &hair_type_id&specialization_ids=a,b&minRating
//                  &q=<name search>&specialization=<id or name>   (Level 3 US-03/US-14)
r.get('/', async (req, res) => {
  try {
    const {
      mode = 'all', maxDistance = MILE_LIMIT, minPrice, maxPrice, city,
      dayOfWeek, hair_type_id, specialization_ids, minRating, q, specialization,
    } = req.query;

    const all = await fetchStylists();
    const inRange = all.filter((s) => s.distanceMiles == null || s.distanceMiles <= MILE_LIMIT);

    // Name search matches display_name; specialty filter accepts a
    // specialization id or name and also matches the stylist's custom
    // "Other" specialization text.
    const term = (q || '').trim().toLowerCase();
    const specTerm = (specialization || '').trim().toLowerCase();
    let list = inRange.filter((s) => {
      if (term && !s.displayName.toLowerCase().includes(term)) return false;
      if (specTerm) {
        const hit =
          s.specializations.some((x) => x.id === specialization || x.name.toLowerCase() === specTerm) ||
          (s.otherSpecialization || '').toLowerCase() === specTerm;
        if (!hit) return false;
      }
      if (s.distanceMiles != null && s.distanceMiles > Number(maxDistance)) return false;
      if (city && s.city.toLowerCase() !== String(city).toLowerCase()) return false;
      if (minPrice && Math.min(...s.services.map((x) => x.price)) < Number(minPrice)) return false;
      if (maxPrice && Math.min(...s.services.map((x) => x.price)) > Number(maxPrice)) return false;
      if (dayOfWeek != null && dayOfWeek !== '' && !s.availability.some((a) => a.day === Number(dayOfWeek))) return false;
      if (minRating && s.avgRating < Number(minRating)) return false;
      return true;
    });

    const specIds = csv(specialization_ids);
    const matched = Boolean(hair_type_id || specIds.length);
    list = list
      .map((s) => ({ ...s, score: matchScore(s, { specializationIds: specIds, hairTypeId: hair_type_id }) }))
      .sort((a, b) => b.score - a.score || b.avgRating - a.avgRating || (a.distanceMiles ?? 999) - (b.distanceMiles ?? 999));

    if (mode === 'top3') list = list.slice(0, 3);

    res.json({
      stylists: list,
      meta: {
        count: list.length,
        matched,
        maxDistanceMiles: Number(maxDistance),
        excludedOutOfRange: all.length - inRange.length,
      },
    });
  } catch (e) { dbError(res, e); }
});

// GET /api/stylists/:id — full profile incl. portfolio grouped by specialization.
r.get('/:id', async (req, res) => {
  try {
    const stylists = await fetchStylists();
    const stylist = stylists.find((s) => s.id === req.params.id);
    if (!stylist) return res.status(404).json({ message: 'Stylist not found' });

    const [photos, reviews] = await Promise.all([
      supabase.from('portfoliophoto')
        .select('image_url, uploaded_at, specialization(specialization_id, name)')
        .eq('stylist_profile_id', stylist.id)
        .order('uploaded_at'),
      supabase.from('review')
        .select('review_id, star_rating, comment, created_at, User(display_name), reviewphoto(image_url)')
        .eq('stylist_profile_id', stylist.id)
        .order('created_at', { ascending: false }),
    ]);
    if (photos.error) throw photos.error;
    if (reviews.error) throw reviews.error;

    // Portfolio grouped by specialization: { specialization, photos:[urls] }
    const grouped = {};
    for (const p of photos.data || []) {
      const spec = p.specializations;
      if (!spec) continue;
      (grouped[spec.specialization_id] ||= { specialization: spec, photos: [] }).photos.push(p.image_url);
    }

    res.json({
      ...stylist,
      portfolio: Object.values(grouped),
      reviews: (reviews.data || []).map((rv) => ({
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

// PATCH /api/stylists/:id — stylist edits own profile (US-11). Portfolio photo
// upload is a separate stub until Supabase Storage is wired.
r.patch('/:id', async (req, res) => {
  try {
    const b = req.body || {};
    if (!b.displayName?.trim()) return res.status(400).json({ message: 'displayName is required' });
    if (!/^CA-COS-\d{6}$/.test(b.licenseNumber || ''))
      return res.status(400).json({ message: 'licenseNumber required (format: CA-COS-123456)' });
    if (b.bookingUrl && !/^https?:\/\/.+\..+/.test(b.bookingUrl))
      return res.status(400).json({ message: 'bookingUrl must be a valid http(s) URL' });

    const { error } = await supabase.from('stylistprofile').update({
      display_name: b.displayName.trim(),
      bio: b.bio ?? null,
      license_number: b.licenseNumber.trim(),
      city: b.city,
      zip_code: b.zip,
      booking_url: b.bookingUrl,
      other_specialization: b.otherSpecialization?.trim() || null,  // US-11 "Other" spec
      photo_url: b.photoUrl || undefined,
    }).eq('stylist_profile_id', req.params.id);
    if (error) throw error;

    if (Array.isArray(b.services)) {
      await supabase.from('service').delete().eq('stylist_profile_id', req.params.id);
      const rows = b.services
        .filter((s) => s.name?.trim() && Number(s.price) > 0)
        .map((s) => ({ stylist_profile_id: req.params.id, name: s.name.trim(), description: s.description || '', price: Number(s.price) }));
      if (rows.length) {
        const { error: e2 } = await supabase.from('service').insert(rows);
        if (e2) throw e2;
      }
    }
    if (Array.isArray(b.availability)) {
      await supabase.from('availability').delete().eq('stylist_profile_id', req.params.id);
      const rows = b.availability.map((a) => ({
        stylist_profile_id: req.params.id, day_of_week: a.day, start_time: a.start, end_time: a.end,
      }));
      if (rows.length) {
        const { error: e2 } = await supabase.from('availability').insert(rows);
        if (e2) throw e2;
      }
    }
    if (Array.isArray(b.specializationIds)) {
      await supabase.from('stylistspecialization').delete().eq('stylist_profile_id', req.params.id);
      const rows = b.specializationIds.map((id) => ({ stylist_profile_id: req.params.id, specialization_id: id }));
      if (rows.length) {
        const { error: e2 } = await supabase.from('stylistspecialization').insert(rows);
        if (e2) throw e2;
      }
    }
    if (Array.isArray(b.hairTypeIds)) {
      await supabase.from('stylisthairtype').delete().eq('stylist_profile_id', req.params.id);
      const rows = b.hairTypeIds.map((id) => ({ stylist_profile_id: req.params.id, hair_type_id: id }));
      if (rows.length) {
        const { error: e2 } = await supabase.from('stylisthairtype').insert(rows);
        if (e2) throw e2;
      }
    }

    res.json({ updated: true, id: req.params.id });
  } catch (e) { dbError(res, e); }
});

// POST /api/stylists/:id/portfolio — STUB until Supabase Storage is wired.
r.post('/:id/portfolio', (req, res) =>
  res.status(501).json({ message: 'Portfolio photo upload not implemented — pending Supabase Storage wiring (US-11).' }));

export default r;
