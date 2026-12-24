import { SERVICE_NAMES } from '../../../config/company.js';
import { formatOfficeTime } from '../../../utils/time.js';
import { priorityOf } from '../../leadScore.js';
import { buildEmail, oneLine } from './layout.js';

const TYPE_NAMES = { quote: 'quote request', contact: 'message', career: 'career application' };

// "coverageAmount" becomes "Coverage amount".
const toLabel = (key) => {
  const words = key.replace(/([A-Z])/g, ' $1').toLowerCase();
  return words[0].toUpperCase() + words.slice(1);
};

const serviceList = (lead) => lead.services.map((slug) => SERVICE_NAMES[slug]).join(', ');

export function leadNotification(lead) {
  const name = `${lead.firstName} ${lead.lastName}`.trim();
  return {
    subject: oneLine(`New ${TYPE_NAMES[lead.type]} from ${name}`),
    ...buildEmail({
      heading: `New ${TYPE_NAMES[lead.type]}`,
      rows: [
        ['Name', name],
        ['Phone', lead.phone],
        ['Email', lead.email],
        ['Services', serviceList(lead)],
        ['Priority', priorityOf(lead.score)],
        ['Preferred contact', lead.preferredContact],
        ['Preferred time', lead.preferredTime],
        ['City', lead.city],
        ['Province', lead.province],
        ['Age', lead.ageBracket],
        ['Employment', lead.employmentStatus],
        ['Smoker', lead.smoker === undefined ? '' : lead.smoker ? 'Yes' : 'No'],
        ...Object.entries(lead.details ?? {}).map(([key, value]) => [toLabel(key), value]),
        ['Message', lead.message],
        ['Consent', `${lead.consent.text} (${formatOfficeTime(lead.consent.at)})`],
        ['Page', lead.source?.page],
      ],
      footer: false,
    }),
  };
}

const REPLIES = {
  quote: {
    subject: 'We received your quote request',
    body: 'We will review your answers and reply within one business day, Monday to Friday, 9 to 6.',
  },
  contact: {
    subject: 'We received your message',
    body: 'We will reply within one business day, Monday to Friday, 9 to 6.',
  },
  career: {
    subject: 'We received your application',
    body: 'We will review it and contact you if it looks like a fit.',
  },
};

export function leadReply(lead) {
  const { subject, body } = REPLIES[lead.type];
  return {
    subject,
    ...buildEmail({
      heading: `Thank you, ${lead.firstName}`,
      paragraphs: [
        `${subject}. ${body}`,
        'If it is urgent, please call us. If you did not contact us, you can ignore this email.',
      ],
      rows: [['Services', serviceList(lead)]],
    }),
  };
}
