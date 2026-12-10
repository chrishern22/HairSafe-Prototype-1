import { useEffect, useMemo, useState } from 'react';
import { useApp } from '../context/AppContext.jsx';
import { get, patch } from '../lib/api.js';
import { dayName } from '../data/static.js';
import StatusBanner from '../components/StatusBanner.jsx';

const DAYS = [1, 2, 3, 4, 5, 6, 0];

export default function StylistDashboardPage() {
  const { role, user, reference } = useApp();
  const [base, setBase] = useState(null);
  const [loadErr, setLoadErr] = useState(null);
  const [status, setStatus] = useState('active');
  const [f, setF] = useState(null);
  const [specs, setSpecs] = useState([]);
  const [services, setServices] = useState([]);
  const [photos, setPhotos] = useState({});
  const [avail, setAvail] = useState(null);
  const [errors, setErrors] = useState({});
  const [saved, setSaved] = useState(false);
  const [serverErr, setServerErr] = useState(null);

  useEffect(() => {
    if (!user?.stylistProfileId) return;
    get(`/stylists/${user.stylistProfileId}`).then((s) => {
      setBase(s);
      setStatus(s.status);
      setF({ displayName: s.displayName, bio: s.bio || '', license: s.licenseNumber, city: s.city, zip: s.zip, bookingUrl: s.bookingUrl, otherSpec: s.otherSpecialization || '' });
      setSpecs(s.specializations.map((x) => x.id));
      setServices(s.services.map((x) => ({ ...x })));
      setPhotos(Object.fromEntries((s.portfolio || []).map((g) => [g.specialization.id, g.photos.join('\n')])));
      setAvail(Object.fromEntries(DAYS.map((d) => {
        const a = s.availability.find((x) => x.day === d);
        return [d, a ? { on: true, start: a.start, end: a.end } : { on: false, start: '09:00', end: '17:00' }];
      })));
    }).catch((e) => setLoadErr(e.message));
  }, [user?.stylistProfileId]);

  const toggleSpec = (id) => setSpecs((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  const validate = () => {
    const e = {};
    if (!f.displayName.trim()) e.displayName = 'Required.';
    if (!/^CA-COS-\d{6}$/.test(f.license.trim())) e.license = 'License required (format: CA-COS-123456).';
    if (!f.city.trim()) e.city = 'Required.';
    if (!/^\d{5}$/.test(f.zip)) e.zip = '5-digit ZIP required.';
    if (!/^https?:\/\/.+\..+/.test(f.bookingUrl.trim())) e.bookingUrl = 'Enter a valid https:// URL (your site, Instagram, or Linktree).';
    if (!specs.length) e.specs = 'Select at least one specialization.';
    services.forEach((s, i) => {
      if (!s.name.trim()) e[`svc${i}`] = 'Service name required.';
      else if (!(Number(s.price) > 0)) e[`svc${i}`] = 'Price must be over $0.';
    });
    specs.forEach((sp) => {
      const lines = (photos[sp] || '').split('\n').map((x) => x.trim()).filter(Boolean);
      if (lines.length < 5) e[`photo-${sp}`] = `Add ${5 - lines.length} more photo URL(s) — 5 required per specialization.`;
      else if (lines.some((u) => !/^https?:\/\//.test(u))) e[`photo-${sp}`] = 'Every line must be an http(s) URL.';
    });
    if (!Object.values(avail).some((a) => a.on)) e.avail = 'Set at least one open day.';
    setErrors(e);
    return !Object.keys(e).length;
  };

  const submit = async (ev) => {
    ev.preventDefault();
    if (!validate()) { setSaved(false); return; }
    try {
      await patch(`/stylists/${base.id}`, {
        displayName: f.displayName, bio: f.bio, licenseNumber: f.license,
        city: f.city, zip: f.zip, bookingUrl: f.bookingUrl,
        otherSpecialization: f.otherSpec || undefined,
        specializationIds: specs,
        services: services.map((s) => ({ name: s.name, description: s.description, price: s.price })),
        availability: DAYS.filter((d) => avail[d].on).map((d) => ({ day: d, start: avail[d].start, end: avail[d].end })),
      });
      setSaved(true); setServerErr(null);
    } catch (e) { setServerErr(e.message); setSaved(false); }
  };

  const warnings = useMemo(() =>
    specs.map((sp) => [sp, (photos[sp] || '').split('\n').filter((x) => x.trim()).length])
      .filter(([, n]) => n < 5),
  [specs, photos]);

  if (role !== 'stylist') {
    return (
      <>
        <h1 className="page-title">Stylist Profile Editor</h1>
        <div className="card card--gold">
          <p>This page is for logged-in hairstylists. Use the role switcher in the nav to preview it as <strong>Stylist</strong>.</p>
        </div>
      </>
    );
  }
  if (loadErr) {
    return (
      <>
        <h1 className="page-title">Stylist Profile Editor</h1>
        <p className="form-note form-note--err">Couldn't load your profile — {loadErr}. Start the backend on :3000.</p>
      </>
    );
  }
  if (!f) return <><h1 className="page-title">Stylist Profile Editor</h1><p className="muted">Loading profile…</p></>;

  const specRows = reference?.specializations || [];
  const specLabel = (id) => specRows.find((s) => s.id === id)?.name || base.specializations.find((s) => s.id === id)?.name || id;

  return (
    <>
      <h1 className="page-title">Stylist Profile Editor</h1>
      <p className="page-sub">US-11 — your public profile: license, services, specializations, portfolio, availability, booking link.</p>

      <StatusBanner status={status} />
      <div className="form-note">
        Rating monitor (US-13): stylists with a low average rating get one warning, then are locked out and hidden.
        <span className="muted"> Demo preview: </span>
        <select value={status} onChange={(e) => setStatus(e.target.value)} style={{ width: 'auto', display: 'inline-block', padding: '0.15rem 0.4rem' }}>
          <option value="active">Active</option><option value="warned">Warned</option><option value="locked">Locked</option>
        </select>
      </div>

      <form onSubmit={submit} noValidate>
        <div className="field"><label>Display name</label><input type="text" value={f.displayName} onChange={(e) => setF({ ...f, displayName: e.target.value })} />{errors.displayName && <p className="error">{errors.displayName}</p>}</div>
        <div className="field"><label>Bio</label><textarea value={f.bio} onChange={(e) => setF({ ...f, bio: e.target.value })} /></div>
        <div className="grid-2">
          <div className="field"><label>License number *</label><input type="text" value={f.license} onChange={(e) => setF({ ...f, license: e.target.value })} />{errors.license && <p className="error">{errors.license}</p>}</div>
          <div className="field"><label>Booking / Linktree URL *</label><input type="url" value={f.bookingUrl} onChange={(e) => setF({ ...f, bookingUrl: e.target.value })} />{errors.bookingUrl && <p className="error">{errors.bookingUrl}</p>}</div>
          <div className="field"><label>City</label><input type="text" value={f.city} onChange={(e) => setF({ ...f, city: e.target.value })} />{errors.city && <p className="error">{errors.city}</p>}</div>
          <div className="field"><label>ZIP</label><input type="text" value={f.zip} onChange={(e) => setF({ ...f, zip: e.target.value })} />{errors.zip && <p className="error">{errors.zip}</p>}</div>
        </div>

        <h2>Specializations *</h2>
        {errors.specs && <p className="error">{errors.specs}</p>}
        {specRows.map((s) => (
          <label className="option" key={s.id}>
            <input type="checkbox" checked={specs.includes(s.id)} onChange={() => toggleSpec(s.id)} /> {s.name}
          </label>
        ))}
        <div className="option" style={{ alignItems: 'center', gap: '0.6rem' }}>
          <label htmlFor="other-spec" style={{ marginBottom: 0, color: 'var(--champagne)' }}>Other:</label>
          <input
            id="other-spec" type="text" style={{ flex: 1 }}
            placeholder="Type a specialization that isn't listed"
            value={f.otherSpec} onChange={(e) => setF({ ...f, otherSpec: e.target.value })}
          />
        </div>
        <p className="hint">Shown on your profile but not used for matching until an administrator adds it to the list (US-11).</p>

        <h2>Services & prices</h2>
        {services.map((s, i) => (
          <div className="card" key={i}>
            <div className="grid-2">
              <div className="field" style={{ marginBottom: '0.4rem' }}>
                <label>Service name</label>
                <input type="text" value={s.name} onChange={(e) => setServices(services.map((x, j) => (j === i ? { ...x, name: e.target.value } : x)))} />
                {errors[`svc${i}`] && <p className="error">{errors[`svc${i}`]}</p>}
              </div>
              <div className="field" style={{ marginBottom: '0.4rem' }}>
                <label>Price ($)</label>
                <input type="number" min="0" value={s.price} onChange={(e) => setServices(services.map((x, j) => (j === i ? { ...x, price: e.target.value } : x)))} />
              </div>
            </div>
            <div className="field" style={{ marginBottom: '0.4rem' }}>
              <label>Description</label>
              <input type="text" value={s.description} onChange={(e) => setServices(services.map((x, j) => (j === i ? { ...x, description: e.target.value } : x)))} />
            </div>
            {services.length > 1 && <button type="button" className="btn btn--small btn--danger" onClick={() => setServices(services.filter((_, j) => j !== i))}>Remove</button>}
          </div>
        ))}
        <button type="button" className="btn btn--ghost btn--small" onClick={() => setServices([...services, { name: '', description: '', price: '' }])}>+ Add service</button>

        <h2>Portfolio photos</h2>
        <p className="muted">5 photo URLs required per specialization before your profile goes live (one URL per line). Upload-to-Storage wiring is the next backend task — edits are validated here but not persisted yet.</p>
        {specs.map((sp) => (
          <div className="field" key={sp}>
            <label>{specLabel(sp)} — {((photos[sp] || '').split('\n').filter((x) => x.trim()).length)}/5 photos</label>
            <textarea value={photos[sp] || ''} onChange={(e) => setPhotos({ ...photos, [sp]: e.target.value })} placeholder={'https://…/photo1.jpg\nhttps://…/photo2.jpg'} />
            {errors[`photo-${sp}`] && <p className="error">{errors[`photo-${sp}`]}</p>}
          </div>
        ))}
        {warnings.length > 0 && (
          <p className="form-note">⚠ Incomplete portfolio: {warnings.map(([sp]) => specLabel(sp)).join(', ')} — 5 photos each required to go live.</p>
        )}

        <h2>Weekly availability</h2>
        {errors.avail && <p className="error">{errors.avail}</p>}
        {DAYS.map((d) => (
          <div className="option" key={d} style={{ alignItems: 'center', gap: '0.6rem' }}>
            <input type="checkbox" checked={avail[d].on} onChange={(e) => setAvail({ ...avail, [d]: { ...avail[d], on: e.target.checked } })} />
            <span style={{ width: '2.6rem' }}>{dayName(d)}</span>
            {avail[d].on && (
              <>
                <input type="time" value={avail[d].start} onChange={(e) => setAvail({ ...avail, [d]: { ...avail[d], start: e.target.value } })} style={{ width: '7rem' }} />
                <span>–</span>
                <input type="time" value={avail[d].end} onChange={(e) => setAvail({ ...avail, [d]: { ...avail[d], end: e.target.value } })} style={{ width: '7rem' }} />
              </>
            )}
          </div>
        ))}

        <button className="btn" type="submit" style={{ marginTop: '0.8rem' }}>Save profile</button>
        {saved && <p className="form-note form-note--ok" style={{ marginTop: '0.7rem' }}>✓ Profile saved to the live database.</p>}
        {serverErr && <p className="error">{serverErr}</p>}
      </form>
    </>
  );
}
