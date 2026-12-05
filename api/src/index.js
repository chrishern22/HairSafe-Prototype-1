import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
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

const app = express();
const PORT = process.env.PORT || 3000;

app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173' }));
app.use(express.json());

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

app.use('/api/auth', authRouter);
app.use('/api/users', usersRouter);
app.use('/api/stylists', stylistsRouter);
app.use('/api/recommendations', recommendationsRouter);
app.use('/api/products', productsRouter);
app.use('/api/saved-stylists', savedStylistsRouter);
app.use('/api/quiz', quizRouter);
app.use('/api/appointments', appointmentsRouter);
app.use('/api/reviews', reviewsRouter);
app.use('/api/education', educationRouter);

app.use((req, res) => res.status(404).json({ message: 'Not found' }));

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`HairSafe API listening on http://localhost:${PORT}`);
});
