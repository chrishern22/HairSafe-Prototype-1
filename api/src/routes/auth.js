import { Router } from 'express';

const router = Router();

// US-07 customer signup / US-09 stylist signup — via Supabase Auth.
// `role` in the request body selects the account type.
router.post('/register', (req, res) => res.status(501).json({ message: 'Not implemented (US-07/US-09)' }));
router.post('/login', (req, res) => res.status(501).json({ message: 'Not implemented (US-07/US-09)' }));
router.post('/logout', (req, res) => res.status(501).json({ message: 'Not implemented' }));

export default router;
