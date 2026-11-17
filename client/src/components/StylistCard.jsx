import { Link } from 'react-router-dom';

// US-02 — directory card: rating, location, price tier, specialties.
export default function StylistCard({ stylist }) {
  return (
    <div className="card">
      <Link to={`/stylists/${stylist.id}`}><strong>{stylist.displayName}</strong></Link>
      <p className="muted">
        {stylist.location} · {'$'.repeat(stylist.priceTier)} · ★ {stylist.averageRating} ({stylist.reviewCount} reviews)
      </p>
      <p>{stylist.specialties.map((t) => <span key={t} className="tag">{t}</span>)}</p>
    </div>
  );
}
