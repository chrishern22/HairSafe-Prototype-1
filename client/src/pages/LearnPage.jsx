import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';
import { Accordion } from '../components/Accordion.jsx';
import { QNA } from '../data/mock.js';
import { recommendedArticles } from '../data/recs.js';

export default function LearnPage() {
  const { quiz } = useApp();
  const picks = quiz ? recommendedArticles(quiz) : [];

  return (
    <>
      <h1 className="page-title">Learn</h1>
      <p className="page-sub">US-06 — the top 20 hair-care questions, free for everyone. Sources cited on every answer.</p>

      <h2>Recommended education for you</h2>
      {quiz ? (
        picks.length ? <Accordion items={picks} /> : <p className="muted">No targeted tips for your answers — the full Q&amp;A below still covers the basics.</p>
      ) : (
        <p className="muted"><Link to="/quiz">Take the quiz</Link> to see tips matched to your hair type and concerns.</p>
      )}

      <h2>Top 20 hair-care Q&amp;A</h2>
      <Accordion items={QNA} />
    </>
  );
}
