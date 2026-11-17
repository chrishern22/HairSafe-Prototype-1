import { Router } from 'express';

const router = Router();

// US-08 — view, update, and delete the signed-in user's personal data.
router.get('/me', (req, res) => res.status(501).json({ message: 'Not implemented (US-08)' }));
router.patch('/me', (req, res) => res.status(501).json({ message: 'Not implemented (US-08)' }));
router.delete('/me', (req, res) => res.status(501).json({ message: 'Not implemented (US-08)' }));

export default router;
