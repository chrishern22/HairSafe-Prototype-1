// US-07/US-08/US-10 — minimal account reads/writes (prototype auth, demo-grade).
// Real authentication (Supabase Auth) is a separate US; see auth.js stub notes.
import { Router } from 'express';
import crypto from 'node:crypto';
import { supabase, requireDb, dbError } from '../lib/supabase.js';

const r = Router();
r.use(requireDb);

const sha256 = (s) => crypto.createHash('sha256').update(s).digest('hex');
const shape = (u) => ({
  id: u.user_id, displayName: u.display_name, email: u.email,
  role: u.role, zip: u.zip_code, stylistProfileId: u.stylistprofile?.stylist_profile_id || null,
});

// POST /api/users — signup. Stylists also get a stylist_profiles row
// (license_number required by spec).
r.post('/', async (req, res) => {
  try {
    const b = req.body || {};
    const errors = [];
    if (!b.display_name?.trim()) errors.push('display_name is required');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(b.email || '')) errors.push('valid email is required');
    if (!b.password || b.password.length < 8) errors.push('password must be at least 8 characters');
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
        password_hash: sha256(b.password),
        role: b.role,
        zip_code: b.zip_code || null,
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

// POST /api/users/login — prototype login by email + role (+ password when the
// account was created via this API; seeded demo rows accept any password).
r.post('/login', async (req, res) => {
  try {
    const { email, password, role } = req.body || {};
    if (!email) return res.status(400).json({ message: 'email is required' });
    const { data: user, error } = await supabase
      .from('User').select('*')
      .eq('email', email.trim()).maybeSingle();
    if (error) throw error;
    if (!user) return res.status(401).json({ message: 'No account with that email' });
    if (role && user.role !== role) return res.status(401).json({ message: `That email is registered as ${user.role}` });
    const seededDemo = !/^[0-9a-f]{64}$/i.test(user.password_hash || '');
    if (!seededDemo && user.password_hash !== sha256(password || ''))
      return res.status(401).json({ message: 'Incorrect password' });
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
