import { Router } from 'express';
import multer from 'multer';
import * as appointments from '../controllers/appointments.js';
import * as articles from '../controllers/articles.js';
import { listUsers } from '../controllers/auth.js';
import * as leads from '../controllers/leads.js';
import { getAllSettings, updateSettings } from '../controllers/settings.js';
import { uploadImage } from '../controllers/uploads.js';
import { requireAuth, requireRole } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import * as checks from './checks.js';

const router = Router();
// Vercel refuses requests over 4.5 MB, and its disk does not persist.
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 4_000_000, files: 1 } });
const checkId = validate(checks.idCheck, 'params');

router.use(requireAuth);

router.get('/stats', leads.getStats);
router.get('/users', listUsers);

router.get('/leads', validate(checks.leadListChecks, 'query'), leads.listLeads);
router.get('/leads/:id', checkId, leads.getLead);
router.patch('/leads/:id', checkId, validate(checks.leadUpdateChecks), leads.updateLead);

router.get('/articles', articles.listAll);
router.post('/articles', validate(checks.articleChecks), articles.create);
router.get('/articles/:id', checkId, articles.getById);
router.put('/articles/:id', checkId, validate(checks.articleChecks), articles.update);
router.delete('/articles/:id', checkId, articles.remove);
router.post('/uploads', upload.single('image'), uploadImage);

router.get(
  '/appointments',
  validate(checks.appointmentListChecks, 'query'),
  appointments.listAppointments,
);
router.post(
  '/appointments',
  validate(checks.appointmentCreateChecks),
  appointments.createAppointment,
);
router.patch(
  '/appointments/:id',
  checkId,
  validate(checks.appointmentUpdateChecks),
  appointments.updateAppointment,
);
router.delete('/appointments/:id', checkId, appointments.removeAppointment);

router.get('/settings', getAllSettings);
router.patch(
  '/settings',
  requireRole('admin'),
  validate(checks.settingsChecks),
  updateSettings,
);

export default router;
