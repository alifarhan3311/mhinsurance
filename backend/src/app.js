import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import { connectDB } from './config/db.js';
import { env } from './config/env.js';
import { checkOrigin } from './middleware/auth.js';
import { errorHandler, notFound } from './middleware/errors.js';
import adminRoutes from './routes/admin.js';
import authRoutes from './routes/auth.js';
import publicRoutes from './routes/public.js';
import { HttpError } from './utils/httpError.js';

const app = express();

// Vercel puts one proxy in front, which supplies the visitor's address.
app.set('trust proxy', 1);
app.use(helmet());
app.use(cors({ origin: (origin, done) => done(null, env.clientUrls.includes(origin)), credentials: true }));
app.use(express.json({ limit: '200kb' }));
app.use(cookieParser());
app.use(checkOrigin);

app.get('/api/health', (_req, res) => res.json({ ok: true }));

app.use('/api', async (_req, _res, next) => {
  try {
    await connectDB();
  } catch (error) {
    console.error('Database connection failed:', error.message);
    throw new HttpError(503, 'The service is not available right now');
  }
  next();
});
app.use('/api/auth', authRoutes);
// Lead data must never be kept by a browser or proxy cache.
app.use('/api/admin', (_req, res, next) => {
  res.set('Cache-Control', 'no-store');
  next();
});
app.use('/api/admin', adminRoutes);
app.use('/api', publicRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
