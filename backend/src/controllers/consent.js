/** Consent record for a submission. The time and IP come from the server, not the visitor. */
export const buildConsent = (req) => ({
  given: true,
  text: req.valid.consent.text,
  at: new Date(),
  ip: req.ip,
});
