import { Router } from 'express';
import { sampleStylists } from '../data/sampleStylists.js';

const router = Router();

// US-02 / US-03 — stylist directory. TODO: query stylist_profiles, rank by
// quiz match + average_rating, apply price/location/availability filters.
router.get('/', (req, res) => {
  res.json(sampleStylists);
});

router.get('/:id', (req, res) => {
  const stylist = sampleStylists.find((s) => s.id === req.params.id);
  if (!stylist) return res.status(404).json({ message: 'Stylist not found' });
  res.json(stylist);
});

// US-09 — stylist creates/updates own profile (auth required).
router.post('/', (req, res) => res.status(501).json({ message: 'Not implemented (US-09)' }));
router.patch('/:id', (req, res) => res.status(501).json({ message: 'Not implemented (US-09)' }));

export default router;
