import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';

// US-15 — sign-in step 1: enter email (+ pick a role on first sign-in).
// Sends a 6-digit one-time code; the code entry happens on /verify.
export default function SignInPage() {
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('customer');
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);
  const { requestCode } = useApp();
  const navigate = useNavigate();
  const [params] = useSearchParams();

  const submit = async (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Enter a valid email address.');
      return;
    }
    setBusy(true); setError(null);
    try {
      const res = await requestCode({ email: email.trim(), role });
      navigate('/verify', {
        state: { email: email.trim().toLowerCase(), role, devCode: res.devCode, returnTo: params.get('returnTo') },
      });
    } catch (ex) { setError(ex.message); }
    setBusy(false);
  };

  return (
    <>
      <h1 className="page-title">Sign in</h1>
      <p className="page-sub">US-15 — enter your email and we'll send a 6-digit sign-in code. No password needed.</p>
      <form className="card" onSubmit={submit} noValidate>
        <div className="field">
          <label htmlFor="si-email">Email</label>
          <input id="si-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoFocus />
        </div>
        <div className="field">
          <label>First time here? Pick your account type</label>
          <div className="tabs" style={{ marginBottom: 0 }}>
            <button type="button" className={`tab ${role === 'customer' ? 'tab--active' : ''}`} onClick={() => setRole('customer')}>Customer</button>
            <button type="button" className={`tab ${role === 'stylist' ? 'tab--active' : ''}`} onClick={() => setRole('stylist')}>Hairstylist</button>
          </div>
          <p className="hint">Existing accounts keep their saved role — this only applies the first time your email signs in.</p>
        </div>
        {error && <p className="error">{error}</p>}
        <button className="btn" type="submit" disabled={busy}>{busy ? 'Sending…' : 'Email me a code'}</button>
      </form>
      <p className="muted">
        Guests don't need an account — you can <a href="/stylists">browse stylists</a>, search, and book
        on a stylist's own site without signing in.
      </p>
    </>
  );
}
