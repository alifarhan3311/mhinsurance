const BUSINESS = ['group-benefits-insurance', 'business-insurance'];
const NEARBY = ['scarborough', 'toronto', 'markham'];

export function scoreLead({ services = [], phone, preferredContact, city = '' }) {
  let score = 0;
  if (services.some((slug) => BUSINESS.includes(slug))) score += 30;
  if (services.length > 1) score += 20;
  if (phone) score += 20;
  if (preferredContact === 'phone') score += 15;
  if (NEARBY.includes((city ?? '').trim().toLowerCase())) score += 10;
  return score;
}

/** Lowest score for each priority, highest first. */
const LEVELS = [
  ['high', 60],
  ['medium', 30],
  ['low', 0],
];

export const priorityOf = (score) => LEVELS.find(([, minimum]) => score >= minimum)[0];

/** Mongo filter for the scores inside one priority. */
export function priorityRange(priority) {
  const index = LEVELS.findIndex(([name]) => name === priority);
  const range = { $gte: LEVELS[index][1] };
  if (index > 0) range.$lt = LEVELS[index - 1][1];
  return range;
}
