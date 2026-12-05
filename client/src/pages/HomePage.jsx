import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';
import { get } from '../lib/api.js';
import { DEMO_QUIZ } from '../data/quiz.js';
import { quizToIds } from '../context/AppContext.jsx';
import { HAIR_TYPES, HAIR_ISSUES } from '../data/static.js';
import StylistCard from '../components/StylistCard.jsx';

export default function HomePage() {
  const { role, user, quiz, savedStylistIds, reference } = useApp();
  const [top3, setTop3] = useState([]);
  const [all, setAll] = useState([]);
  const derived = quiz?.derived || DEMO_QUIZ;
  const hairType = HAIR_TYPES.find((t) => t.id === derived.hairType)?.label;

  useEffect(() => {
    if (role !== 'customer') return;
    const ids = quiz?.ids || (reference ? quizToIds(DEMO_QUIZ, reference) : null);
    const params = new URLSearchParams({ mode: 'top3' });
    if (ids?.hairTypeId) params.set('hair_type_id', ids.hairTypeId);
    if (ids?.specIds?.length) params.set('specialization_ids', ids.specIds.join(','));
    get(`/stylists?${params}`).then((d) => setTop3(d.stylists)).catch(() => {});
    get('/stylists').then((d) => setAll(d.stylists)).catch(() => {});
  }, [role, quiz, reference]);

  return (
    <>
      <h1 className="page-title">Home</h1>
      <div className="hero">
        <h2>Find the right stylist for your hair — no guesswork.</h2>
        <p className="muted">Take the 15-question quiz or browse licensed Chico-area stylists. Booking and payment always happen on the stylist's own site.</p>
        <div className="cta">
          <Link className="btn" to="/stylists">Browse Stylists</Link>
          <Link className="btn btn--ghost" to="/learn">Hair Care Q&amp;A</Link>
          <Link className="btn btn--ghost" to="/quiz">Take the Quiz</Link>
        </div>
      </div>

      {role === 'customer' && (
        <>
          <h2>My Top 3 Stylists</h2>
          <p className="muted">Matched to your quiz{quiz ? '' : ' (demo quiz — take yours for a personal match)'} · within 75 miles{user?.zip ? ` of ${user.zip}` : ''}.</p>
          {top3.map((s) => <StylistCard key={s.id} stylist={s} />)}
          <h2>Saved preferences</h2>
          <div className="card">
            <p>Hair type: <strong>{hairType || '—'}</strong></p>
            <p>Concerns: {derived.issues.map((i) => HAIR_ISSUES.find((x) => x.id === i)?.label).join(', ') || '—'}</p>
            <p>Saved stylists: {savedStylistIds.length ? savedStylistIds.map((id) => all.find((s) => s.id === id)?.displayName || 'Saved stylist').join(' · ') : 'none yet — tap ♥ on a stylist card'}</p>
          </div>
        </>
      )}

      {role === 'stylist' && (
        <div className="card card--gold">
          <p>You're logged in as a stylist. Manage your profile, license, and portfolio:</p>
          <Link className="btn btn--small" to="/stylist-dashboard">Open Stylist Dashboard →</Link>
        </div>
      )}
    </>
  );
}
