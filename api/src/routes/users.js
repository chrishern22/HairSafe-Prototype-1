// US-08/US-10 — account reads/writes. Sign-in itself lives in auth.js
// (email + one-time code, US-15); passwords are gone in Level 3.
import { Router } from 'express';
import { supabase, requireDb, dbError } from '../lib/supabase.js';

const r = Router();
r.use(requireDb);

const shape = (u) => ({
  id: u.user_id, displayName: u.display_name, email: u.email,
  role: u.role, zip: u.zip_code, phone: u.phone_number || null,
  stylistProfileId: u.stylistprofile?.stylist_profile_id || null,
});

// POST /api/users — direct account creation (admin/seed path; end users are
// created by POST /api/auth/verify-code instead). No password is stored.
r.post('/', async (req, res) => {
  try {
    const b = req.body || {};
    const errors = [];
    if (!b.display_name?.trim()) errors.push('display_name is required');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(b.email || '')) errors.push('valid email is required');
    if (!['customer', 'stylist'].includes(b.role)) errors.push('role must be customer or stylist');
    if (b.zip_code && !/^\d{5}$/.test(b.zip_code)) errors.push('zip_code must be 5 digits');
    if (b.role === 'stylist' && !/^CA-COS-\d{6}$/.test(b.license_number || ''))
      errors.push('license_number required for stylists (format: CA-COS-123456)');
    if (errors.length) return res.status(400).json({ message: 'Invalid signup', errors });

    const { data: existing } = await supabase.from('User').select('user_id').eq('email', b.email.trim()).maybeSingle();
    if (existing) return res.status(409).json({ message: 'An account with that email already exists' });

    const { data: user, error } = await supabase
      .from('User')
      .insert({
        display_name: b.display_name.trim(),
        email: b.email.trim(),
        role: b.role,
        zip_code: b.zip_code || null,
        phone_number: b.phone_number || null,
      })
      .select()
      .single();
    if (error) throw error;

    let profileId = null;
    if (b.role === 'stylist') {
      const { data: prof, error: pe } = await supabase
        .from('stylistprofile')
        .insert({
          user_id: user.user_id,
          display_name: b.display_name.trim(),
          license_number: b.license_number.trim(),
          city: b.city || 'Chico',
          zip_code: b.zip_code || '95926',
          booking_url: b.booking_url || 'https://example.com',
        })
        .select().single();
      if (pe) throw pe;
      profileId = prof.stylist_profile_id;
    }

    res.status(201).json({ user: { ...shape(user), stylistProfileId: profileId } });
  } catch (e) { dbError(res, e); }
});

// POST /api/users/login — demo/legacy login by email + role (the real sign-in
// is the OTP flow in auth.js; this stays for the demo role switcher).
r.post('/login', async (req, res) => {
  try {
    const { email, role } = req.body || {};
    if (!email) return res.status(400).json({ message: 'email is required' });
    const { data: user, error } = await supabase
      .from('User').select('*')
      .eq('email', email.trim()).maybeSingle();
    if (error) throw error;
    if (!user) return res.status(401).json({ message: 'No account with that email' });
    if (role && user.role !== role) return res.status(401).json({ message: `That email is registered as ${user.role}` });
    let stylistProfileId = null;
    if (user.role === 'stylist') {
      const { data: prof } = await supabase
        .from('stylistprofile').select('stylist_profile_id').eq('user_id', user.user_id).maybeSingle();
      stylistProfileId = prof?.stylist_profile_id || null;
    }
    res.json({ user: { ...shape(user), stylistProfileId } });
  } catch (e) { dbError(res, e); }
});

// PATCH /api/users/:id — update display name / email / ZIP only (minimal data rule).
r.patch('/:id', async (req, res) => {
  try {
    const b = req.body || {};
    const upd = {};
    if (b.display_name !== undefined) upd.display_name = b.display_name.trim();
    if (b.email !== undefined) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(b.email)) return res.status(400).json({ message: 'valid email required' });
      upd.email = b.email.trim();
    }
    if (b.zip_code !== undefined) {
      if (b.zip_code && !/^\d{5}$/.test(b.zip_code)) return res.status(400).json({ message: 'zip_code must be 5 digits' });
      upd.zip_code = b.zip_code || null;
    }
    if (b.phone_number !== undefined) { // US-10 — optional, never shown to other users
      if (b.phone_number && !/^[\d\s()+.-]{7,20}$/.test(b.phone_number))
        return res.status(400).json({ message: 'phone_number must be a valid phone number' });
      upd.phone_number = b.phone_number || null;
    }
    if (!Object.keys(upd).length) return res.status(400).json({ message: 'Nothing to update' });
    const { data, error } = await supabase.from('User').update(upd).eq('user_id', req.params.id).select().single();
    if (error) throw error;
    res.json({ user: shape(data) });
  } catch (e) { dbError(res, e); }
});

// DELETE /api/users/:id — removes personal data; reviews stay anonymous
// (reviews.user_id references users ON DELETE SET NULL).
r.delete('/:id', async (req, res) => {
  try {
    const { error } = await supabase.from('User').delete().eq('user_id', req.params.id);
    if (error) throw error;
    res.json({ deleted: true });
  } catch (e) { dbError(res, e); }
});

export default r;
