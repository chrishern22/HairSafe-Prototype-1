import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { apiGet } from '../api.js';

export default function StylistProfilePage() {
  const { id } = useParams();
  const [stylist, setStylist] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    apiGet(`/api/stylists/${id}`).then(setStylist).catch((e) => setError(e.message));
  }, [id]);

  if (error) {
    return (
      <>
        <h1>Stylist</h1>
        <p className="muted">Could not load this profile ({error}). <Link to="/stylists">Back to directory</Link></p>
      </>
    );
  }
  if (!stylist) return <p className="muted">Loading…</p>;

  return (
    <>
      <h1>{stylist.displayName}</h1>
      <p className="muted">
        {stylist.location} · {'$'.repeat(stylist.priceTier)} · ★ {stylist.averageRating} ({stylist.reviewCount} reviews)
      </p>
      <div className="card">
        <p>{stylist.bio}</p>
        <p>{stylist.specialties.map((t) => <span key={t} className="tag">{t}</span>)}</p>
      </div>
      <div className="card">
        <h2>Services</h2>
        <ul>
          {stylist.services.map((s) => (
            <li key={s.name}>{s.name} — ${s.price} · {s.durationMin} min</li>
          ))}
        </ul>
      </div>
      <div className="card">
        <p className="muted">
          US-05 — this link sends the customer to the stylist&apos;s own booking
          page. HairSafe never handles payments.
        </p>
        <a href={stylist.bookingUrl} target="_blank" rel="noreferrer">Book on stylist&apos;s site ↗</a>
      </div>
      <div className="card">
        <h2>Reviews</h2>
        <p className="muted">US-10 — ratings and reviews will render here.</p>
      </div>
    </>
  );
}
