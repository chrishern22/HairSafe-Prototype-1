import { Router } from 'express';
import { qnaItems } from '../data/qna.js';

const router = Router();

// US-04 — top-20 Q&A; TODO: personalize order from quiz tags.
router.get('/', (req, res) => {
  res.json(qnaItems);
});

export default router;
