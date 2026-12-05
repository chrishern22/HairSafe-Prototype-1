import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';
import { rankStylists, recommendedProducts, DEMO_QUIZ } from '../data/recs.js';
import { SPECIALIZATIONS } from '../data/mock.js';
import StylistCard from '../components/StylistCard.jsx';
import ProductCard from '../components/ProductCard.jsx';

const specName = (id) => SPECIALIZATIONS.find((s) => s.id === id)?.name || id;
const STEP_LABEL = { cleaning: 'Cleaning', conditioning: 'Conditioning', styling: 'Styling', 'heat protection': 'Heat Protection' };

export default function RecommendationsPage() {
  const { quiz } = useApp();
  const derived = quiz || DEMO_QUIZ;
  const top3 = rankStylists(derived).slice(0, 3);
  const products = recommendedProducts(derived);

  return (
    <>
      <h1 className="page-title">Recommendations</h1>
      <p className="page-sub">
        US-02 / US-04 / US-05 — hairstyles, top 3 stylists, and products matched to your hair.
        {!quiz && <><br />Showing demo quiz results — <Link to="/quiz">take the quiz</Link> for a personal match.</>}
      </p>

      <h2>Recommended hairstyles</h2>
      <div className="grid-2">
        {derived.preferredSpecs.map((id) => (
          <div className="card" key={id}>
            <h3>{specName(id)}</h3>
            <p className="muted">Matches your styling goal — ask for this by name or pick a stylist who specializes in it below.</p>
          </div>
        ))}
      </div>

      <h2>Top 3 stylists for you</h2>
      <p className="muted">Ranked by specialization & hair-type match, then rating — within 75 miles.</p>
      {top3.map((s) => <StylistCard key={s.id} stylist={s} />)}
      <p><Link to="/stylists">See all stylists within 75 miles →</Link></p>

      <h2>Top 3 products per care step</h2>
      <p className="muted">One pick per price tier — Budget, Mid-Range, High-End — each matched to your hair type and concerns.</p>
      {Object.entries(products).map(([step, prods]) => (
        <section key={step}>
          <h3>{STEP_LABEL[step]}</h3>
          <div className="grid-3">
            {prods.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      ))}
      {derived.heatFreq === 'never' && (
        <p className="muted">You answered “never” for heat styling, so no heat-protection products are recommended.</p>
      )}
    </>
  );
}
