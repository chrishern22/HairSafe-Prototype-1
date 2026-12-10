import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { StarRating } from '../components/Stars.jsx';
import ReviewList from '../components/ReviewList.jsx';
import { useApp } from '../context/AppContext.jsx';
import { get } from '../lib/api.js';
import { dayName } from '../data/static.js';

export default function StylistProfilePage() {
  const { id } = useParams();
  const { myReviews } = useApp();
  const [stylist, setStylist] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    setStylist(null); setError(null);
    get(`/stylists/${id}`)
      .then(setStylist)
      .catch((e) => setError(e.status === 404 ? 'not-found' : e.message));
  }, [id]);

  if (error === 'not-found') {
    return (
      <>
        <h1 className="page-title">Stylist Profile</h1>
        <p className="muted">Stylist not found. <Link to="/stylists">Back to directory</Link></p>
      </>
    );
  }
  if (error) {
    return (
      <>
        <h1 className="page-title">Stylist Profile</h1>
        <p className="form-note form-note--err">Couldn't reach the API — {error}. Start the backend on :3000.</p>
      </>
    );
  }
  if (!stylist) return <><h1 className="page-title">Stylist Profile</h1><p className="muted">Loading…</p></>;

  const apiReviews = stylist.reviews || [];
  const extra = myReviews.filter((r) => r.stylistId === stylist.id && !apiReviews.some((x) => x.id === r.id));
  const reviews = [...extra, ...apiReviews];
  const rating = stylist.avgRating || 0;

  return (
    <>
      <h1 className="page-title">Stylist Profile</h1>
      <div className="profile-head">
        {stylist.photoUrl && <img className="profile-avatar" src={stylist.photoUrl} alt={`${stylist.displayName} profile`} />}
        <div>
          <h2 style={{ marginTop: 0 }}>{stylist.displayName}</h2>
          <p className="muted">
            {stylist.city}, CA {stylist.zip} · {stylist.distanceMiles ?? '—'} mi away
          </p>
        </div>
      </div>
      <p><StarRating value={rating} count={stylist.reviewCount} /></p>
      <p className="badge badge--license">🪪 License {stylist.licenseNumber}</p>
      {stylist.status === 'warned' && <p className="badge badge--warned">⚠ Rating monitor: warned</p>}

      <div className="card" style={{ marginTop: '0.75rem' }}>
        <p>{stylist.bio}</p>
        <p>
          {stylist.specializations.map((s) => <span key={s.id} className="tag">{s.name}</span>)}
          {stylist.otherSpecialization && <span className="tag">{stylist.otherSpecialization}</span>}
        </p>
      </div>

      <a className="btn" href={stylist.bookingUrl} target="_blank" rel="noreferrer">
        Book on Stylist's Site / Linktree ↗
      </a>
      <p className="muted" style={{ marginTop: '0.4rem' }}>
        Booking and payment happen safely on the stylist's own platform — HairSafe never collects payment information.
      </p>

      <h2>Portfolio</h2>
      {(stylist.portfolio || []).map((grp) => (
        <section key={grp.specialization.id}>
          <h3>{grp.specialization.name}</h3>
          <div className="photo-grid">
            {grp.photos.map((u) => <img key={u} src={u} alt={`${grp.specialization.name} example`} loading="lazy" />)}
          </div>
        </section>
      ))}

      <h2>Services & prices</h2>
      <div className="card">
        <ul>
          {stylist.services.map((s) => (
            <li key={s.id || s.name} style={{ marginBottom: '0.35rem' }}>
              <strong>{s.name}</strong> — ${s.price} <span className="muted">· {s.description}</span>
            </li>
          ))}
        </ul>
      </div>

      <h2>Weekly availability</h2>
      <div className="card">
        <ul>
          {stylist.availability.map((a) => (
            <li key={a.day}>{dayName(a.day)} · {a.start} – {a.end}</li>
          ))}
        </ul>
      </div>

      <h2>Reviews</h2>
      <ReviewList reviews={reviews} />
      <p className="muted">Want to share your experience? <Link to="/appointments">Leave a review</Link> (login required).</p>
    </>
  );
}
