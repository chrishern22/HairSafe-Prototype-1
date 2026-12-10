// US-15 — email + one-time-code sign-in. No passwords are stored anywhere
// (Level 3 removed User.password_hash): the API issues a 6-digit code,
// keeps only its sha256 hash in the `signincode` table, and verifies it
// within a 10-minute single-use window.
//
// Email delivery is simulated for the prototype — the response includes
// `devCode` so the flow is fully testable without SMTP. Production wiring
// is one call away (Supabase Auth signInWithOtp / a real SMTP provider).
import { Router } from 'express';
import crypto from 'node:crypto';
import { supabase, requireDb, dbError } from '../lib/supabase.js';

const r = Router();
r.use(requireDb);

const sha256 = (s) => crypto.createHash('sha256').update(s).digest('hex');
const EMAIL_OK = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const CODE_TTL_MINUTES = 10;

const shape = (u, stylistProfileId = null) => ({
  id: u.user_id, displayName: u.display_name, email: u.email,
  role: u.role, zip: u.zip_code, phone: u.phone_number || null, stylistProfileId,
});

// POST /api/auth/request-code — body: { email, role: 'customer'|'stylist' }
r.post('/request-code', async (req, res) => {
  try {
    const { email, role = 'customer' } = req.body || {};
    if (!EMAIL_OK.test(email || '')) return res.status(400).json({ message: 'valid email is required' });
    if (!['customer', 'stylist'].includes(role)) return res.status(400).json({ message: 'role must be customer or stylist' });

    const normalized = email.trim().toLowerCase();
    const code = String(crypto.randomInt(0, 1000000)).padStart(6, '0');

    // Invalidate any outstanding codes for this email, then issue a new one.
    await supabase.from('signincode').update({ used_at: new Date().toISOString() })
      .eq('email', normalized).is('used_at', null);
    const { error } = await supabase.from('signincode').insert({
      email: normalized,
      requested_role: role,
      code_hash: sha256(code),
      expires_at: new Date(Date.now() + CODE_TTL_MINUTES * 60_000).toISOString(),
    });
    if (error) throw error;

    console.log(`[auth] sign-in code for ${normalized}: ${code}`); // dev delivery channel
    res.status(201).json({
      sent: true,
      email: normalized,
      expiresInMinutes: CODE_TTL_MINUTES,
      // Dev/demo: returned so the flow is testable without email SMTP.
      // Remove in production once a mail provider is wired.
      devCode: code,
    });
  } catch (e) { dbError(res, e); }
});

// POST /api/auth/verify-code — body: { email, code }
// Creates the account on first verified sign-in (role from the request),
// or opens the existing one. Stylists get a starter profile to complete.
r.post('/verify-code', async (req, res) => {
  try {
    const { email, code } = req.body || {};
    if (!EMAIL_OK.test(email || '')) return res.status(400).json({ message: 'valid email is required' });
    if (!/^\d{6}$/.test(code || '')) return res.status(400).json({ message: 'code must be 6 digits' });
    const normalized = email.trim().toLowerCase();

    const { data: rows, error } = await supabase
      .from('signincode').select('*')
      .eq('email', normalized).is('used_at', null)
      .order('created_at', { ascending: false }).limit(1);
    if (error) throw error;
    const active = rows?.[0];
    if (!active) return res.status(401).json({ message: 'No active code — request a new one' });
    if (new Date(active.expires_at) < new Date())
      return res.status(401).json({ message: 'Code expired — request a new one' });
    if (active.code_hash !== sha256(code))
      return res.status(401).json({ message: 'Incorrect code' });

    await supabase.from('signincode')
      .update({ used_at: new Date().toISOString() })
      .eq('signin_code_id', active.signin_code_id);

    // Find or create the account. An existing email keeps its stored role;
    // the requested role applies only to first-time sign-in.
    let { data: user, error: ue } = await supabase
      .from('User').select('*').eq('email', normalized).maybeSingle();
    if (ue) throw ue;

    let isNew = false;
    if (!user) {
      isNew = true;
      const displayName = normalized.split('@')[0].replace(/[._-]+/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase());
      const { data: created, error: ce } = await supabase
        .from('User')
        .insert({ display_name: displayName, email: normalized, role: active.requested_role })
        .select().single();
      if (ce) throw ce;
      user = created;

      if (user.role === 'stylist') {
        await supabase.from('stylistprofile').insert({
          user_id: user.user_id,
          display_name: displayName,
          license_number: 'CA-COS-000000', // placeholder — completed in the dashboard
          city: 'Chico', zip_code: '95926', booking_url: 'https://linktr.ee',
        });
      }
    }

    let stylistProfileId = null;
    if (user.role === 'stylist') {
      const { data: prof } = await supabase
        .from('stylistprofile').select('stylist_profile_id')
        .eq('user_id', user.user_id).maybeSingle();
      stylistProfileId = prof?.stylist_profile_id || null;
    }

    res.json({ user: shape(user, stylistProfileId), isNew });
  } catch (e) { dbError(res, e); }
});

export default r;
