// US-08 / US-09 — record external bookings + 15-minute reminders.
import { Router } from 'express';
import { supabase, requireDb, dbError } from '../lib/supabase.js';

const r = Router();
r.use(requireDb);

const isUuid = (v) => /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v);

const shape = (a) => {
  const d = new Date(a.scheduled_at);
  return {
    id: a.appointment_id,
    stylistId: a.stylist_profile_id,
    stylistName: a.stylist_profiles?.display_name,
    serviceId: a.service_id,
    service: a.services?.name || 'Appointment',
    scheduledAt: a.scheduled_at,
    date: d.toISOString().slice(0, 10),
    time: d.toISOString().slice(11, 16),
    status: a.status,
    reminder: a.reminder_minutes_before > 0,
    reminderMinutes: a.reminder_minutes_before,
    inCalendar: a.added_to_google_calendar,
  };
};

// GET /api/appointments?user_id=
r.get('/', async (req, res) => {
  try {
    if (!isUuid(req.query.user_id || '')) return res.status(400).json({ message: 'user_id query param required' });
    const { data, error } = await supabase
      .from('appointments')
      .select('*, stylist_profiles(display_name), services(name)')
      .eq('user_id', req.query.user_id)
      .order('scheduled_at', { ascending: false });
    if (error) throw error;
    res.json({ appointments: (data || []).map(shape) });
  } catch (e) { dbError(res, e); }
});

// POST /api/appointments — body: { user_id, stylist_profile_id, service_id?,
//   scheduled_at ISO8601, reminder_minutes_before? (default 15) }
r.post('/', async (req, res) => {
  try {
    const b = req.body || {};
    const errors = [];
    if (!isUuid(b.user_id || '')) errors.push('user_id must be a valid uuid');
    if (!isUuid(b.stylist_profile_id || '')) errors.push('stylist_profile_id must be a valid uuid');
    if (b.service_id && !isUuid(b.service_id)) errors.push('service_id must be a valid uuid');
    if (!b.scheduled_at || Number.isNaN(Date.parse(b.scheduled_at))) errors.push('scheduled_at must be an ISO date-time');
    if (errors.length) return res.status(400).json({ message: 'Invalid appointment', errors });

    const { data: st, error: se } = await supabase
      .from('stylist_profiles').select('stylist_profile_id').eq('stylist_profile_id', b.stylist_profile_id).single();
    if (se || !st) return res.status(404).json({ message: 'Stylist not found' });

    const { data: row, error } = await supabase
      .from('appointments')
      .insert({
        user_id: b.user_id,
        stylist_profile_id: b.stylist_profile_id,
        service_id: b.service_id || null,
        scheduled_at: b.scheduled_at,
        reminder_minutes_before: b.reminder_minutes_before ?? 15,
      })
      .select('*, stylist_profiles(display_name), services(name)')
      .single();
    if (error) throw error;
    res.status(201).json({ appointment: shape(row) });
  } catch (e) { dbError(res, e); }
});

// PATCH /api/appointments/:id — toggle reminder, mark in calendar, change status.
r.patch('/:id', async (req, res) => {
  try {
    if (!isUuid(req.params.id)) return res.status(400).json({ message: 'Invalid appointment id' });
    const b = req.body || {};
    const upd = {};
    if (b.reminder !== undefined) upd.reminder_minutes_before = b.reminder ? 15 : 0;
    if (b.inCalendar !== undefined) upd.added_to_google_calendar = Boolean(b.inCalendar);
    if (b.status !== undefined) {
      if (!['upcoming', 'completed', 'cancelled'].includes(b.status))
        return res.status(400).json({ message: 'status must be upcoming|completed|cancelled' });
      upd.status = b.status;
    }
    if (!Object.keys(upd).length) return res.status(400).json({ message: 'Nothing to update' });

    const { data, error } = await supabase
      .from('appointments').update(upd).eq('appointment_id', req.params.id)
      .select('*, stylist_profiles(display_name), services(name)').single();
    if (error) throw error;
    if (!data) return res.status(404).json({ message: 'Appointment not found' });
    res.json({ appointment: shape(data) });
  } catch (e) { dbError(res, e); }
});

export default r;
