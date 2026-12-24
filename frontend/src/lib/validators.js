import { z } from 'zod';
import { FORM } from '../content/forms.js';
import { isBookableDate } from './booking.js';

const { errors } = FORM;

const text = (message, max = 100) => z.string().trim().min(1, message).max(max, errors.tooLong);
const digits = (value) => value.replace(/\D/g, '').length;

export const fields = {
  name: text(errors.name),
  firstName: text(errors.firstName, 60),
  lastName: text(errors.lastName, 60),
  city: text(errors.city, 80),
  email: z.string().trim().max(200, errors.tooLong).pipe(z.email(errors.email)),
  phone: z
    .string()
    .trim()
    .max(25, errors.phone)
    .refine((value) => /^[+\d\s().-]+$/.test(value), errors.phone)
    .refine((value) => digits(value) >= 10 && digits(value) <= 15, errors.phone),
  choice: text(errors.choose),
  consent: z.literal(true, errors.consent),
  message: z.string().trim().min(10, errors.message).max(4000, errors.tooLong),
  optionalMessage: z.string().trim().max(4000, errors.tooLong),
};

export const callbackSchema = z.object({
  name: fields.name,
  phone: fields.phone,
  service: z.string(),
  consent: fields.consent,
});

export const contactSchema = z.object({
  name: fields.name,
  email: fields.email,
  phone: fields.phone,
  subject: text(errors.subject, 150),
  service: z.string(),
  message: fields.message,
  consent: fields.consent,
});

export const bookingSchema = z.object({
  name: fields.name,
  email: fields.email,
  phone: fields.phone,
  service: z.string(),
  date: z.string().refine(isBookableDate, errors.date),
  time: text(errors.time),
  consent: fields.consent,
});

export const careerSchema = z.object({
  firstName: fields.firstName,
  lastName: fields.lastName,
  email: fields.email,
  phone: fields.phone,
  city: fields.city,
  experience: fields.choice,
  message: fields.optionalMessage,
  consent: fields.consent,
});

export const newsletterSchema = z.object({ email: fields.email, consent: fields.consent });

export const quoteSchemas = {
  services: z.object({ services: z.array(z.string()).min(1, errors.services) }),
  about: z.object({
    firstName: fields.firstName,
    lastName: fields.lastName,
    ageBracket: fields.choice,
    province: fields.choice,
    city: fields.city,
    smoker: z.enum(['yes', 'no'], errors.choose),
    employmentStatus: fields.choice,
  }),
  details: (detailFields) =>
    z.object(Object.fromEntries(detailFields.map(({ name }) => [name, fields.choice]))),
  contact: z.object({
    email: fields.email,
    phone: fields.phone,
    preferredContact: z.enum(['phone', 'email', 'text'], errors.choose),
    preferredTime: fields.choice,
    message: fields.optionalMessage,
    consent: fields.consent,
  }),
};
