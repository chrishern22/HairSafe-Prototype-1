import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp, quizToIds } from '../context/AppContext.jsx';
import { get } from '../lib/api.js';
import { Accordion } from '../components/Accordion.jsx';

export default function LearnPage() {
  const { quiz, reference } = useApp();
  const [top20, setTop20] = useState([]);
  const [picks, setPicks] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    get('/education')
      .then((d) => { setTop20(d.articles); setError(null); })
      .catch((e) => setError(e.message));
  }, []);

  useEffect(() => {
    const ids = quiz?.ids || (quiz?.derived && reference ? quizToIds(quiz.derived, reference) : null);
    if (!ids?.hairTypeId && !ids?.issueIds?.length) { setPicks([]); return; }
    const params = new URLSearchParams({ targeted: '1' });
    if (ids.hairTypeId) params.set('hair_type_id', ids.hairTypeId);
    get(`/education?${params}`)
      .then((d) => {
        // keep articles matching hair type OR any identified concern
        const issueSet = new Set(ids.issueIds || []);
        setPicks(d.articles.filter((a) => a.hairTypeId === ids.hairTypeId || issueSet.has(a.hairIssueId)));
      })
      .catch(() => {});
  }, [quiz, reference]);

  return (
    <>
      <h1 className="page-title">Learn</h1>
      <p className="page-sub">US-06 — the top 20 hair-care questions, free for everyone. Sources cited on every answer.</p>

      {error && <p className="form-note form-note--err">Couldn't reach the API — {error}. Start the backend on :3000.</p>}

      <h2>Recommended education for you</h2>
      {quiz ? (
        picks.length ? <Accordion items={picks} /> : <p className="muted">No targeted tips for your answers — the full Q&amp;A below still covers the basics.</p>
      ) : (
        <p className="muted"><Link to="/quiz">Take the quiz</Link> to see tips matched to your hair type and concerns.</p>
      )}

      <h2>Top 20 hair-care Q&amp;A</h2>
      <Accordion items={top20} />
    </>
  );
}
