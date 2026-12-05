import { StarRating } from './Stars.jsx';

export default function ReviewList({ reviews }) {
  if (!reviews.length) return <p className="muted">No reviews yet — be the first after your appointment.</p>;
  return (
    <div>
      {reviews.map((r) => (
        <div className="card" key={r.id}>
          <p><StarRating value={r.rating} /> <span className="muted">· {r.anonymous ? 'Anonymous User' : r.author} · {r.createdAt}</span></p>
          <p>{r.comment}</p>
          {r.photos?.length > 0 && (
            <div className="photo-grid" style={{ maxWidth: '24rem' }}>
              {r.photos.map((u) => <img key={u} src={u} alt="Review photo" loading="lazy" />)}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
