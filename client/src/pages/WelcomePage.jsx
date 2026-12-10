import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';
import { patch } from '../lib/api.js';

// New-account setup (Level 3 auth flow) — shown once, right after the first
// verified sign-in. Customers set name/ZIP/phone; stylists complete the
// required public profile fields (license + booking link).
export default function WelcomePage() {
  const { user, role, updateAccount } = useApp();
  const navigate = useNavigate();
  const isStylist = role === 'stylist';
  const [f, setF] = useState({
    name: user?.displayName === 'You' ? '' : (user?.displayName || ''),
    zip: '', phone: '', license: '', bookingUrl: '', city: 'Chico',
  });
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const [serverErr, setServerErr] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    const err = {};
    if (!f.name.trim()) err.name = 'Display name is required.';
    if (f.zip && !/^\d{5}$/.test(f.zip)) err.zip = 'ZIP must be 5 digits.';
    if (f.phone && !/^[\d\s()+.-]{7,20}$/.test(f.phone)) err.phone = 'Enter a valid phone number or leave it blank.';
    if (isStylist && !/^CA-COS-\d{6}$/.test(f.license.trim())) err.license = 'License required (format: CA-COS-123456).';
    if (isStylist && !/^https?:\/\/.+\..+/.test(f.bookingUrl.trim())) err.bookingUrl = 'Enter a valid https:// URL — your site, Instagram, or Linktree.';
    setErrors(err);
    if (Object.keys(err).length) return;

    setBusy(true); setServerErr(null);
    try {
      await updateAccount({ displayName: f.name.trim(), email: user.email, zip: f.zip, phone: f.phone });
      if (isStylist && user.stylistProfileId) {
        await patch(`/stylists/${user.stylistProfileId}`, {
          displayName: f.name.trim(), licenseNumber: f.license.trim(),
          city: f.city.trim() || 'Chico', zip: f.zip || '95926',
          bookingUrl: f.bookingUrl.trim(),
        });
      }
      navigate(isStylist ? '/stylist-dashboard' : '/quiz');
    } catch (ex) { setServerErr(ex.message); }
    setBusy(false);
  };

  return (
    <>
      <h1 className="page-title">Welcome to HairSafe</h1>
      <p className="page-sub">
        {isStylist
          ? 'Finish your stylist profile — customers need a license and booking link to trust and book you.'
          : 'One quick step — set your name and optional details. Everything can be changed later in Account.'}
      </p>
      <form className="card" onSubmit={submit} noValidate>
        <div className="field">
          <label htmlFor="w-name">Display name *</label>
          <input id="w-name" type="text" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} autoFocus />
          {errors.name && <p className="error">{errors.name}</p>}
        </div>
        <div className="grid-2">
          <div className="field">
            <label htmlFor="w-zip">ZIP code (optional)</label>
            <input id="w-zip" type="text" inputMode="numeric" value={f.zip} onChange={(e) => setF({ ...f, zip: e.target.value })} />
            {errors.zip && <p className="error">{errors.zip}</p>}
          </div>
          <div className="field">
            <label htmlFor="w-phone">Phone (optional)</label>
            <input id="w-phone" type="text" inputMode="tel" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} />
            {errors.phone && <p className="error">{errors.phone}</p>}
          </div>
        </div>
        {isStylist && (
          <>
            <div className="grid-2">
              <div className="field">
                <label htmlFor="w-license">License number *</label>
                <input id="w-license" type="text" placeholder="CA-COS-123456" value={f.license} onChange={(e) => setF({ ...f, license: e.target.value })} />
                {errors.license && <p className="error">{errors.license}</p>}
              </div>
              <div className="field">
                <label htmlFor="w-city">City</label>
                <input id="w-city" type="text" value={f.city} onChange={(e) => setF({ ...f, city: e.target.value })} />
              </div>
            </div>
            <div className="field">
              <label htmlFor="w-booking">Booking / Linktree URL *</label>
              <input id="w-booking" type="url" placeholder="https://linktr.ee/yourname" value={f.bookingUrl} onChange={(e) => setF({ ...f, bookingUrl: e.target.value })} />
              {errors.bookingUrl && <p className="error">{errors.bookingUrl}</p>}
              <p className="hint">Customers tap this to book on your own platform — HairSafe never takes payments.</p>
            </div>
          </>
        )}
        {serverErr && <p className="error">{serverErr}</p>}
        <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
          <button className="btn" type="submit" disabled={busy}>{busy ? 'Saving…' : 'Finish setup'}</button>
          {!isStylist && (
            <button className="btn btn--ghost btn--small" type="button" onClick={() => navigate('/')}>Skip for now</button>
          )}
        </div>
      </form>
    </>
  );
}
