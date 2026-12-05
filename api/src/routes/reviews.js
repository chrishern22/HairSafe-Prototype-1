import { Router } from 'express';
import { reviews } from '../data/mock.js';

const router = Router();

// US-12 — public read: reviews for a stylist (?stylistId=).
router.get('/', (req, res) => {
  const { stylistId } = req.query;
  res.json(stylistId ? reviews.filter((r) => r.stylistId === stylistId) : reviews);
});

// US-12 — create review (login required; appointment link optional).
router.post('/', (req, res) => res.status(501).json({ message: 'Not implemented (US-12)' }));

export default router;
