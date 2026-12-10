import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';
import { get } from '../lib/api.js';
import { DEMO_QUIZ } from '../data/quiz.js';
import { quizToIds } from '../context/AppContext.jsx';
import { HAIR_TYPES, HAIR_ISSUES } from '../data/static.js';
import StylistCard from '../components/StylistCard.jsx';

// Level 3 §4c #1 — public Home: headline, rotating stylist pictures, and
// three actions. Stylists are at the front of the page.
export default function HomePage() {
  const { role, user, quiz, savedStylistIds, reference, loggedIn } = useApp();
  const [top3, setTop3] = useState([]);
  const [all, setAll] = useState([]);
  const [frame, setFrame] = useState(0);
  const derived = quiz?.derived || DEMO_QUIZ;
  const hairType = HAIR_TYPES.find((t) => t.id === derived.hairType)?.label;

  useEffect(() => {
    get('/stylists?mode=all').then((d) => setAll(d.stylists)).catch(() => {});
  }, []);

  useEffect(() => {
    if (role !== 'customer') return;
    const ids = quiz?.ids || (reference ? quizToIds(DEMO_QUIZ, reference) : null);
    const params = new URLSearchParams({ mode: 'top3' });
    if (ids?.hairTypeId) params.set('hair_type_id', ids.hairTypeId);
    if (ids?.specIds?.length) params.set('specialization_ids', ids.specIds.join(','));
    get(`/stylists?${params}`).then((d) => setTop3(d.stylists)).catch(() => {});
  }, [role, quiz, reference]);

  // Rotation pool: stylist profile photos, falling back to portfolio previews.
  const slides = useMemo(
    () => all
      .map((s) => ({ src: s.photoUrl || s.previewPhoto, name: s.displayName, id: s.id }))
      .filter((s) => s.src),
    [all],
  );
  useEffect(() => {
    if (slides.length < 2) return undefined;
    const t = setInterval(() => setFrame((f) => (f + 1) % slides.length), 4000);
    return () => clearInterval(t);
  }, [slides.length]);

  return (
    <>
      <div className="hero">
        <h1 className="hero__title">Find the right stylist for your hair — no guesswork.</h1>
        <p className="muted">Browse licensed Chico-area stylists, take the 15-question quiz for personal matches, or jump straight to booking on the stylist's own site.</p>

        {slides.length > 0 && (
          <div className="hero-carousel" aria-label="Featured stylists">
            {slides.map((s, i) => (
              <Link
                key={s.id} to={`/stylists/${s.id}`}
                className={`hero-slide ${i === frame ? 'hero-slide--on' : ''}`}
                aria-hidden={i !== frame}
              >
                <img src={s.src} alt={s.name} />
                <span>{s.name}</span>
              </Link>
            ))}
            <div className="hero-dots">
              {slides.map((s, i) => (
                <button
                  key={s.id} aria-label={`Show ${s.name}`}
                  className={i === frame ? 'on' : ''}
                  onClick={(e) => { e.preventDefault(); setFrame(i); }}
                />
              ))}
            </div>
          </div>
        )}

        <div className="cta">
          <Link className="btn" to="/stylists">Browse Stylists</Link>
          <Link className="btn btn--ghost" to="/learn">Hair Care Q&amp;A</Link>
          <Link className="btn btn--ghost" to="/quiz">Take the Quiz</Link>
        </div>
      </div>

      {loggedIn && role === 'customer' && !quiz && (
        <div className="card card--gold">
          <p>Welcome back{user?.displayName ? `, ${user.displayName}` : ''} — take the quiz to unlock stylist and product matches for your hair.</p>
          <Link className="btn btn--small" to="/quiz">Take the 15-question quiz →</Link>
        </div>
      )}

      {role === 'customer' && top3.length > 0 && (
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
