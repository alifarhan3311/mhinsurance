import { SERVICE_NAMES } from '../../../config/company.js';
import { formatOfficeTime } from '../../../utils/time.js';
import { buildEmail, oneLine } from './layout.js';

export function appointmentNotification(appointment) {
  const time = formatOfficeTime(appointment.requestedAt);
  return {
    subject: oneLine(`Consultation request from ${appointment.name}`),
    ...buildEmail({
      heading: 'New consultation request',
      paragraphs: ['Confirm or cancel it in the admin area, then contact the client.'],
      rows: [
        ['Name', appointment.name],
        ['Requested time', time],
        ['Phone', appointment.phone],
        ['Email', appointment.email],
        ['Service', SERVICE_NAMES[appointment.service]],
      ],
      footer: false,
    }),
  };
}

export function appointmentReply(appointment) {
  return {
    subject: 'We received your consultation request',
    ...buildEmail({
      heading: `Thank you, ${appointment.name.split(/\s+/)[0]}`,
      paragraphs: ['We received your request. We will contact you to confirm the time.'],
      rows: [
        ['Requested time', `${formatOfficeTime(appointment.requestedAt)} (Eastern Time)`],
        ['Service', SERVICE_NAMES[appointment.service]],
      ],
    }),
  };
}
