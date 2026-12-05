import { Router } from 'express';

const router = Router();

// US-08 customer signup / US-11 stylist signup (license required) via Supabase Auth.
router.post('/register', (req, res) => res.status(501).json({ message: 'Not implemented (US-08/US-11)' }));
router.post('/login', (req, res) => res.status(501).json({ message: 'Not implemented' }));
router.post('/logout', (req, res) => res.status(501).json({ message: 'Not implemented' }));

export default router;
