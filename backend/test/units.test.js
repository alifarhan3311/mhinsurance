import assert from 'node:assert/strict';
import { test } from 'node:test';
import { priorityOf, scoreLead } from '../src/services/leadScore.js';
import { leadNotification, leadReply } from '../src/services/mailer/templates/lead.js';
import { toCsv } from '../src/utils/csv.js';
import { slugify } from '../src/utils/text.js';
import { fromOfficeTime, weekStarts } from '../src/utils/time.js';

test('lead score follows the rules in the plan', () => {
  assert.equal(scoreLead({}), 0);
  assert.equal(scoreLead({ services: ['business-insurance'] }), 30);
  assert.equal(
    scoreLead({
      services: ['group-benefits-insurance', 'home-insurance'],
      phone: '4165550100',
      preferredContact: 'phone',
      city: ' Scarborough ',
    }),
    95,
  );
  assert.deepEqual([95, 60, 59, 30, 29].map(priorityOf), ['high', 'high', 'medium', 'medium', 'low']);
});

test('office time handles winter, summer and the day clocks change', () => {
  assert.equal(fromOfficeTime('2027-01-15', '09:30').toISOString(), '2027-01-15T14:30:00.000Z');
  assert.equal(fromOfficeTime('2027-07-15', '09:30').toISOString(), '2027-07-15T13:30:00.000Z');
  assert.equal(fromOfficeTime('2027-03-14').toISOString(), '2027-03-14T05:00:00.000Z');
  assert.equal(fromOfficeTime('2027-03-14', '09:00').toISOString(), '2027-03-14T13:00:00.000Z');
});

test('weeks start on Monday in Toronto', () => {
  // Monday 02:00 UTC is still Sunday evening in Toronto.
  const { thisWeek, lastWeek } = weekStarts(new Date('2027-01-18T02:00:00Z'));
  assert.equal(thisWeek.toISOString(), '2027-01-11T05:00:00.000Z');
  assert.equal(lastWeek.toISOString(), '2027-01-04T05:00:00.000Z');
});

test('CSV quotes text and disarms formulas', () => {
  const csv = toCsv([{ name: '=HYPERLINK("x")' }], [['Name', ({ name }) => name]]);
  assert.equal(csv, '\uFEFF"Name"\r\n"\'=HYPERLINK(""x"")"\r\n');
});

test('slugs drop accents and punctuation', () => {
  assert.equal(slugify('  Café & Santé: 5 tips! '), 'cafe-sante-5-tips');
});

test('emails escape visitor text and keep the subject on one line', () => {
  const lead = {
    type: 'quote',
    firstName: '<b>Eve</b>',
    lastName: 'X\nBcc: a@example.com',
    services: ['pet-insurance'],
    details: { petAge: 'Under 1 year' },
    score: 0,
    consent: { text: 'Yes', at: new Date() },
  };
  const { subject, html, text } = leadNotification(lead);
  assert.ok(!subject.includes('\n'));
  assert.ok(html.includes('&lt;b&gt;Eve&lt;/b&gt;') && !html.includes('<b>Eve'));
  assert.ok(text.includes('Pet age: Under 1 year'));
  const reply = leadReply(lead);
  assert.ok(reply.text.includes('+1 (416) 939-9378') && reply.text.includes('+1 (844) 939-9378'));
  assert.ok(reply.text.includes('9:00 AM – 6:00 PM'));
});
