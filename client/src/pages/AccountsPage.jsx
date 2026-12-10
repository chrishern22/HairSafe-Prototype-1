import { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext.jsx';
import { Link, useSearchParams } from 'react-router-dom';
import { get } from '../lib/api.js';
import StylistCard from '../components/StylistCard.jsx';

const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const phoneOk = (v) => !v || /^[\d\s()+.-]{7,20}$/.test(v);

// Saved Stylists list (Level 3 §4c #11) — the heart icon on stylist cards
// lands here, with a link back to each profile.
function SavedStylists() {
  const { user } = useApp();
  const [rows, setRows] = useState(null);
  useEffect(() => {
    get(`/saved-stylists?user_id=${user.id}&full=1`)
      .then((d) => setRows(d.stylists || []))
      .catch(() => setRows([]));
  }, [user.id]);

  if (rows === null) return <p className="muted">Loading saved stylists…</p>;
  if (!rows.length) {
    return <p className="muted">No saved stylists yet — tap ♥ on a stylist card in <Link to="/stylists">Find Stylists</Link>.</p>;
  }
  return <>{rows.map((s) => <StylistCard key={s.id} stylist={s} />)}</>;
}

function AccountDetails() {
  const { user, role, updateAccount, deleteAccount } = useApp();
  const [f, setF] = useState({ name: user.displayName, email: user.email, zip: user.zip || '', phone: user.phone || '' });
  const [errors, setErrors] = useState({});
  const [saved, setSaved] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [serverErr, setServerErr] = useState(null);

  const save = async (ev) => {
    ev.preventDefault();
    const e = {};
    if (!f.name.trim()) e.name = 'Display name is required.';
    if (!emailOk(f.email)) e.email = 'Enter a valid email address.';
    if (f.zip && !/^\d{5}$/.test(f.zip)) e.zip = 'ZIP must be 5 digits.';
    if (!phoneOk(f.phone.trim())) e.phone = 'Enter a valid phone number or leave it blank.';
    setErrors(e);
    if (Object.keys(e).length) return;
    try {
      await updateAccount({ displayName: f.name.trim(), email: f.email.trim(), zip: f.zip, phone: f.phone.trim() });
      setSaved(true); setServerErr(null);
    } catch (ex) { setServerErr(ex.message); }
  };

  return (
    <>
      <div className="form-note">
        HairSafe keeps only what it needs: your <strong>display name</strong>, <strong>email</strong>, an
        optional <strong>ZIP code</strong> (for the 75-mile stylist search), and an optional{' '}
        <strong>phone number</strong> for reminders. We never store home addresses or payment information.
        Your phone number is never shown to other users.
      </div>
      <form onSubmit={save} noValidate>
        <div className="field">
          <label htmlFor="acc-name">Display name</label>
          <input id="acc-name" type="text" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
          {errors.name && <p className="error">{errors.name}</p>}
        </div>
        <div className="field">
          <label htmlFor="acc-email">Email</label>
          <input id="acc-email" type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
          {errors.email && <p className="error">{errors.email}</p>}
        </div>
        <div className="grid-2">
          <div className="field">
            <label htmlFor="acc-zip">ZIP code (optional)</label>
            <input id="acc-zip" type="text" inputMode="numeric" value={f.zip} onChange={(e) => setF({ ...f, zip: e.target.value })} />
            {errors.zip && <p className="error">{errors.zip}</p>}
            <p className="hint">Used only to measure stylist distance — never shared.</p>
          </div>
          <div className="field">
            <label htmlFor="acc-phone">Phone number (optional)</label>
            <input id="acc-phone" type="text" inputMode="tel" placeholder="(530) 555-0100" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} />
            {errors.phone && <p className="error">{errors.phone}</p>}
            <p className="hint">For appointment reminders only — hidden from other users.</p>
          </div>
        </div>
        <button className="btn" type="submit">Save changes</button>
        {saved && <p className="form-note form-note--ok" style={{ marginTop: '0.7rem' }}>✓ Changes saved.</p>}
        {serverErr && <p className="error">{serverErr}</p>}
      </form>

      {role === 'customer' && (
        <>
          <hr className="sep" />
          <h2>Saved stylists</h2>
          <SavedStylists />
        </>
      )}

      <hr className="sep" />
      <h2>Delete my account</h2>
      <p className="muted">
        Deleting removes your email, display name, ZIP, phone number, quiz results, saved stylists, and appointments.
        Your reviews stay on stylist profiles anonymously (shown as "Anonymous User").
      </p>
      {confirming ? (
        <div className="card card--gold">
          <p><strong>Delete account permanently?</strong> This cannot be undone.</p>
          <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.6rem' }}>
            <button className="btn btn--danger" onClick={deleteAccount}>Yes, delete my account</button>
            <button className="btn btn--ghost" onClick={() => setConfirming(false)}>Cancel</button>
          </div>
        </div>
      ) : (
        <button className="btn btn--danger" onClick={() => setConfirming(true)}>Delete my account</button>
      )}
    </>
  );
}

export default function AccountsPage() {
  const { role, loggedIn, user, deleted, apiError } = useApp();
  const [params] = useSearchParams();

  return (
    <>
      <h1 className="page-title">Account</h1>
      <p className="page-sub">US-08 / US-10 — your details, saved stylists, and data controls. Guests can still browse and book.</p>

      {apiError && <p className="form-note form-note--err">API error — {apiError}. Is the backend running on :3000?</p>}
      {deleted && <p className="form-note form-note--ok">✓ Account deleted. Past reviews remain anonymously.</p>}

      {!loggedIn || role === 'guest' ? (
        <div className="card card--gold">
          <p>Sign in with your email and a one-time code — no password needed.</p>
          <Link className="btn" to={`/signin${params.get('returnTo') ? `?returnTo=${params.get('returnTo')}` : ''}`}>Sign in →</Link>
          <p className="hint" style={{ marginTop: '0.8rem' }}>
            Demo accounts: jordan@hairsafe-demo.com (customer) or maya@hairsafe-demo.com (stylist) — or the nav role switcher.
          </p>
        </div>
      ) : (
        <>
          <p className="muted">Signed in as <strong>{user?.displayName}</strong> ({user?.email}) · role: {role}</p>
          <AccountDetails />
          {role === 'stylist' && (
            <div className="card card--gold">
              <p>Edit your public profile — license, services, portfolio, availability — on the dashboard.</p>
              <Link className="btn btn--small" to="/stylist-dashboard">Open Stylist Dashboard →</Link>
            </div>
          )}
        </>
      )}
    </>
  );
}
