import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { supabase, dbConfigured } from './lib/supabase.js';
import authRouter from './routes/auth.js';
import usersRouter from './routes/users.js';
import stylistsRouter from './routes/stylists.js';
import recommendationsRouter from './routes/recommendations.js';
import productsRouter from './routes/products.js';
import savedStylistsRouter from './routes/saved-stylists.js';
import quizRouter from './routes/quiz.js';
import appointmentsRouter from './routes/appointments.js';
import reviewsRouter from './routes/reviews.js';
import educationRouter from './routes/education.js';
import monitorRouter from './routes/monitor.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(helmet());
app.use(cors()); // local dev: Vite client on :5173/:5174 calls this API directly
app.use(express.json());

// Optional shared-secret guard for local dev (matches course starter template).
// No-op unless API_KEY is set in .env — then every request needs header x-api-key.
app.use((req, res, next) => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) return next();
  if (req.header('x-api-key') === apiKey) return next();
  return res.status(401).json({ message: 'Unauthorized: x-api-key missing or invalid' });
});

// Health check — verifies server + live Supabase connectivity.
app.get('/api/health', async (req, res) => {
  if (!dbConfigured) {
    return res.status(503).json({ status: 'ok', db: 'not-configured' });
  }
  const { error } = await supabase.from('hairtype').select('hair_type_id', { count: 'exact', head: true });
  if (error) return res.status(503).json({ status: 'ok', db: 'error', detail: error.message });
  res.json({ status: 'ok', db: 'connected' });
});

// Reference/lookup data for the client (quiz labels, filters, dropdowns).
app.get('/api/reference', async (req, res) => {
  if (!dbConfigured) {
    return res.status(503).json({ message: 'Supabase not configured — set SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY in .env' });
  }
  const [ht, hi, sp, cs] = await Promise.all([
    supabase.from('hairtype').select('hair_type_id, name, description').order('name'),
    supabase.from('hairissue').select('hair_issue_id, name, description').order('name'),
    supabase.from('specialization').select('specialization_id, name, description').order('name'),
    supabase.from('carestep').select('care_step_id, name, sort_order').order('sort_order'),
  ]);
  const err = ht.error || hi.error || sp.error || cs.error;
  if (err) return res.status(500).json({ message: 'Database error', detail: err.message });
  res.json({
    hairTypes: ht.data.map((x) => ({ id: x.hair_type_id, name: x.name, description: x.description })),
    hairIssues: hi.data.map((x) => ({ id: x.hair_issue_id, name: x.name, description: x.description })),
    specializations: sp.data.map((x) => ({ id: x.specialization_id, name: x.name, description: x.description })),
    careSteps: cs.data.map((x) => ({ id: x.care_step_id, name: x.name, order: x.sort_order })),
  });
});

app.use('/api/auth', authRouter);
app.use('/api/users', usersRouter);
app.use('/api/stylists/monitor', monitorRouter);
app.use('/api/stylists', stylistsRouter);
app.use('/api/recommendations', recommendationsRouter);
app.use('/api/products', productsRouter);
app.use('/api/saved-stylists', savedStylistsRouter);
app.use('/api/quiz-results', quizRouter);
app.use('/api/appointments', appointmentsRouter);
app.use('/api/reviews', reviewsRouter);
app.use('/api/education', educationRouter);

app.use((req, res) => res.status(404).json({ message: 'Not found' }));

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: 'Internal server error' });
});

export default app;

// Local dev only — Lambda sets AWS_LAMBDA_FUNCTION_NAME and uses
// src/lambda.js (serverless-http) instead of listening on a port.
if (!process.env.AWS_LAMBDA_FUNCTION_NAME && !process.env.HAIRSAFE_NO_LISTEN) {
  app.listen(PORT, () => {
    console.log(`HairSafe API listening on http://localhost:${PORT}`);
    if (!dbConfigured) {
      console.warn('⚠ Supabase not configured — set SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY in .env (data endpoints will return 503)');
    }
  });
}
