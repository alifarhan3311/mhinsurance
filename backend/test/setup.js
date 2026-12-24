import bcrypt from 'bcrypt';
import { MongoMemoryServer } from 'mongodb-memory-server-core';
import mongoose from 'mongoose';
import request from 'supertest';

export const ORIGIN = 'http://localhost:5173';
export const PASSWORD = 'a long test password';
const CONSENT = { given: true, text: 'I consent to being contacted.' };

export const validLead = (changes) => ({
  type: 'quote',
  firstName: 'Test',
  lastName: 'Person',
  email: 'test@example.com',
  phone: '416 555 0100',
  services: ['term-life-insurance'],
  consent: CONSENT,
  website: '',
  ...changes,
});

/** Starts the real app against a throwaway database. */
export async function startApp() {
  process.env.JWT_SECRET = 'test-secret-test-secret-test-secret';
  process.env.CLIENT_URL = ORIGIN;
  delete process.env.SMTP_HOST;
  const mongo = await MongoMemoryServer.create();
  process.env.MONGODB_URI = mongo.getUri();
  const { default: app } = await import('../src/app.js');
  const { connectDB } = await import('../src/config/db.js');
  await connectDB();

  let visitors = 0;
  return {
    app,
    /** Each call comes from a new address, so rate limits do not affect other tests. */
    post: (path, body) =>
      request(app).post(path).set('X-Forwarded-For', `10.0.0.${(visitors += 1)}`).send(body),
    async logIn(role = 'admin') {
      const { User } = await import('../src/models/User.js');
      const email = `${role}@example.com`;
      await User.updateOne(
        { email },
        { name: role, email, role, passwordHash: await bcrypt.hash(PASSWORD, 4) },
        { upsert: true },
      );
      const agent = request.agent(app);
      await agent
        .post('/api/auth/login')
        .set('X-Forwarded-For', `10.0.1.${(visitors += 1)}`)
        .send({ email, password: PASSWORD })
        .expect(200);
      return agent;
    },
    async stop() {
      await mongoose.disconnect();
      await mongo.stop();
    },
  };
}
