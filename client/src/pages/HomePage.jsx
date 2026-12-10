import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';
import { get } from '../lib/api.js';
import { DEMO_QUIZ } from '../data/quiz.js';
import { quizToIds } from '../context/AppContext.jsx';
import { HAIR_TYPES, HAIR_ISSUES } from '../data/static.js';
import StylistCard from '../components/StylistCard.jsx';
import Icon from '../components/Icon.jsx';

const STEPS = [
  { icon: 'sparkle', title: 'Tell us about your hair', body: 'A 15-question quiz on type, breakage, heat habits, and goals — takes two minutes.' },
  { icon: 'pin', title: 'Meet your top 3', body: 'Licensed Chico-area stylists within 75 miles, matched to your hair and ranked by real reviews.' },
  { icon: 'link', title: 'Book on their site', body: 'Tap through to the stylist\'s own booking page or Linktree — HairSafe never touches your payment.' },
];

const FEATURES = [
  { icon: 'shield', title: 'License-verified', body: 'Every stylist lists a California cosmetology license number.' },
  { icon: 'comb', title: 'Hair-type matched', body: 'Recommendations fit your texture, concerns, and styling habits.' },
  { icon: 'calendar', title: 'Never miss an appointment', body: 'Record bookings, get a 15-minute reminder, add to Google Calendar.' },
  { icon: 'book', title: 'Learn the basics', body: 'The top 20 hair-care questions, answered and sourced.' },
];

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
    get('/stylists?mode=top3').then((d) => setTop3(d.stylists)).catch(() => {});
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
        <div className="hero__ornament" aria-hidden="true">
          <Icon name="scissors" size={34} />
        </div>
        <p className="hero__eyebrow">Chico · California</p>
        <h1 className="hero__title">Find the right stylist<br />for <em>your</em> hair.</h1>
        <p className="hero__sub">Licensed local stylists matched to your hair type — book on their own site. No account needed to browse.</p>

        {slides.length > 0 && (
          <div className="hero-carousel" aria-label="Featured stylists">
            <div className="hero-ring" aria-hidden="true" />
            {slides.map((s, i) => (
              <Link
                key={s.id} to={`/stylists/${s.id}`}
                className={`hero-slide ${i === frame ? 'hero-slide--on' : ''}`}
                aria-hidden={i !== frame}
              >
                <img src={s.src} alt={s.name} />
                <span className="hero-slide__name">{s.name}</span>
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

      <section className="section">
        <h2 className="section__title">How it works</h2>
        <div className="grid-3">
          {STEPS.map((s, i) => (
            <div className="card feature-card" key={s.title}>
              <span className="feature-card__num">{i + 1}</span>
              <span className="feature-card__icon"><Icon name={s.icon} /></span>
              <h3>{s.title}</h3>
              <p className="muted">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      {loggedIn && role === 'customer' && !quiz && (
        <div className="card card--gold">
          <p>Welcome back{user?.displayName ? `, ${user.displayName}` : ''} — take the quiz to unlock stylist and product matches for your hair.</p>
          <Link className="btn btn--small" to="/quiz">Take the 15-question quiz →</Link>
        </div>
      )}

      {top3.length > 0 && (
        <section className="section">
          <h2 className="section__title">
            {role === 'customer' ? 'Your top 3 stylists' : 'Top-rated stylists near Chico'}
          </h2>
          <p className="muted">
            {role === 'customer'
              ? `Matched to your quiz${quiz ? '' : ' (demo quiz — take yours for a personal match)'} · within 75 miles${user?.zip ? ` of ${user.zip}` : ''}.`
              : 'Ranked by reviews · licensed · within 75 miles of Chico.'}
          </p>
          {top3.map((s) => <StylistCard key={s.id} stylist={s} />)}
          <p><Link to="/stylists">See all stylists within 75 miles →</Link></p>
        </section>
      )}

      <section className="section">
        <h2 className="section__title">Why HairSafe</h2>
        <div className="grid-2">
          {FEATURES.map((f) => (
            <div className="card feature-card" key={f.title}>
              <span className="feature-card__icon"><Icon name={f.icon} /></span>
              <h3>{f.title}</h3>
              <p className="muted">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {role === 'customer' && quiz && (
        <div className="card">
          <h3 style={{ marginTop: 0 }}>Your profile</h3>
          <p>Hair type: <strong>{hairType || '—'}</strong></p>
          <p>Concerns: {derived.issues.map((i) => HAIR_ISSUES.find((x) => x.id === i)?.label).join(', ') || '—'}</p>
          <p>Saved stylists: {savedStylistIds.length ? savedStylistIds.map((id) => all.find((s) => s.id === id)?.displayName || 'Saved stylist').join(' · ') : 'none yet — tap ♥ on a stylist card'}</p>
        </div>
      )}

      {role === 'stylist' && (
        <div className="card card--gold">
          <p>You're logged in as a stylist. Manage your profile, license, and portfolio:</p>
          <Link className="btn btn--small" to="/stylist-dashboard">Open Stylist Dashboard →</Link>
        </div>
      )}

      <p className="home-foot muted">Booking and payment always happen on the stylist's own platform — HairSafe never stores payment information or home addresses.</p>
    </>
  );
}
