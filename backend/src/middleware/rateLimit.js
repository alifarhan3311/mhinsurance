import { rateLimit } from 'express-rate-limit';

const WINDOW = 15 * 60 * 1000;

// Counts live in memory, so on Vercel each instance keeps its own. This slows down abuse but is
// not a hard limit. Move to a shared store (Mongo or Upstash) if abuse appears.
const limiter = (limit) =>
  rateLimit({
    windowMs: WINDOW,
    limit,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: { error: 'Too many requests. Try again in 15 minutes.' },
  });

export const createLeadLimiter = () => limiter(5);
export const createFormLimiter = () => limiter(5);
export const createLoginLimiter = () => limiter(10);
