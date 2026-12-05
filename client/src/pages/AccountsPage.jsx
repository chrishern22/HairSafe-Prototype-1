import { useState } from 'react';
import { useApp } from '../context/AppContext.jsx';
import { Link } from 'react-router-dom';

const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

function AuthForm({ kind }) {
  const [mode, setMode] = useState('login'); // login | signup
  const [f, setF] = useState({ name: '', email: '', password: '', license: '', zip: '' });
  const [errors, setErrors] = useState({});
  const [serverErr, setServerErr] = useState(null);
  const [busy, setBusy] = useState(false);
  const { login, signup } = useApp();
  const isStylist = kind === 'stylist';

  const validate = () => {
    const e = {};
    if (mode === 'signup' && !f.name.trim()) e.name = 'Display name is required.';
    if (!emailOk(f.email)) e.email = 'Enter a valid email address.';
    if (f.password.length < 8) e.password = 'Password must be at least 8 characters.';
    if (isStylist && mode === 'signup' && !/^CA-COS-\d{6}$/.test(f.license.trim()))
      e.license = 'License number is required (format: CA-COS-123456).';
    if (isStylist && mode === 'signup' && f.zip && !/^\d{5}$/.test(f.zip)) e.zip = 'ZIP must be 5 digits.';
    setErrors(e);
    return !Object.keys(e).length;
  };

  const submit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setBusy(true); setServerErr(null);
    try {
      if (mode === 'login') {
        await login({ email: f.email, password: f.password, role: isStylist ? 'stylist' : 'customer' });
      } else {
        await signup({
          display_name: f.name.trim(), email: f.email.trim(), password: f.password,
          role: isStylist ? 'stylist' : 'customer',
          zip_code: f.zip || undefined,
          license_number: isStylist ? f.license.trim() : undefined,
        });
      }
    } catch (e) { setServerErr(e.message); }
    setBusy(false);
  };

  const set = (k) => (ev) => setF({ ...f, [k]: ev.target.value });

  return (
    <form onSubmit={submit} noValidate>
      <div className="tabs">
        <button type="button" className={`tab ${mode === 'login' ? 'tab--active' : ''}`} onClick={() => setMode('login')}>Log in</button>
        <button type="button" className={`tab ${mode === 'signup' ? 'tab--active' : ''}`} onClick={() => setMode('signup')}>Create account</button>
      </div>
      {mode === 'signup' && (
        <div className="field">
          <label htmlFor={`${kind}-name`}>Display name</label>
          <input id={`${kind}-name`} type="text" value={f.name} onChange={set('name')} />
          {errors.name && <p className="error">{errors.name}</p>}
        </div>
      )}
      <div className="field">
        <label htmlFor={`${kind}-email`}>Email</label>
        <input id={`${kind}-email`} type="email" value={f.email} onChange={set('email')} />
        {errors.email && <p className="error">{errors.email}</p>}
      </div>
      <div className="field">
        <label htmlFor={`${kind}-pass`}>Password</label>
        <input id={`${kind}-pass`} type="password" value={f.password} onChange={set('password')} />
        {errors.password && <p className="error">{errors.password}</p>}
      </div>
      {isStylist && mode === 'signup' && (
        <>
          <div className="field">
            <label htmlFor="sty-license">License number *</label>
            <input id="sty-license" type="text" placeholder="CA-COS-123456" value={f.license} onChange={set('license')} />
            {errors.license && <p className="error">{errors.license}</p>}
          </div>
          <div className="field">
            <label htmlFor="sty-zip">Salon ZIP (optional)</label>
            <input id="sty-zip" type="text" inputMode="numeric" value={f.zip} onChange={set('zip')} />
            {errors.zip && <p className="error">{errors.zip}</p>}
          </div>
        </>
      )}
      {serverErr && <p className="error">{serverErr}</p>}
      <button className="btn" type="submit" disabled={busy}>{busy ? 'Working…' : mode === 'login' ? 'Log in' : `Create ${kind} account`}</button>
    </form>
  );
}

function CustomerAccount() {
  const { user, updateAccount, deleteAccount } = useApp();
  const [f, setF] = useState({ name: user.displayName, email: user.email, zip: user.zip || '' });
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
    setErrors(e);
    if (Object.keys(e).length) return;
    try {
      await updateAccount({ displayName: f.name.trim(), email: f.email.trim(), zip: f.zip });
      setSaved(true); setServerErr(null);
    } catch (ex) { setServerErr(ex.message); }
  };

  return (
    <>
      <div className="form-note">
        HairSafe keeps only what it needs: your <strong>display name</strong>, <strong>email</strong>, and an
        optional <strong>ZIP code</strong> (for the 75-mile stylist search). We never store phone numbers,
        home addresses, or payment information.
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
        <div className="field">
          <label htmlFor="acc-zip">ZIP code (optional)</label>
          <input id="acc-zip" type="text" inputMode="numeric" value={f.zip} onChange={(e) => setF({ ...f, zip: e.target.value })} />
          {errors.zip && <p className="error">{errors.zip}</p>}
          <p className="hint">Used only to measure stylist distance — never shared.</p>
        </div>
        <button className="btn" type="submit">Save changes</button>
        {saved && <p className="form-note form-note--ok" style={{ marginTop: '0.7rem' }}>✓ Changes saved.</p>}
        {serverErr && <p className="error">{serverErr}</p>}
      </form>
      <hr className="sep" />
      <h2>Delete my account</h2>
      <p className="muted">
        Deleting removes your email, display name, ZIP, quiz results, saved stylists, and appointments.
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
  const { role, loggedIn, deleted, apiError } = useApp();
  const [tab, setTab] = useState('customer');

  return (
    <>
      <h1 className="page-title">Accounts</h1>
      <p className="page-sub">US-08 / US-10 / US-11 — customer and hairstylist accounts. Guests can still browse and book.</p>

      {apiError && <p className="form-note form-note--err">API error — {apiError}. Is the backend running on :3000?</p>}
      {deleted && <p className="form-note form-note--ok">✓ Account deleted. Past reviews remain anonymously.</p>}

      {!loggedIn || role === 'guest' ? (
        <>
          <div className="tabs">
            <button className={`tab ${tab === 'customer' ? 'tab--active' : ''}`} onClick={() => setTab('customer')}>Customer</button>
            <button className={`tab ${tab === 'stylist' ? 'tab--active' : ''}`} onClick={() => setTab('stylist')}>Hairstylist</button>
          </div>
          <div className="card">
            <AuthForm kind={tab} />
            <p className="hint" style={{ marginTop: '0.8rem' }}>
              Demo: try customer@hairsafe.local (any password works for seeded demo accounts), or create a real account.
            </p>
          </div>
        </>
      ) : role === 'customer' ? (
        <CustomerAccount />
      ) : (
        <div className="card card--gold">
          <p>Stylist accounts edit their public profile on the dashboard.</p>
          <Link className="btn btn--small" to="/stylist-dashboard">Open Stylist Dashboard →</Link>
        </div>
      )}
    </>
  );
}
