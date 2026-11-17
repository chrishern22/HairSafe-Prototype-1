import { Router } from 'express';

const router = Router();

// US-01 — submit quiz answers, get stylist + education recommendations.
router.post('/', (req, res) => res.status(501).json({ message: 'Not implemented (US-01)' }));

// US-01 — fetch a saved quiz result.
router.get('/:id', (req, res) => res.status(501).json({ message: 'Not implemented (US-01)' }));

export default router;
