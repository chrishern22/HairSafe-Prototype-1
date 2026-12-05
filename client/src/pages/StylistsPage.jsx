import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';
import { get } from '../lib/api.js';
import { quizToIds } from '../context/AppContext.jsx';
import StylistCard from '../components/StylistCard.jsx';
import FilterBar from '../components/FilterBar.jsx';

export default function StylistsPage() {
  const { quiz, reference } = useApp();
  const [view, setView] = useState('top3'); // top3 | all
  const [filters, setFilters] = useState({ price: 'any', distance: '75', day: 'any' });
  const [stylists, setStylists] = useState([]);
  const [meta, setMeta] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const params = new URLSearchParams({ mode: view === 'top3' ? 'top3' : 'all', maxDistance: filters.distance });
    if (filters.price === 'lt50') params.set('maxPrice', '50');
    if (filters.price === '50-100') { params.set('minPrice', '50'); params.set('maxPrice', '100'); }
    if (filters.price === 'gt100') params.set('minPrice', '100');
    if (filters.day !== 'any') params.set('dayOfWeek', filters.day);
    const ids = quiz?.ids || (quiz === undefined && reference ? null : quizToIds(quiz?.derived || null, reference));
    if (view === 'top3' && ids) {
      if (ids.hairTypeId) params.set('hair_type_id', ids.hairTypeId);
      if (ids.specIds.length) params.set('specialization_ids', ids.specIds.join(','));
    }
    setLoading(true);
    get(`/stylists?${params}`)
      .then((d) => { setStylists(d.stylists); setMeta(d.meta); setError(null); })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [view, filters, quiz, reference]);

  return (
    <>
      <h1 className="page-title">Find Stylists</h1>
      <p className="page-sub">
        US-02 / US-03 / US-07 — top 3 matched stylists first, or all stylists within 75 miles.
        No account needed to browse or book.
      </p>

      <div className="tabs">
        <button className={`tab ${view === 'top3' ? 'tab--active' : ''}`} onClick={() => setView('top3')}>
          Top 3{quiz ? ' for you' : ''}
        </button>
        <button className={`tab ${view === 'all' ? 'tab--active' : ''}`} onClick={() => setView('all')}>
          View all within 75 miles
        </button>
      </div>

      {!quiz && view === 'top3' && (
        <p className="muted">Sorted by rating — <Link to="/quiz">take the quiz</Link> for matches to your hair type.</p>
      )}

      <FilterBar filters={filters} onChange={setFilters} />

      {loading && <p className="muted">Loading stylists…</p>}
      {error && <p className="form-note form-note--err">Couldn't reach the API — {error}. Start the backend on :3000.</p>}
      {!loading && !error && stylists.length === 0 && <p className="muted">No stylists match those filters — try widening them.</p>}
      {stylists.map((s) => <StylistCard key={s.id} stylist={s} />)}

      {view === 'all' && meta?.excludedOutOfRange > 0 && (
        <p className="muted" style={{ marginTop: '0.5rem' }}>
          ⓘ {meta.excludedOutOfRange} stylist{meta.excludedOutOfRange === 1 ? ' is' : 's are'} hidden — outside the 75-mile range (Sacramento).
        </p>
      )}
    </>
  );
}
