import { useEffect, useState } from 'react';
import { apiGet } from '../api.js';
import QnAList from '../components/QnAList.jsx';

export default function LearnPage() {
  const [items, setItems] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    apiGet('/api/qna').then(setItems).catch((e) => setError(e.message));
  }, []);

  return (
    <>
      <h1>Learn</h1>
      <p className="muted">
        US-04 — top 20 hair-care questions, plus tips personalized from quiz
        results (personalization placeholder).
      </p>
      {error && <p className="muted">API not reachable — start the api package to see the Q&amp;A ({error}).</p>}
      {items && <QnAList items={items} />}
    </>
  );
}
