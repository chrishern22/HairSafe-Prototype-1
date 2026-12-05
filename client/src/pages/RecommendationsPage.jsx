import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp, quizToIds } from '../context/AppContext.jsx';
import { get } from '../lib/api.js';
import { DEMO_QUIZ } from '../data/quiz.js';
import StylistCard from '../components/StylistCard.jsx';
import ProductCard from '../components/ProductCard.jsx';

const STEP_LABEL = { cleaning: 'Cleaning', conditioning: 'Conditioning', styling: 'Styling', 'heat protection': 'Heat Protection' };
const TIERS = ['budget', 'mid_range', 'high_end'];

export default function RecommendationsPage() {
  const { quiz, reference } = useApp();
  const derived = quiz?.derived || DEMO_QUIZ;
  const [recs, setRecs] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const params = new URLSearchParams();
    if (quiz?.quizResultId) {
      params.set('quiz_result_id', quiz.quizResultId);
    } else {
      const ids = quiz?.ids || quizToIds(DEMO_QUIZ, reference);
      if (!ids) return;
      if (ids.hairTypeId) params.set('hair_type_id', ids.hairTypeId);
      if (ids.heatFreq) params.set('heat_styling_frequency', ids.heatFreq);
      if (ids.issueIds.length) params.set('hair_issue_ids', ids.issueIds.join(','));
      if (ids.specIds.length) params.set('specialization_ids', ids.specIds.join(','));
    }
    get(`/recommendations?${params}`)
      .then((d) => { setRecs(d); setError(null); })
      .catch((e) => setError(e.message));
  }, [quiz, reference]);

  const steps = recs ? Object.entries(recs.products).sort((a, b) => a[1].order - b[1].order) : [];

  return (
    <>
      <h1 className="page-title">Recommendations</h1>
      <p className="page-sub">
        US-02 / US-04 / US-05 — hairstyles, top 3 stylists, and products matched to your hair.
        {!quiz && <><br />Showing demo quiz results — <Link to="/quiz">take the quiz</Link> for a personal match.</>}
      </p>

      {error && <p className="form-note form-note--err">Couldn't reach the API — {error}. Start the backend on :3000.</p>}
      {!recs && !error && <p className="muted">Loading recommendations…</p>}

      {recs && (
        <>
          <h2>Recommended hairstyles</h2>
          <div className="grid-2">
            {recs.hairstyles.map((h) => (
              <div className="card" key={h.id}>
                <h3>{h.name}</h3>
                <p className="muted">{h.description || 'Matches your styling goal — ask for this by name or pick a stylist who specializes in it below.'}</p>
              </div>
            ))}
          </div>

          <h2>Top 3 stylists for you</h2>
          <p className="muted">Ranked by specialization & hair-type match, then rating — within 75 miles.</p>
          {recs.topStylists.map((s) => <StylistCard key={s.id} stylist={s} />)}
          <p><Link to="/stylists">See all stylists within 75 miles →</Link></p>

          <h2>Top 3 products per care step</h2>
          <p className="muted">One pick per price tier — Budget, Mid-Range, High-End — each matched to your hair type and concerns.</p>
          {steps.map(([step, grp]) => (
            <section key={step}>
              <h3>{STEP_LABEL[step] || step}</h3>
              <div className="grid-3">
                {TIERS.map((t) => <ProductCard key={t} product={grp.picks[t] ? { ...grp.picks[t], tier: t } : null} />)}
              </div>
            </section>
          ))}
          {!recs.heatProtectionIncluded && (
            <p className="muted">You answered “never” for heat styling, so no heat-protection products are recommended.</p>
          )}
        </>
      )}
    </>
  );
}
