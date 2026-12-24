// Vercel entry point. The app connects to the database itself, after CORS headers are set,
// so the website can read the error if the database is unavailable.
import app from '../src/app.js';

export default function handler(req, res) {
  return app(req, res);
}
