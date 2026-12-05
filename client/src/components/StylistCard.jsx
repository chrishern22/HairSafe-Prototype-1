import { Link } from 'react-router-dom';
import { StarRating } from './Stars.jsx';
import { useApp } from '../context/AppContext.jsx';

export default function StylistCard({ stylist }) {
  const { role, loggedIn, savedStylistIds, toggleSave } = useApp();
  const rating = stylist.avgRating ?? 0;
  const count = stylist.reviewCount ?? 0;
  const saved = savedStylistIds.includes(stylist.id);
  const minPrice = stylist.services.length ? Math.min(...stylist.services.map((s) => s.price)) : 0;

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem' }}>
        <strong><Link to={`/stylists/${stylist.id}`}>{stylist.displayName}</Link></strong>
        {loggedIn && role === 'customer' && (
          <button
            className={`heart ${saved ? 'heart--saved' : ''}`}
            title={saved ? 'Remove from saved stylists' : 'Save stylist'}
            onClick={() => toggleSave(stylist.id)}
          >{saved ? '♥' : '♡'}</button>
        )}
      </div>
      <p className="muted">
        {stylist.city} · {stylist.distanceMiles ?? '—'} mi away · from ${minPrice}
      </p>
      <p><StarRating value={rating} count={count} /></p>
      <p>
        {stylist.specializations.map((s) => <span key={s.id} className="tag">{s.name}</span>)}
      </p>
      <p className="badge badge--license">🪪 Licensed · {stylist.licenseNumber}</p>
      {stylist.status === 'warned' && <p className="badge badge--warned">⚠ Rating monitor: warned</p>}
      <p style={{ marginTop: '0.4rem' }}><Link to={`/stylists/${stylist.id}`}>View Profile →</Link></p>
    </div>
  );
}
