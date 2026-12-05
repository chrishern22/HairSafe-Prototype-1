import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';
import { rankStylists } from '../data/recs.js';
import { inArea, STYLISTS } from '../data/mock.js';
import StylistCard from '../components/StylistCard.jsx';
import FilterBar from '../components/FilterBar.jsx';

export default function StylistsPage() {
  const { quiz } = useApp();
  const [view, setView] = useState('top3'); // top3 | all
  const [filters, setFilters] = useState({ price: 'any', distance: '75', day: 'any' });

  const ranked = useMemo(() => rankStylists(quiz), [quiz]);

  const applyFilters = (list) =>
    list.filter((s) => {
      const min = Math.min(...s.services.map((x) => x.price));
      if (filters.price === 'lt50' && min >= 50) return false;
      if (filters.price === '50-100' && (min < 50 || min > 100)) return false;
      if (filters.price === 'gt100' && min <= 100) return false;
      if (s.distanceMiles > Number(filters.distance)) return false;
      if (filters.day !== 'any' && !s.availability.some((a) => a.day === Number(filters.day))) return false;
      return true;
    });

  const shown = applyFilters(view === 'top3' ? ranked.slice(0, 3) : ranked);
  const excluded = STYLISTS.filter((s) => s.status !== 'locked' && !inArea(s)).length;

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

      {shown.length === 0 && <p className="muted">No stylists match those filters — try widening them.</p>}
      {shown.map((s) => <StylistCard key={s.id} stylist={s} />)}

      {view === 'all' && excluded > 0 && (
        <p className="muted" style={{ marginTop: '0.5rem' }}>
          ⓘ {excluded} stylist{excluded === 1 ? ' is' : 's are'} hidden — outside the 75-mile range (Sacramento).
        </p>
      )}
    </>
  );
}
