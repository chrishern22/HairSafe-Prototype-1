import { Link, useParams } from 'react-router-dom';
import { StarRating } from '../components/Stars.jsx';
import ReviewList from '../components/ReviewList.jsx';
import { STYLISTS, SPECIALIZATIONS, avgRating, stylistReviews, dayName } from '../data/mock.js';
import { useApp } from '../context/AppContext.jsx';

const specName = (id) => SPECIALIZATIONS.find((s) => s.id === id)?.name || id;

export default function StylistProfilePage() {
  const { id } = useParams();
  const { allReviews } = useApp();
  const stylist = STYLISTS.find((s) => s.id === id);

  if (!stylist) {
    return (
      <>
        <h1 className="page-title">Stylist Profile</h1>
        <p className="muted">Stylist not found. <Link to="/stylists">Back to directory</Link></p>
      </>
    );
  }

  const reviews = allReviews.filter((r) => r.stylistId === stylist.id);
  const rating = avgRating(stylist.id);

  return (
    <>
      <h1 className="page-title">Stylist Profile</h1>
      <h2 style={{ marginTop: 0 }}>{stylist.displayName}</h2>
      <p className="muted">
        {stylist.city}, CA {stylist.zip} · {stylist.distanceMiles} mi away
      </p>
      <p><StarRating value={rating} count={reviews.length} /></p>
      <p className="badge badge--license">🪪 License {stylist.licenseNumber}</p>
      {stylist.status === 'warned' && <p className="badge badge--warned">⚠ Rating monitor: warned</p>}

      <div className="card" style={{ marginTop: '0.75rem' }}><p>{stylist.bio}</p></div>

      <a className="btn" href={stylist.bookingUrl} target="_blank" rel="noreferrer">
        Book on Stylist's Site / Linktree ↗
      </a>
      <p className="muted" style={{ marginTop: '0.4rem' }}>
        Booking and payment happen safely on the stylist's own platform — HairSafe never collects payment information.
      </p>

      <h2>Portfolio</h2>
      {stylist.specializations.map((spec) => (
        <section key={spec}>
          <h3>{specName(spec)}</h3>
          <div className="photo-grid">
            {(stylist.portfolio[spec] || []).map((u) => <img key={u} src={u} alt={`${specName(spec)} example`} loading="lazy" />)}
          </div>
        </section>
      ))}

      <h2>Services & prices</h2>
      <div className="card">
        <ul>
          {stylist.services.map((s) => (
            <li key={s.name} style={{ marginBottom: '0.35rem' }}>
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
