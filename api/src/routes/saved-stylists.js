import { Router } from 'express';

const router = Router();

// US-08 — logged-in customers save/favorite stylists (auth required, stub).
router.get('/', (req, res) => res.status(501).json({ message: 'Not implemented (US-08)' }));
router.post('/:stylistId', (req, res) => res.status(501).json({ message: 'Not implemented (US-08)' }));
router.delete('/:stylistId', (req, res) => res.status(501).json({ message: 'Not implemented (US-08)' }));

export default router;
