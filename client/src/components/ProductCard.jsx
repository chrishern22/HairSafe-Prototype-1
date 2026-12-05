const TIER_LABEL = { budget: 'Budget', mid_range: 'Mid-Range', high_end: 'High-End' };

export default function ProductCard({ product }) {
  if (!product) return null;
  return (
    <div className="card">
      <p className="badge badge--license">{TIER_LABEL[product.tier]}</p>
      <h3 style={{ marginTop: '0.2rem' }}>{product.name}</h3>
      <p className="muted">{product.brand}</p>
      <p style={{ fontSize: '0.88rem' }}>{product.reason}</p>
      <p><a href={product.url} target="_blank" rel="noreferrer">View product ↗</a></p>
    </div>
  );
}
