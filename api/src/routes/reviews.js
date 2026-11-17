import { Router } from 'express';

const router = Router();

// US-10 — reviews for a stylist (?stylistId=).
router.get('/', (req, res) => res.status(501).json({ message: 'Not implemented (US-10)' }));

// US-10 — create review (stars + text + optional photos) for a completed appointment.
router.post('/', (req, res) => res.status(501).json({ message: 'Not implemented (US-10)' }));

export default router;
