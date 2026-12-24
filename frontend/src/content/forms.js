// Labels, hints, errors and messages for every public form.
export const CONSENT_TEXT =
  'I consent to MH Insurance contacting me by phone, email, or text about my enquiry. I can withdraw consent at any time.';

export const NEWSLETTER_CONSENT_TEXT =
  'I consent to MH Insurance emailing me new guides. I can unsubscribe at any time.';

export const FORM = {
  labels: {
    name: 'Full name',
    firstName: 'First name',
    lastName: 'Last name',
    email: 'Email',
    phone: 'Phone',
    city: 'City',
    province: 'Province',
    subject: 'Subject',
    service: 'Service',
    message: 'Message',
    optionalMessage: 'Anything else we should know? (optional)',
    date: 'Date',
    time: 'Time',
    experience: 'Your experience so far',
    motivation: 'Why are you interested? (optional)',
    leaveEmpty: 'Leave this field empty',
  },
  placeholders: {
    service: 'Choose a service',
    notSure: 'Not sure yet',
    choose: 'Choose one',
  },
  hints: {
    phone: 'Include the area code.',
    officeHours: 'Eastern Time, Monday to Friday.',
  },
  errors: {
    name: 'Enter your name',
    firstName: 'Enter your first name',
    lastName: 'Enter your last name',
    email: 'Enter an email address, like name@example.com',
    phone: 'Enter a phone number with area code, like 416 555 0123',
    city: 'Enter your city',
    subject: 'Enter a subject',
    message: 'Enter a message of at least 10 characters',
    choose: 'Choose an option',
    services: 'Choose at least one service',
    consent: 'Tick this box so we can reply to you',
    date: 'Choose a weekday from tomorrow onward',
    time: 'Choose a time',
    tooLong: 'Shorten this answer',
  },
  sending: 'Sending…',
  failed: {
    generic: 'Your request was not sent. Check your connection and try again, or call us.',
    tooMany: 'You have sent several requests already. Wait 15 minutes, or call us.',
    tooSoon: 'We just received a request from you. Wait a few seconds before sending another.',
  },
};

export const PROVINCES = [
  { value: 'ON', label: 'Ontario' },
  { value: 'AB', label: 'Alberta' },
  { value: 'BC', label: 'British Columbia' },
  { value: 'MB', label: 'Manitoba' },
  { value: 'NB', label: 'New Brunswick' },
  { value: 'NL', label: 'Newfoundland and Labrador' },
  { value: 'NS', label: 'Nova Scotia' },
  { value: 'NT', label: 'Northwest Territories' },
  { value: 'NU', label: 'Nunavut' },
  { value: 'PE', label: 'Prince Edward Island' },
  { value: 'QC', label: 'Quebec' },
  { value: 'SK', label: 'Saskatchewan' },
  { value: 'YT', label: 'Yukon' },
];

export const CALLBACK_FORM = {
  submit: 'Request a call',
  success: 'Thank you. We will call you during office hours, Monday to Friday, 9 to 6.',
};

export const CONTACT_FORM = {
  title: 'Send us a message',
  submit: 'Send message',
  success: 'Message sent. We will reply within one business day.',
};

export const BOOKING_FORM = {
  title: 'Book a consultation',
  intro: 'Choose a time that suits you. We will contact you to confirm it.',
  submit: 'Request this time',
  success: 'Request sent. We will contact you to confirm the time.',
};

export const CAREER_FORM = {
  title: 'Apply to join us',
  submit: 'Send application',
  success: 'Application sent. We will contact you if it looks like a fit.',
  experience: [
    { value: 'licensed', label: 'I already hold a life licence' },
    { value: 'studying', label: 'I am taking the LLQP course' },
    { value: 'new', label: 'I am new to insurance' },
  ],
};

export const NEWSLETTER_FORM = {
  title: 'Get new guides by email',
  submit: 'Subscribe',
  success: 'You are subscribed.',
};
