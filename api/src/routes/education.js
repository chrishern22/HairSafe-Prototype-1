import { Router } from 'express';
import { educationArticles } from '../data/mock.js';

const router = Router();

// US-06 — top-20 Q&A (public) + quiz-personalized articles.
// ?top20=1 → only the canonical 20 · ?hairType=&issue= → targeted tips.
router.get('/', (req, res) => {
  let out = educationArticles;
  if (req.query.top20 === '1') out = out.filter((a) => a.isTop20);
  if (req.query.hairType) out = out.filter((a) => !a.hairTypeId || a.hairTypeId === req.query.hairType);
  if (req.query.issue) out = out.filter((a) => !a.hairIssueId || a.hairIssueId === req.query.issue);
  res.json(out);
});

export default router;
