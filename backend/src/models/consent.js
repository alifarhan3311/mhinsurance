/** Proof of consent, stored with everything a visitor submits (CASL). */
export const consentFields = {
  given: { type: Boolean, required: true },
  text: { type: String, required: true },
  at: { type: Date, required: true },
  ip: String,
};
