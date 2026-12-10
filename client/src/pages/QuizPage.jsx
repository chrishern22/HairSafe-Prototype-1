import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { QUIZ_QUESTIONS, deriveQuiz } from '../data/quiz.js';
import { useApp } from '../context/AppContext.jsx';

const SECTIONS = [...new Set(QUIZ_QUESTIONS.map((q) => q.section))];
const SECTION_IMGS = {
  'Hair type': '/portfolio/silk-press-2.jpg',
  'Texture': '/portfolio/curly-cut-1.jpg',
  'Hair concerns': '/portfolio/scalp-repair-1.jpg',
  'Styling habits': '/portfolio/knotless-braids-2.jpg',
};

export default function QuizPage() {
  const [answers, setAnswers] = useState({});
  const [tried, setTried] = useState(false);
  const [busy, setBusy] = useState(false);
  const { saveQuiz } = useApp();
  const navigate = useNavigate();

  const answered = Object.keys(answers).length;
  const missing = QUIZ_QUESTIONS.filter((q) => !answers[q.id]);

  const submit = async (e) => {
    e.preventDefault();
    setTried(true);
    if (missing.length) return;
    setBusy(true);
    await saveQuiz(deriveQuiz(answers));
    navigate('/recommendations');
  };

  return (
    <div className="quiz-page">
      <h1 className="page-title">Hair Quiz</h1>
      <p className="page-sub">
        US-01 — 15 questions on hair type, breakage, heat and conditioner use, shedding,
        and styling habits. We never ask about budget or products you already own.
      </p>
      <div className="quiz-progress">
        {answered} of {QUIZ_QUESTIONS.length} answered
        <div className="bar"><div style={{ width: `${(answered / QUIZ_QUESTIONS.length) * 100}%` }} /></div>
      </div>
      <form onSubmit={submit} noValidate>
        {SECTIONS.map((section) => (
          <section key={section} className="quiz-section">
            <div className="quiz-section__head">
              <h2>{section}</h2>
              {SECTION_IMGS[section] && <img src={SECTION_IMGS[section]} alt="" className="quiz-section__img" />}
            </div>
            {QUIZ_QUESTIONS.filter((q) => q.section === section).map((q) => (
              <div className="field" key={q.id}>
                <label id={`lbl-${q.id}`}><span className="quiz-icon" aria-hidden="true">{q.icon}</span> {q.id.replace('q', '')}. {q.text}</label>
                <div role="radiogroup" aria-labelledby={`lbl-${q.id}`}
                  className={q.optionImgs ? 'quiz-opts--img' : undefined}>
                  {q.options.map(([value, label]) => (
                    <label className={`option ${q.optionImgs ? 'option--img' : ''}`} key={value} style={tried && !answers[q.id] ? { borderColor: 'var(--danger)' } : undefined}>
                      <input
                        type="radio" name={q.id} value={value}
                        checked={answers[q.id] === value}
                        onChange={() => setAnswers({ ...answers, [q.id]: value })}
                      />
                      {q.optionImgs?.[value] && <img className="option__pic" src={q.optionImgs[value]} alt="" />}
                      <span>{label}</span>
                    </label>
                  ))}
                </div>
                {tried && !answers[q.id] && <p className="error">Please choose an answer.</p>}
              </div>
            ))}
          </section>
        ))}
        {tried && missing.length > 0 && (
          <p className="form-note form-note--err">Please answer all 15 questions — {missing.length} remaining (highlighted above).</p>
        )}
        <button className="btn" type="submit" disabled={busy}>{busy ? 'Saving…' : 'Get my recommendations'}</button>
      </form>
    </div>
  );
}
