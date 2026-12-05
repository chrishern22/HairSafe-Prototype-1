// US-07 auth — prototype stubs. Real auth = Supabase Auth (email+password);
// demo role switching happens client-side, account rows via /api/users.
import { Router } from 'express';

const r = Router();

r.post('/signup', (req, res) =>
  res.status(501).json({ message: 'Use POST /api/users — Supabase Auth signup is a later task (US-07).' }));
r.post('/login', (req, res) =>
  res.status(501).json({ message: 'Use POST /api/users/login — Supabase Auth is a later task (US-07).' }));

export default r;
