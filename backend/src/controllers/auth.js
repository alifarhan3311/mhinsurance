import bcrypt from 'bcrypt';
import { COOKIE_NAME, SESSION_MS, cookieOptions, signSession } from '../middleware/auth.js';
import { User } from '../models/User.js';
import { HttpError } from '../utils/httpError.js';

// Compared against when the email is unknown, so both cases take the same time.
const DUMMY_HASH = bcrypt.hashSync('no such user', 12);

const publicUser = ({ id, name, email, role }) => ({ id, name, email, role });

export async function login(req, res) {
  const { email, password } = req.valid;
  const user = await User.findOne({ email: email.toLowerCase() }).select('+passwordHash');
  const matches = await bcrypt.compare(password, user?.passwordHash ?? DUMMY_HASH);
  if (!user || !matches) throw new HttpError(401, 'The email or password is incorrect');

  user.lastLoginAt = new Date();
  await user.save();
  res.cookie(COOKIE_NAME, signSession(user), { ...cookieOptions(), maxAge: SESSION_MS });
  res.json(publicUser(user));
}

export function logout(_req, res) {
  res.clearCookie(COOKIE_NAME, cookieOptions());
  res.status(204).end();
}

export function me(req, res) {
  res.json(publicUser(req.user));
}

export async function listUsers(_req, res) {
  const users = await User.find().sort({ name: 1 });
  res.json({ items: users.map(publicUser) });
}
