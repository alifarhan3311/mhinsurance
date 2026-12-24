import { COMPANY } from '../config/company.js';

const DAY = 24 * 60 * 60 * 1000;

const officeParts = new Intl.DateTimeFormat('en-CA', {
  timeZone: COMPANY.timezone,
  hourCycle: 'h23',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
});

/** Milliseconds the office clock is ahead of UTC at a given moment. */
function officeOffset(date) {
  const parts = Object.fromEntries(
    officeParts.formatToParts(date).map(({ type, value }) => [type, Number(value)]),
  );
  const asUtc = Date.UTC(
    parts.year,
    parts.month - 1,
    parts.day,
    parts.hour,
    parts.minute,
    parts.second,
  );
  return asUtc - Math.floor(date.getTime() / 1000) * 1000;
}

/** Turns an office date and time ("2027-01-15", "09:30") into the matching moment. */
export function fromOfficeTime(date, time = '00:00') {
  const guess = new Date(`${date}T${time}:00Z`);
  const firstPass = new Date(guess.getTime() - officeOffset(guess));
  // The offset can differ on the other side of a daylight saving change.
  return new Date(guess.getTime() - officeOffset(firstPass));
}

/** The office date for a moment, as YYYY-MM-DD. */
export const officeDate = (date = new Date()) =>
  new Intl.DateTimeFormat('en-CA', { timeZone: COMPANY.timezone }).format(date);

export function addDays(isoDate, days) {
  return new Date(Date.parse(`${isoDate}T00:00:00Z`) + days * DAY).toISOString().slice(0, 10);
}

export const weekday = (isoDate) => new Date(`${isoDate}T00:00:00Z`).getUTCDay();

/** Start of the current office week (Monday), and of the week before. */
export function weekStarts(now = new Date()) {
  const today = officeDate(now);
  const monday = addDays(today, -((weekday(today) + 6) % 7));
  return { thisWeek: fromOfficeTime(monday), lastWeek: fromOfficeTime(addDays(monday, -7)) };
}

export const formatOfficeTime = (date) =>
  new Intl.DateTimeFormat('en-CA', {
    timeZone: COMPANY.timezone,
    dateStyle: 'full',
    timeStyle: 'short',
  }).format(date);
