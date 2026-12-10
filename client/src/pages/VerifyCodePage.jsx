import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';

// US-15 — sign-in step 2: enter the 6-digit code. Wrong/expired codes show
// an error with a resend option. Customers return to what they were doing
// (or the quiz from Home); stylists land on the Stylist Dashboard.
export default function VerifyCodePage() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { verifyCode, requestCode } = useApp();
  const [code, setCode] = useState('');
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);
  const [resent, setResent] = useState(false);
  const [devCode, setDevCode] = useState(state?.devCode);

  if (!state?.email) {
    return (
      <>
        <h1 className="page-title">Enter your code</h1>
        <p className="muted">Start from <Link to="/signin">sign in</Link> to get a code.</p>
      </>
    );
  }

  const submit = async (e) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(code.trim())) { setError('Enter the 6-digit code.'); return; }
    setBusy(true); setError(null);
    try {
      const { user: u, isNew } = await verifyCode({ email: state.email, code: code.trim() });
      if (isNew) navigate('/welcome');
      else if (u.role === 'stylist') navigate('/stylist-dashboard');
      else navigate(state.returnTo || '/quiz');
    } catch (ex) { setError(ex.message); }
    setBusy(false);
  };

  const resend = async () => {
    setBusy(true); setError(null); setResent(false);
    try {
      const res = await requestCode({ email: state.email, role: state.role || 'customer' });
      setDevCode(res.devCode); setResent(true);
    } catch (ex) { setError(ex.message); }
    setBusy(false);
  };

  return (
    <>
      <h1 className="page-title">Check your email</h1>
      <p className="page-sub">We sent a 6-digit code to <strong>{state.email}</strong>. It expires in 10 minutes.</p>
      <form className="card" onSubmit={submit} noValidate>
        {devCode && (
          <p className="form-note">
            Demo delivery: email sending isn't wired to a real mailbox in the prototype —
            your code is <strong style={{ letterSpacing: '0.2em' }}>{devCode}</strong>
          </p>
        )}
        <div className="field">
          <label htmlFor="vc-code">6-digit code</label>
          <input
            id="vc-code" type="text" inputMode="numeric" autoComplete="one-time-code"
            maxLength={6} placeholder="••••••" style={{ letterSpacing: '0.4em', fontSize: '1.3rem' }}
            value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))} autoFocus
          />
        </div>
        {error && <p className="error">{error}</p>}
        {resent && <p className="form-note form-note--ok">✓ New code sent.</p>}
        <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
          <button className="btn" type="submit" disabled={busy}>{busy ? 'Checking…' : 'Sign in'}</button>
          <button className="btn btn--ghost btn--small" type="button" onClick={resend} disabled={busy}>Resend code</button>
        </div>
      </form>
    </>
  );
}
