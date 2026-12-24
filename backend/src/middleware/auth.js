import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { User } from '../models/User.js';
import { HttpError } from '../utils/httpError.js';

export const COOKIE_NAME = 'mh_admin';
export const SESSION_MS = 12 * 60 * 60 * 1000;

export function cookieOptions() {
  const domain = process.env.COOKIE_DOMAIN || undefined;
  return {
    httpOnly: true,
    secure: env.isProduction,
    // Without a shared parent domain the API is a different site, so the cookie must allow that.
    sameSite: env.isProduction && !domain ? 'none' : 'lax',
    domain,
    path: '/',
  };
}

export const signSession = (user) =>
  jwt.sign({ sub: user.id }, env.jwtSecret, { algorithm: 'HS256', expiresIn: SESSION_MS / 1000 });

export async function requireAuth(req, _res, next) {
  const token = req.cookies?.[COOKIE_NAME];
  let payload;
  try {
    payload = jwt.verify(token, env.jwtSecret, { algorithms: ['HS256'] });
  } catch {
    throw new HttpError(401, 'Log in to continue');
  }
  req.user = await User.findById(payload.sub);
  if (!req.user) throw new HttpError(401, 'Log in to continue');
  next();
}

export const requireRole = (role) => (req, _res, next) => {
  if (req.user.role !== role) throw new HttpError(403, 'Only an admin can do this');
  next();
};

/** Refuses changes sent from other websites, since the session cookie would travel with them. */
export function checkOrigin(req, _res, next) {
  const isRead = ['GET', 'HEAD', 'OPTIONS'].includes(req.method);
  const { origin } = req.headers;
  if (!isRead && origin && !env.clientUrls.includes(origin)) {
    throw new HttpError(403, 'This origin is not allowed');
  }
  next();
}
