import { useEffect, useState } from 'react';
import { apiGet } from '../api.js';
import StylistCard from '../components/StylistCard.jsx';
import FilterBar from '../components/FilterBar.jsx';

export default function StylistsPage() {
  const [stylists, setStylists] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    apiGet('/api/stylists').then(setStylists).catch((e) => setError(e.message));
  }, []);

  return (
    <>
      <h1>Find Stylists</h1>
      <p className="muted">
        US-02 / US-03 — single directory ranked by quiz match and star rating,
        with filters for price, location, and availability.
      </p>
      <FilterBar />
      {error && <p className="muted">API not reachable — start the api package to see sample stylists ({error}).</p>}
      {stylists?.map((s) => <StylistCard key={s.id} stylist={s} />)}
    </>
  );
}
