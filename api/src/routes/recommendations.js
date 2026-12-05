import { Router } from 'express';
import { stylists, products, specializations } from '../data/mock.js';

const router = Router();

// US-02/US-04/US-05 — quiz-driven recommendations: hairstyles (specializations),
// top 3 stylists, top 3 products per care step. Mock returns a fixed set.
router.post('/', (req, res) => {
  res.json({
    hairstyles: ['silk-press', 'curly-cut'].map((id) => specializations.find((s) => s.id === id)),
    topStylists: stylists.filter((s) => s.distanceMiles <= 75 && s.status === 'active')
      .sort((a, b) => b.averageRating - a.averageRating).slice(0, 3),
    productsByStep: {
      cleaning: products.filter((p) => p.careStep === 'cleaning'),
      conditioning: products.filter((p) => p.careStep === 'conditioning'),
      styling: products.filter((p) => p.careStep === 'styling'),
      'heat protection': products.filter((p) => p.careStep === 'heat protection'),
    },
  });
});

export default router;
