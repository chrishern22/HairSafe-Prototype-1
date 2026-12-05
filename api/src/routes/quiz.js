import { Router } from 'express';

const router = Router();

// US-01 — submit 15 quiz answers → recommendations + saved QuizResult.
router.post('/', (req, res) => res.status(501).json({ message: 'Not implemented (US-01)' }));

// US-01 — fetch a saved quiz result (logged-in customers only).
router.get('/:id', (req, res) => res.status(501).json({ message: 'Not implemented (US-01)' }));

export default router;
