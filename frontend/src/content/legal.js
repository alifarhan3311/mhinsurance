import { COMPANY } from '../config/company.js';

export const LEGAL_REVIEW_NOTE =
  'Note to the owner: have a lawyer review this page before launch, then remove this note.';

const contactLine = `${COMPANY.name}, ${COMPANY.address.full}. Email ${COMPANY.email} or call ${COMPANY.phones[0].display}.`;

// Each section holds paragraphs (strings) and lists (arrays of strings).
export const LEGAL_PAGES = {
  privacy: {
    title: 'Privacy policy',
    intro:
      'This policy explains what personal information we collect through this website, why we collect it and the choices you have. We follow the Personal Information Protection and Electronic Documents Act (PIPEDA).',
    sections: [
      {
        title: 'Who is responsible',
        content: [
          `${COMPANY.name} is responsible for the personal information you give us. Send privacy questions to the attention of our privacy contact at the address below.`,
          contactLine,
        ],
      },
      {
        title: 'What we collect',
        content: [
          'We collect what you choose to give us in our forms:',
          [
            'Your name, email address, phone number, city and province',
            'Your age range, employment status and whether you smoke or use nicotine, if you request a quote',
            'Details about the coverage you want, such as the number of vehicles or employees',
            'Anything you write in a message',
          ],
          'We also record the date and time you gave consent, the wording you agreed to, your IP address, the page you used and how you reached our site.',
        ],
      },
      {
        title: 'Why we collect it',
        content: [
          [
            'To reply to your question or request',
            'To discuss coverage that may suit you and prepare quotes',
            'To arrange appointments',
            'To consider your application to work with us',
            'To send you guides by email, if you subscribe',
            'To prove we had consent, prevent abuse of our forms and meet legal duties',
          ],
          'We do not sell your personal information.',
        ],
      },
      {
        title: 'Consent',
        content: [
          'We ask for your consent on every form. You can withdraw it at any time by replying to a message, calling us or emailing us. Withdrawing consent may mean we can no longer help with your request.',
        ],
      },
      {
        title: 'Who we share it with',
        content: [
          'We share information only when needed for the purposes above:',
          [
            'Insurers and members of the Experior Financial Group network, when you ask us for a quote or to apply',
            'Companies that host our website and database and deliver our email',
            'Regulators or authorities, when the law requires it',
          ],
          'Some of these companies may store information outside Canada, where it is subject to local law.',
        ],
      },
      {
        title: 'How long we keep it',
        content: [
          'We keep enquiries for as long as we need them to help you and to meet our legal and regulatory duties. We then delete them or remove the details that identify you. Ask us if you want to know the period that applies to your information.',
        ],
      },
      {
        title: 'How we protect it',
        content: [
          'Information travels to our site over an encrypted connection. Only authorized people can sign in to view enquiries. No system is perfectly secure, so please do not send health records, banking details or your social insurance number through our forms.',
        ],
      },
      {
        title: 'Cookies and browser storage',
        content: [
          'We do not use advertising cookies or analytics on this site. If that changes, we will ask for your consent first.',
          'If you start a quote, your browser saves your answers on your device so you can come back to them. Your email, phone number and message are not saved this way. You can clear the answers with "Start over" or in your browser settings. Staff who sign in to the admin area receive a cookie that keeps them signed in.',
          'Our contact and about pages show a map from Google. Google may collect information when the map loads.',
        ],
      },
      {
        title: 'See, correct or delete your information',
        content: [
          'You can ask to see the personal information we hold about you, correct it or have it deleted. Email us with your request. We will reply within 30 days. We may need to confirm your identity, and the law may require us to keep some records.',
          'If you are not satisfied with our answer, you can contact the Office of the Privacy Commissioner of Canada.',
        ],
      },
      {
        title: 'Changes to this policy',
        content: ['If we change this policy, we will post the new version on this page.'],
      },
    ],
  },
  terms: {
    title: 'Terms of use',
    intro: 'These terms apply when you use this website. If you do not agree with them, please do not use the site.',
    sections: [
      {
        title: 'General information only',
        content: [
          'The content on this site is general. It is not financial, tax or legal advice, and it does not take your own situation into account. Speak with a licensed adviser before you make a decision.',
        ],
      },
      {
        title: 'No offer or coverage',
        content: [
          'Nothing on this site is an offer of insurance. Sending us a form does not start, change or cancel any coverage. Coverage begins only when an insurer confirms it in writing.',
          'The issuing insurer sets eligibility, terms and price. If this site and your policy say different things, your policy applies.',
        ],
      },
      {
        title: 'Where we operate',
        content: [
          'Our services are intended for people in Ontario. Products may not be available in other provinces.',
        ],
      },
      {
        title: 'Using this site',
        content: [
          'You agree not to:',
          [
            'Send false information or pretend to be someone else',
            'Try to access areas or data you are not allowed to see',
            'Interfere with the site or send automated requests to our forms',
          ],
        ],
      },
      {
        title: 'Our content',
        content: [
          'Unless we say otherwise, the text and design of this site belong to us or are used with permission. You may read, print and share pages for personal use. Ask us before using them for business.',
        ],
      },
      {
        title: 'Links to other sites',
        content: [
          'We may link to sites run by others. We do not control them and are not responsible for their content.',
        ],
      },
      {
        title: 'Liability',
        content: [
          'We try to keep this site accurate and available, but we do not guarantee either. To the extent the law allows, we are not liable for losses that result from relying on the general content of this site.',
        ],
      },
      {
        title: 'Governing law',
        content: [
          'These terms are governed by the laws of Ontario and the federal laws of Canada that apply there.',
        ],
      },
      { title: 'Contact', content: [contactLine] },
    ],
  },
  accessibility: {
    title: 'Accessibility',
    intro:
      'We want everyone to be able to use this website and our services. We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.1 at Level AA and the Accessibility for Ontarians with Disabilities Act (AODA).',
    sections: [
      {
        title: 'What we have done',
        content: [
          [
            'Every page can be used with a keyboard, and the item in focus is clearly marked',
            'Form fields have labels, and error messages say how to fix the problem',
            'Text and controls are designed for sufficient colour contrast',
            'Photos that carry meaning have a text description',
            'Animations are reduced when your device asks for less motion',
          ],
        ],
      },
      {
        title: 'Known limits',
        content: [
          'The embedded Google map may not be fully accessible. Our address and a link for directions are always shown beside it.',
        ],
      },
      {
        title: 'Other ways to get help',
        content: [
          'Tell us if you need information from this site in another format, or help with an application. We will work with you to provide it at no extra cost.',
        ],
      },
      {
        title: 'Tell us about a problem',
        content: [
          'If something on this site gets in your way, tell us what happened and which page you were on.',
          contactLine,
        ],
      },
    ],
  },
};
