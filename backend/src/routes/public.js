import { Router } from 'express';
import * as articles from '../controllers/articles.js';
import * as forms from '../controllers/publicForms.js';
import { getPublicSettings } from '../controllers/settings.js';
import { honeypot } from '../middleware/honeypot.js';
import { createFormLimiter, createLeadLimiter } from '../middleware/rateLimit.js';
import { validate } from '../middleware/validate.js';
import {
  articleListChecks,
  leadChecks,
  newsletterChecks,
  publicAppointmentChecks,
} from './checks.js';

const router = Router();

router.post('/leads', createLeadLimiter(), honeypot, validate(leadChecks), forms.createLead);
router.post(
  '/appointments',
  createFormLimiter(),
  honeypot,
  validate(publicAppointmentChecks),
  forms.createAppointment,
);
router.post(
  '/newsletter',
  createFormLimiter(),
  honeypot,
  validate(newsletterChecks),
  forms.createSubscriber,
);
router.get('/articles', validate(articleListChecks, 'query'), articles.listPublished);
router.get('/articles/:slug', articles.getPublished);
router.get('/settings', getPublicSettings);

export default router;
