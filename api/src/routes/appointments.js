import { Router } from 'express';

const router = Router();

// US-07 — list the signed-in customer's appointments.
router.get('/', (req, res) => res.status(501).json({ message: 'Not implemented (US-07)' }));

// US-06/US-07 — record an appointment booked on the stylist's site (US-05).
router.post('/', (req, res) => res.status(501).json({ message: 'Not implemented (US-06)' }));

// US-06 — sync to Google Calendar + schedule the 15-minute reminder.
router.post('/:id/calendar', (req, res) => res.status(501).json({ message: 'Not implemented (US-06)' }));

router.patch('/:id', (req, res) => res.status(501).json({ message: 'Not implemented' }));
router.delete('/:id', (req, res) => res.status(501).json({ message: 'Not implemented' }));

export default router;
