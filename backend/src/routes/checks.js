import { body, param, query } from 'express-validator';
import { SERVICE_SLUGS } from '../config/company.js';
import { APPOINTMENT_STATUSES } from '../models/Appointment.js';
import { LEAD_STATUSES, LEAD_TYPES } from '../models/Lead.js';
import { addDays, officeDate, weekday } from '../utils/time.js';

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const TIME = /^([01]\d|2[0-3]):[0-5]\d$/;
const OFFICE_TIME = /^(09|1[0-7]):(00|30)$/;
const HTTPS_OR_LIBRARY = /^(https:\/\/\S+|photo:[a-z0-9-]+)?$/;

const text = (field, max) => body(field).isString().trim().isLength({ min: 1, max });
const optionalText = (field, max) =>
  body(field).optional({ values: 'null' }).isString().trim().isLength({ max });
const email = (field = 'email') => body(field).isString().trim().isLength({ max: 200 }).isEmail();
const isPhone = (value) => {
  const digits = value.replace(/\D/g, '').length;
  return /^[+\d\s().-]{10,25}$/.test(value) && digits >= 10 && digits <= 15;
};
const phone = (field = 'phone') => body(field).isString().trim().custom(isPhone);
const isDate = (value) => ISO_DATE.test(value) && !Number.isNaN(Date.parse(value));

const consent = [
  body('consent.given').custom((value) => value === true).withMessage('Consent is required'),
  text('consent.text', 500),
];

/** Accepts a flat object of short text values, such as the answers on the details step. */
const isFlatObject = (value) =>
  value !== null &&
  typeof value === 'object' &&
  !Array.isArray(value) &&
  Object.keys(value).length <= 20 &&
  Object.entries(value).every(
    ([key, item]) => /^\w{1,40}$/.test(key) && typeof item === 'string' && item.length <= 300,
  );

const services = body('services')
  .optional()
  .isArray({ max: SERVICE_SLUGS.length })
  .custom((list) => list.every((slug) => SERVICE_SLUGS.includes(slug)));

export const leadChecks = [
  body('type').isIn(LEAD_TYPES),
  services,
  text('firstName', 100),
  optionalText('lastName', 100),
  email().optional({ values: 'falsy' }),
  phone().optional({ values: 'falsy' }),
  body('contactMethod')
    .custom((_value, { req }) => Boolean(req.body.email || req.body.phone))
    .withMessage('Enter an email address or phone number'),
  optionalText('ageBracket', 30),
  optionalText('city', 80),
  optionalText('province', 30),
  optionalText('employmentStatus', 40),
  body('smoker').optional().isBoolean({ strict: true }),
  body('details').optional().custom(isFlatObject),
  body('preferredContact').optional().isIn(['phone', 'email', 'text']),
  optionalText('preferredTime', 60),
  optionalText('message', 4000),
  ...consent,
  optionalText('source.page', 300),
  body('source.referrer').optional().isString().customSanitizer((value) => value.slice(0, 500)),
  body('source.utm').optional().custom(isFlatObject),
];

export const publicAppointmentChecks = [
  text('name', 100),
  email(),
  phone(),
  body('service').optional({ values: 'falsy' }).isIn(SERVICE_SLUGS),
  body('date').custom((value) => {
    if (!isDate(value)) return false;
    const today = officeDate();
    const isWeekday = weekday(value) >= 1 && weekday(value) <= 5;
    return isWeekday && value > today && value <= addDays(today, 90);
  }),
  body('time').matches(OFFICE_TIME),
  ...consent,
];

export const newsletterChecks = [email(), ...consent];

export const loginChecks = [email(), body('password').isString().isLength({ min: 1, max: 200 })];

export const idCheck = [param('id').isMongoId()];

const pageChecks = (maxLimit) => [
  query('page').optional().isInt({ min: 1, max: 10000 }).toInt(),
  query('limit').optional().isInt({ min: 1, max: maxLimit }).toInt(),
];
const optionalQuery = (field) => query(field).optional({ values: 'falsy' }).isString().trim();

export const articleListChecks = [
  ...pageChecks(50),
  optionalQuery('category').isLength({ max: 60 }),
  optionalQuery('search').isLength({ max: 100 }),
];

export const leadListChecks = [
  ...pageChecks(100),
  optionalQuery('search').isLength({ max: 100 }),
  optionalQuery('status').isIn(LEAD_STATUSES),
  optionalQuery('type').isIn(LEAD_TYPES),
  optionalQuery('service').isIn(SERVICE_SLUGS),
  optionalQuery('priority').isIn(['high', 'medium', 'low']),
  optionalQuery('from').custom(isDate),
  optionalQuery('to').custom(isDate),
  optionalQuery('sort').isIn(['createdAt', 'score', 'status', 'lastName']),
  optionalQuery('order').isIn(['asc', 'desc']),
  optionalQuery('format').isIn(['csv']),
];

export const leadUpdateChecks = [
  body('status').optional().isIn(LEAD_STATUSES),
  body('assignedTo').optional().custom((value) => value === '' || /^[a-f\d]{24}$/i.test(value)),
  body('note').optional().isString().trim().isLength({ min: 1, max: 4000 }),
];

export const articleChecks = [
  text('title', 200),
  optionalText('slug', 120),
  optionalText('excerpt', 500),
  optionalText('body', 100000),
  body('coverImage').optional().isString().trim().matches(HTTPS_OR_LIBRARY),
  optionalText('category', 60),
  body('tags')
    .optional()
    .isArray({ max: 20 })
    .custom((tags) => tags.every((tag) => typeof tag === 'string' && tag.length <= 50)),
  optionalText('author', 100),
  body('status').optional().isIn(['draft', 'published']),
  optionalText('seo.title', 120),
  optionalText('seo.description', 300),
];

export const appointmentListChecks = [
  optionalQuery('status').isIn(APPOINTMENT_STATUSES),
  optionalQuery('from').custom(isDate),
  optionalQuery('to').custom(isDate),
];

const appointmentFields = (required) => {
  const maybe = (check) => (required ? check : check.optional());
  return [
    maybe(text('name', 100)),
    email().optional({ values: 'falsy' }),
    phone().optional({ values: 'falsy' }),
    body('service').optional({ values: 'falsy' }).isIn(SERVICE_SLUGS),
    body('leadId').optional().isMongoId(),
    maybe(body('date').custom(isDate)),
    maybe(body('time').matches(TIME)),
    body('status').optional().isIn(APPOINTMENT_STATUSES),
    optionalText('notes', 4000),
  ];
};
export const appointmentCreateChecks = appointmentFields(true);
export const appointmentUpdateChecks = appointmentFields(false);

export const settingsChecks = [
  body('banner').optional().isString().trim().isLength({ max: 300 }),
  body('hours')
    .optional()
    .isArray({ max: 7 })
    .custom((rows) =>
      rows.every(
        (row) =>
          typeof row?.days === 'string' &&
          typeof row?.time === 'string' &&
          row.days.length <= 60 &&
          row.time.length <= 60,
      ),
    )
    .customSanitizer((rows) => rows.map(({ days, time }) => ({ days, time }))),
  body('notificationRecipients').optional().isArray({ max: 10 }),
  body('notificationRecipients.*').isEmail(),
];
