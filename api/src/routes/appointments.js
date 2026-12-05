import { Router } from 'express';

const router = Router();

// US-08 — list the signed-in customer's recorded appointments.
router.get('/', (req, res) => res.status(501).json({ message: 'Not implemented (US-08)' }));

// US-08/US-09 — record an appointment booked on the stylist's own site (US-07).
router.post('/', (req, res) => res.status(501).json({ message: 'Not implemented (US-08)' }));

// US-09 — sync to Google Calendar + arm the 15-minute reminder.
router.post('/:id/calendar', (req, res) => res.status(501).json({ message: 'Not implemented (US-09)' }));

router.patch('/:id', (req, res) => res.status(501).json({ message: 'Not implemented' }));
router.delete('/:id', (req, res) => res.status(501).json({ message: 'Not implemented' }));

export default router;
