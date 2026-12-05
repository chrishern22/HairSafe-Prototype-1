// US-13 — stylist rating monitor (status check; lock actions are admin-side later).
import { Router } from 'express';
import { supabase, requireDb, dbError } from '../lib/supabase.js';
import { fetchStylists } from '../lib/stylists.js';

const r = Router();
r.use(requireDb);

// GET /api/stylists/monitor — computed status check for every stylist:
// avg < 3.0 ⇒ warned; warned + avg < 3.0 ⇒ locked (reported, not applied).
r.get('/', async (req, res) => {
  try {
    const stylists = await fetchStylists();
    res.json({
      stylists: stylists.map((s) => ({
        id: s.id,
        displayName: s.displayName,
        status: s.status,
        avgRating: Math.round(s.avgRating * 100) / 100,
        reviewCount: s.reviewCount,
        recommendedStatus: s.avgRating > 0 && s.avgRating < 3.0 ? (s.status === 'warned' ? 'locked' : 'warned') : 'active',
      })),
    });
  } catch (e) { dbError(res, e); }
});

export default r;
