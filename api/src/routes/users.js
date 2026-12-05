import { Router } from 'express';

const router = Router();

// US-10 — view/update/delete the signed-in user's minimal personal data
// (display name, email, optional ZIP only — no phone, no address).
router.get('/me', (req, res) => res.status(501).json({ message: 'Not implemented (US-10)' }));
router.patch('/me', (req, res) => res.status(501).json({ message: 'Not implemented (US-10)' }));
router.delete('/me', (req, res) => res.status(501).json({ message: 'Not implemented (US-10)' }));

export default router;
