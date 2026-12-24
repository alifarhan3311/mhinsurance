import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import request from 'supertest';
import { addDays, officeDate, weekday } from '../src/utils/time.js';
import { ORIGIN, startApp, validLead } from './setup.js';

let server;
let models;

before(async () => {
  server = await startApp();
  const [{ Lead }, { Appointment }, { Subscriber }, { Article }] = await Promise.all([
    import('../src/models/Lead.js'),
    import('../src/models/Appointment.js'),
    import('../src/models/Subscriber.js'),
    import('../src/models/Article.js'),
  ]);
  models = { Lead, Appointment, Subscriber, Article };
});
after(() => server.stop());

test('a lead is stored with its consent record and score', async () => {
  await server
    .post('/api/leads', validLead({ preferredContact: 'phone', details: { termLength: '20 years' } }))
    .expect(201);
  const lead = await models.Lead.findOne().lean();
  assert.equal(lead.score, 35);
  assert.equal(lead.status, 'new');
  assert.equal(lead.consent.text, 'I consent to being contacted.');
  assert.ok(lead.consent.at instanceof Date && lead.consent.ip);
  assert.deepEqual(lead.details, { termLength: '20 years' });
});

test('visitors cannot set internal fields', async () => {
  await server
    .post('/api/leads', validLead({ firstName: 'Sneaky', status: 'won', score: 999, notes: [{ body: 'x' }] }))
    .expect(201);
  const lead = await models.Lead.findOne({ firstName: 'Sneaky' }).lean();
  assert.deepEqual([lead.status, lead.score, lead.notes.length], ['new', 20, 0]);
});

test('invalid leads are refused', async () => {
  const cases = [
    { consent: { given: false, text: 'x' } },
    { consent: undefined },
    { email: 'nope' },
    { phone: '123' },
    { email: '', phone: '' },
    { services: ['made-up'] },
    { type: 'other' },
    { details: { $gt: 'x' } },
    { firstName: { $ne: null } },
  ];
  const count = await models.Lead.countDocuments();
  for (const change of cases) {
    const response = await server.post('/api/leads', validLead(change));
    assert.equal(response.status, 400, JSON.stringify(change));
  }
  assert.equal(await models.Lead.countDocuments(), count);
});

test('a phone number alone is enough for a callback request', async () => {
  await server.post('/api/leads', validLead({ email: undefined, lastName: '' })).expect(201);
});

test('the honeypot drops bots without telling them', async () => {
  const count = await models.Lead.countDocuments();
  await server.post('/api/leads', validLead({ website: 'http://spam.example' })).expect(201);
  assert.equal(await models.Lead.countDocuments(), count);
});

test('leads are limited to five per visitor', async () => {
  const send = () =>
    request(server.app).post('/api/leads').set('X-Forwarded-For', '10.9.9.9').send(validLead());
  for (let index = 0; index < 5; index += 1) await send().expect(201);
  await send().expect(429);
});

test('appointments are stored in office time, on weekdays only', async () => {
  let date = addDays(officeDate(), 1);
  while (weekday(date) !== 3) date = addDays(date, 1);
  const booking = { ...validLead(), name: 'Test Person', service: '', date, time: '10:30' };
  await server.post('/api/appointments', booking).expect(201);
  const { requestedAt, status, consent } = await models.Appointment.findOne().lean();
  assert.equal(officeDate(requestedAt), date);
  assert.equal(status, 'requested');
  assert.equal(consent.given, true);

  await server.post('/api/appointments', { ...booking, date: addDays(date, 3) }).expect(400);
  await server.post('/api/appointments', { ...booking, date: '2020-01-01' }).expect(400);
  await server.post('/api/appointments', { ...booking, time: '20:00' }).expect(400);
});

test('subscribing twice keeps one record', async () => {
  const body = { email: 'Reader@example.com', consent: validLead().consent };
  await server.post('/api/newsletter', body).expect(201);
  await server.post('/api/newsletter', body).expect(201);
  assert.equal(await models.Subscriber.countDocuments(), 1);
});

test('only published articles are public', async () => {
  const { ARTICLES } = await import('../src/seed/articles.js');
  await models.Article.create(
    ARTICLES.map((article) => ({ ...article, status: 'published', publishedAt: new Date() })),
  );
  await models.Article.create({ title: 'Draft', slug: 'draft', status: 'draft' });

  const { body: all } = await request(server.app).get('/api/articles?limit=4').expect(200);
  assert.deepEqual([all.items.length, all.total, all.pages], [4, 6, 2]);
  const { body: health } = await request(server.app).get('/api/articles?category=Health');
  assert.equal(health.total, 2);
  const { body: found } = await request(server.app).get('/api/articles?search=OHIP');
  assert.ok(found.total >= 1);
  await request(server.app).get('/api/articles?search=(').expect(200);

  const { body } = await request(server.app).get(`/api/articles/${ARTICLES[0].slug}`).expect(200);
  assert.equal(body.related.length, 3);
  assert.equal(body.related[0].category, ARTICLES[0].category);
  await request(server.app).get('/api/articles/draft').expect(404);
});

test('CORS allows only the website', async () => {
  const allowed = await request(server.app).get('/api/health').set('Origin', ORIGIN);
  assert.equal(allowed.headers['access-control-allow-origin'], ORIGIN);
  assert.equal(allowed.headers['access-control-allow-credentials'], 'true');
  const other = await request(server.app).get('/api/health').set('Origin', 'https://evil.example');
  assert.equal(other.headers['access-control-allow-origin'], undefined);
});

test('unknown paths and broken JSON get clean errors', async () => {
  await request(server.app).get('/api/nope').expect(404);
  await request(server.app)
    .post('/api/leads')
    .set('Content-Type', 'application/json')
    .send('{"a":')
    .expect(400);
});
