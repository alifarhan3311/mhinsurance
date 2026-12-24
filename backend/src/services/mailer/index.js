import nodemailer from 'nodemailer';
import { waitUntil } from '@vercel/functions';
import { COMPANY } from '../../config/company.js';
import { getSettings } from '../../models/Setting.js';
import { appointmentReply, appointmentNotification } from './templates/appointment.js';
import { leadNotification, leadReply } from './templates/lead.js';

const TIMEOUT = 7000; // ms, below the 10 second limit on Vercel's Hobby plan
let transport;

function getTransport() {
  if (!process.env.SMTP_HOST) return null;
  const port = Number(process.env.SMTP_PORT) || 587;
  transport ??= nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    auth: process.env.SMTP_USER
      ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
      : undefined,
    connectionTimeout: TIMEOUT,
    greetingTimeout: TIMEOUT,
    socketTimeout: TIMEOUT,
  });
  return transport;
}

async function getRecipients() {
  const { notificationRecipients } = await getSettings();
  if (notificationRecipients.length) return notificationRecipients;
  return [process.env.MAIL_TO || COMPANY.email];
}

async function send(messages) {
  const mailer = getTransport();
  if (!mailer) {
    console.warn('Email not sent: SMTP_HOST is not set.');
    return;
  }
  const from = process.env.MAIL_FROM || `${COMPANY.name} <${COMPANY.email}>`;
  const results = await Promise.allSettled(
    messages.map((message) => mailer.sendMail({ from, ...message })),
  );
  results
    .filter(({ status }) => status === 'rejected')
    .forEach(({ reason }) => console.error('Email failed:', reason.message));
}

/** Sends after the response, and asks Vercel to keep the function running until it is done. */
function inBackground(work) {
  waitUntil(work().catch((error) => console.error('Email failed:', error.message)));
}

export function sendLeadEmails(lead) {
  inBackground(async () => {
    const messages = [
      { to: await getRecipients(), replyTo: lead.email || undefined, ...leadNotification(lead) },
    ];
    if (lead.email) messages.push({ to: lead.email, ...leadReply(lead) });
    await send(messages);
  });
}

export function sendAppointmentEmails(appointment) {
  inBackground(async () => {
    await send([
      {
        to: await getRecipients(),
        replyTo: appointment.email,
        ...appointmentNotification(appointment),
      },
      { to: appointment.email, ...appointmentReply(appointment) },
    ]);
  });
}
