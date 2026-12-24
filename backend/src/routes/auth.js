import { Router } from 'express';
import { login, logout, me } from '../controllers/auth.js';
import { requireAuth } from '../middleware/auth.js';
import { createLoginLimiter } from '../middleware/rateLimit.js';
import { validate } from '../middleware/validate.js';
import { loginChecks } from './checks.js';

const router = Router();

router.post('/login', createLoginLimiter(), validate(loginChecks), login);
router.post('/logout', logout);
router.get('/me', requireAuth, me);

export default router;
