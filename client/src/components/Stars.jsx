export function StarRating({ value, count }) {
  const full = Math.round(value);
  return (
    <span className="stars" title={`${value.toFixed(1)} out of 5`}>
      {'★'.repeat(full)}<span className="dim">{'★'.repeat(5 - full)}</span>
      {count != null && <span className="muted"> {value.toFixed(1)} ({count} review{count === 1 ? '' : 's'})</span>}
    </span>
  );
}

export function StarInput({ value, onChange, error }) {
  return (
    <div>
      <div className="star-input" role="radiogroup" aria-label="Star rating">
        {[1, 2, 3, 4, 5].map((n) => (
          <button key={n} type="button" className={n <= value ? 'on' : ''} onClick={() => onChange(n)} aria-label={`${n} stars`}>
            ★
          </button>
        ))}
      </div>
      {error && <p className="error">{error}</p>}
    </div>
  );
}
