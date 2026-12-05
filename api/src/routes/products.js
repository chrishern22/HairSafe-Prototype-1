import { Router } from 'express';
import { products } from '../data/mock.js';

const router = Router();

// US-04 — product catalog. ?careStep=&priceTier=&hairType=&issue=
router.get('/', (req, res) => {
  let out = products;
  const { careStep, priceTier, hairType, issue } = req.query;
  if (careStep) out = out.filter((p) => p.careStep === careStep);
  if (priceTier) out = out.filter((p) => p.priceTier === priceTier);
  if (hairType) out = out.filter((p) => p.hairTypes.includes(hairType));
  if (issue) out = out.filter((p) => p.hairIssues.includes(issue));
  res.json(out);
});

export default router;
