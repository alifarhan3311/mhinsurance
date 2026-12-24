/** Bots fill in the hidden "website" field. Pretend it worked so they do not adapt. */
export function honeypot(req, res, next) {
  if (req.body?.website) {
    res.status(201).json({ ok: true });
    return;
  }
  next();
}
