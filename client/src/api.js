// Thin fetch helper for the Express API. In dev, /api is proxied to
// localhost:3000 by Vite (see vite.config.js).
const BASE = import.meta.env.VITE_API_URL || '';

export async function apiGet(path) {
  const res = await fetch(`${BASE}${path}`);
  if (!res.ok) throw new Error(`${path} -> ${res.status}`);
  return res.json();
}
