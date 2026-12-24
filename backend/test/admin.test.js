import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import request from 'supertest';
import { startApp, validLead } from './setup.js';

let server;
let admin;

before(async () => {
  server = await startApp();
  admin = await server.logIn();
  const leads = [
    { firstName: 'Amina', lastName: 'Khan', services: ['pet-insurance'] },
    {
      firstName: 'Ben',
      services: ['business-insurance', 'home-insurance'],
      preferredContact: 'phone',
      city: 'Toronto',
    },
    { firstName: 'Cara', type: 'contact', services: [], phone: '' },
  ];
  for (const lead of leads) await server.post('/api/leads', validLead(lead)).expect(201);
});
after(() => server.stop());

test('admin routes need a session', async () => {
  for (const path of ['stats', 'users', 'leads', 'articles', 'appointments', 'settings']) {
    await request(server.app).get(`/api/admin/${path}`).expect(401);
  }
  await request(server.app)
    .get('/api/admin/leads')
    .set('Cookie', 'mh_admin=not-a-token')
    .expect(401);
});

test('login sets a protected cookie and refuses wrong passwords', async () => {
  await server
    .post('/api/auth/login', { email: 'admin@example.com', password: 'wrong' })
    .expect(401);
  await server
    .post('/api/auth/login', { email: { $gt: '' }, password: { $gt: '' } })
    .expect(400);
  const agent = await server.logIn();
  const { body } = await agent.get('/api/auth/me').expect(200);
  assert.equal(body.email, 'admin@example.com');
  assert.equal(body.passwordHash, undefined);
  await agent.post('/api/auth/logout').expect(204);
  await agent.get('/api/auth/me').expect(401);
});

test('the cookie works across sites in production', async () => {
  const { cookieOptions } = await import('../src/middleware/auth.js');
  process.env.NODE_ENV = 'production';
  const options = cookieOptions();
  delete process.env.NODE_ENV;
  assert.deepEqual(
    [options.httpOnly, options.secure, options.sameSite],
    [true, true, 'none'],
  );
});

test('changes from another website are refused', async () => {
  await admin
    .patch('/api/admin/settings')
    .set('Origin', 'https://evil.example')
    .send({ banner: 'hacked' })
    .expect(403);
});

test('leads can be filtered, searched and sorted', async () => {
  const names = async (query) => {
    const { body } = await admin.get(`/api/admin/leads?${query}`).expect(200);
    return body.items.map(({ firstName }) => firstName);
  };
  assert.deepEqual(await names('sort=score'), ['Ben', 'Amina', 'Cara']);
  assert.deepEqual(await names('type=contact'), ['Cara']);
  assert.deepEqual(await names('search=amina%20khan'), ['Amina']);
  assert.deepEqual(await names('service=home-insurance'), ['Ben']);
  assert.deepEqual(await names('priority=high'), ['Ben']);
  assert.deepEqual(await names('to=2020-01-01'), []);
  await admin.get('/api/admin/leads?sort=passwordHash').expect(400);
});

test('a lead can be updated with a status, note and owner', async () => {
  const { body: list } = await admin.get('/api/admin/leads?search=ben');
  const path = `/api/admin/leads/${list.items[0]._id}`;
  const { body: users } = await admin.get('/api/admin/users').expect(200);
  const { body } = await admin
    .patch(path)
    .send({ status: 'contacted', note: 'Left a voicemail', assignedTo: users.items[0].id })
    .expect(200);
  assert.equal(body.status, 'contacted');
  assert.equal(body.notes[0].by.name, 'admin');
  assert.equal(body.assignedTo.name, 'admin');
  assert.ok(body.consent.text);
  await admin.patch(path).send({ status: 'nope' }).expect(400);
  await admin.get('/api/admin/leads/not-an-id').expect(400);
  await admin.get('/api/admin/leads/aaaaaaaaaaaaaaaaaaaaaaaa').expect(404);
});

test('leads export as CSV', async () => {
  const response = await admin.get('/api/admin/leads?format=csv&type=quote').expect(200);
  assert.match(response.headers['content-type'], /text\/csv/);
  assert.equal(response.text.trim().split('\r\n').length, 3);
  assert.ok(response.text.includes('Business Insurance; Home Insurance'));
});

test('stats count statuses, services and weeks', async () => {
  const { body } = await admin.get('/api/admin/stats').expect(200);
  assert.equal(body.byStatus.reduce((sum, { count }) => sum + count, 0), 3);
  assert.equal(body.byService.length, 3);
  assert.deepEqual(body.weeks, { thisWeek: 3, lastWeek: 0 });
  assert.equal(body.recent.length, 3);
});

test('articles can be written, published, unpublished and deleted', async () => {
  const { body: draft } = await admin
    .post('/api/admin/articles')
    .send({ title: 'My first guide', body: 'Text' })
    .expect(201);
  assert.deepEqual([draft.slug, draft.status], ['my-first-guide', 'draft']);
  await request(server.app).get('/api/articles/my-first-guide').expect(404);

  await admin.post('/api/admin/articles').send({ title: 'My first guide' }).expect(409);
  const path = `/api/admin/articles/${draft._id}`;
  const { body: live } = await admin
    .put(path)
    .send({ title: 'My first guide', status: 'published', coverImage: '' })
    .expect(200);
  assert.ok(live.publishedAt);
  await request(server.app).get('/api/articles/my-first-guide').expect(200);
  await admin
    .put(path)
    .send({ title: 'x', coverImage: 'javascript:alert(1)' })
    .expect(400);
  await admin.delete(path).expect(204);
  await admin.get(path).expect(404);
});

test('appointments can be added, confirmed and moved', async () => {
  const { body: created } = await admin
    .post('/api/admin/appointments')
    .send({ name: 'Walk In', date: '2027-02-10', time: '14:00' })
    .expect(201);
  assert.equal(created.requestedAt, '2027-02-10T19:00:00.000Z');
  const path = `/api/admin/appointments/${created._id}`;
  const { body: confirmed } = await admin.patch(path).send({ status: 'confirmed' }).expect(200);
  assert.ok(confirmed.confirmedAt);
  const { body: list } = await admin.get('/api/admin/appointments?from=2027-02-01&to=2027-03-01');
  assert.equal(list.items.length, 1);
  await admin.delete(path).expect(204);
});

test('settings reach the public site, except staff addresses', async () => {
  const changes = {
    banner: 'Closed on Monday',
    hours: [{ days: 'Monday', time: 'Closed' }],
    notificationRecipients: ['staff@example.com'],
  };
  await admin.patch('/api/admin/settings').send(changes).expect(200);
  const { body } = await request(server.app).get('/api/settings').expect(200);
  assert.deepEqual(body, { banner: changes.banner, hours: changes.hours });
  await admin.patch('/api/admin/settings').send({ notificationRecipients: ['x'] }).expect(400);
  const staff = await server.logIn('staff');
  await staff.patch('/api/admin/settings').send({ banner: '' }).expect(403);
});

test('uploads accept only real images', async () => {
  const upload = (buffer) => admin.post('/api/admin/uploads').attach('image', buffer, 'photo.png');
  await upload(Buffer.from('<svg onload="alert(1)">')).expect(400);
  await upload(Buffer.alloc(4_100_000)).expect(400);
  delete process.env.BLOB_READ_WRITE_TOKEN;
  await upload(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0, 0, 0, 0])).expect(501);
});
