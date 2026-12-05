import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';
import StylistCard from '../components/StylistCard.jsx';
import { rankStylists, DEMO_QUIZ } from '../data/recs.js';
import { HAIR_TYPES, HAIR_ISSUES, STYLISTS } from '../data/mock.js';

export default function HomePage() {
  const { role, user, quiz, savedStylistIds } = useApp();
  const top3 = rankStylists(quiz || DEMO_QUIZ).slice(0, 3);
  const hairType = HAIR_TYPES.find((t) => t.id === (quiz || DEMO_QUIZ).hairType)?.label;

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
            <p>Concerns: {(quiz || DEMO_QUIZ).issues.map((i) => HAIR_ISSUES.find((x) => x.id === i)?.label).join(', ') || '—'}</p>
            <p>Saved stylists: {savedStylistIds.length ? savedStylistIds.map((id) => STYLISTS.find((s) => s.id === id)?.displayName).join(' · ') : 'none yet — tap ♥ on a stylist card'}</p>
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
