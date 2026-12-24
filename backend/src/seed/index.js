// Creates the first admin and the starter articles. Safe to run again: it never overwrites.
import 'dotenv/config';
import bcrypt from 'bcrypt';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import { Article } from '../models/Article.js';
import { User } from '../models/User.js';
import { ARTICLES } from './articles.js';

const DAY = 24 * 60 * 60 * 1000;
const MIN_PASSWORD = 12;

async function seedAdmin() {
  const { SEED_ADMIN_NAME, SEED_ADMIN_EMAIL, SEED_ADMIN_PASSWORD } = process.env;
  if (!SEED_ADMIN_EMAIL || !SEED_ADMIN_PASSWORD) {
    console.log('Admin skipped: set SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD to create one.');
    return;
  }
  if (SEED_ADMIN_PASSWORD.length < MIN_PASSWORD) {
    throw new Error(`SEED_ADMIN_PASSWORD needs at least ${MIN_PASSWORD} characters`);
  }
  const email = SEED_ADMIN_EMAIL.trim().toLowerCase();
  if (await User.exists({ email })) {
    console.log(`Admin ${email} already exists.`);
    return;
  }
  await User.create({
    name: SEED_ADMIN_NAME || 'Admin',
    email,
    passwordHash: await bcrypt.hash(SEED_ADMIN_PASSWORD, 12),
    role: 'admin',
  });
  console.log(`Admin ${email} created.`);
}

async function seedArticles() {
  let created = 0;
  for (const [index, article] of ARTICLES.entries()) {
    const { upsertedCount } = await Article.updateOne(
      { slug: article.slug },
      {
        $setOnInsert: {
          ...article,
          author: 'MH Insurance',
          status: 'published',
          publishedAt: new Date(Date.now() - index * DAY),
        },
      },
      { upsert: true },
    );
    created += upsertedCount;
  }
  console.log(`${created} articles created, ${ARTICLES.length - created} already there.`);
}

try {
  await connectDB();
  await seedAdmin();
  await seedArticles();
} finally {
  await mongoose.disconnect();
}
