import { Appointment } from '../models/Appointment.js';
import { Lead } from '../models/Lead.js';
import { Subscriber } from '../models/Subscriber.js';
import { scoreLead } from '../services/leadScore.js';
import { sendAppointmentEmails, sendLeadEmails } from '../services/mailer/index.js';
import { fromOfficeTime } from '../utils/time.js';
import { buildConsent } from './consent.js';

export async function createLead(req, res) {
  const lead = await Lead.create({
    ...req.valid,
    score: scoreLead(req.valid),
    consent: buildConsent(req),
  });
  res.status(201).json({ ok: true });
  sendLeadEmails(lead.toObject());
}

export async function createAppointment(req, res) {
  const { date, time, ...contact } = req.valid;
  const appointment = await Appointment.create({
    ...contact,
    requestedAt: fromOfficeTime(date, time),
    consent: buildConsent(req),
  });
  res.status(201).json({ ok: true });
  sendAppointmentEmails(appointment.toObject());
}

export async function createSubscriber(req, res) {
  // The answer is the same for a known address, so it does not reveal who is subscribed.
  await Subscriber.updateOne(
    { email: req.valid.email.toLowerCase() },
    { $setOnInsert: { consent: buildConsent(req) } },
    { upsert: true },
  );
  res.status(201).json({ ok: true });
}
