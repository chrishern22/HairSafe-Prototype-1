import { Router } from 'express';
import { stylists, reviews } from '../data/mock.js';

const router = Router();
const MILE_LIMIT = 75;

// US-02 / US-03 / US-07 — directory. Public (guests may browse).
// ?view=top3|all  ?priceTier=  ?maxDistance=  ?day=   (quiz matching comes
// with the backend; mock just applies distance + filters + rating order)
router.get('/', (req, res) => {
  let out = stylists
    .filter((s) => s.status !== 'locked')
    .filter((s) => s.distanceMiles <= MILE_LIMIT)
    .sort((a, b) => b.averageRating - a.averageRating);

  const { maxDistance, day, minRating } = req.query;
  if (maxDistance) out = out.filter((s) => s.distanceMiles <= Number(maxDistance));
  if (day != null) out = out.filter((s) => s.availability.some((a) => a.dayOfWeek === Number(day)));
  if (minRating) out = out.filter((s) => s.averageRating >= Number(minRating));
  if (req.query.view === 'top3') out = out.slice(0, 3);

  res.json(out);
});

// GET /:id — profile detail incl. reviews (US-07 public).
router.get('/:id', (req, res) => {
  const stylist = stylists.find((s) => s.id === req.params.id);
  if (!stylist) return res.status(404).json({ message: 'Stylist not found' });
  res.json({ ...stylist, reviews: reviews.filter((r) => r.stylistId === stylist.id) });
});

// US-11 — stylist creates/updates own profile (auth required, stub).
router.post('/', (req, res) => res.status(501).json({ message: 'Not implemented (US-11)' }));
router.patch('/:id', (req, res) => res.status(501).json({ message: 'Not implemented (US-11)' }));

// US-11 — portfolio photo management (5 required per specialization).
router.post('/:id/photos', (req, res) => res.status(501).json({ message: 'Not implemented (US-11)' }));

export default router;
