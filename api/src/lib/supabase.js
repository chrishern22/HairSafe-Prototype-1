// Supabase service-role client — secrets from env only, never committed.
// .env can live in api/.env or the repo-root .env; both are loaded here and a
// non-empty api/.env value wins (empty placeholders never shadow real values).
import dotenv from 'dotenv';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createClient } from '@supabase/supabase-js';

const here = path.dirname(fileURLToPath(import.meta.url));
const readEnv = (p) => {
  try { return dotenv.parse(fs.readFileSync(p)); } catch { return {}; }
};
const rootEnv = readEnv(path.resolve(here, '../../../.env'));
const apiEnv = readEnv(path.resolve(here, '../../.env'));
const env = (k) => apiEnv[k] || rootEnv[k] || process.env[k];

const url = env('SUPABASE_URL');
const key = env('SUPABASE_SERVICE_ROLE_KEY') || env('SUPABASE_SECRET_KEY');

const looksPlaceholder = (v) =>
  !v || /your-|xxxx|placeholder|paste|example|changeme|<.*>/i.test(v);

export const dbConfigured = !looksPlaceholder(url) && !looksPlaceholder(key);
export const supabase = createClient(url || 'http://localhost:54321', key || 'not-configured', {
  auth: { persistSession: false, autoRefreshToken: false },
});

export const dbError = (res, error) => {
  console.error('[db]', error?.message || error);
  return res.status(500).json({ message: 'Database error', detail: error?.message });
};

// Middleware-style guard for routes that need a live DB.
export const requireDb = (req, res, next) => {
  if (!dbConfigured) {
    return res.status(503).json({
      message: 'Supabase not configured — set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY (or SUPABASE_SECRET_KEY) in .env',
    });
  }
  next();
};
