import { COMPANY } from '../config/company.js';

/** Today's date at the office, as YYYY-MM-DD. */
const officeToday = () => new Intl.DateTimeFormat('en-CA', { timeZone: COMPANY.timezone }).format();

function addDays(isoDate, days) {
  const date = new Date(`${isoDate}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

export const firstBookableDate = () => addDays(officeToday(), 1);
export const lastBookableDate = () => addDays(officeToday(), 90);

export function isBookableDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const weekday = new Date(`${value}T00:00:00Z`).getUTCDay();
  const isWeekday = weekday >= 1 && weekday <= 5;
  return isWeekday && value >= firstBookableDate() && value <= lastBookableDate();
}

/** Half-hour start times from 9:00 to 17:30, matching office hours. */
export const BOOKING_TIMES = Array.from({ length: 18 }, (_, index) => {
  const hour = 9 + Math.floor(index / 2);
  const minutes = index % 2 ? '30' : '00';
  return {
    value: `${String(hour).padStart(2, '0')}:${minutes}`,
    label: `${hour > 12 ? hour - 12 : hour}:${minutes} ${hour < 12 ? 'AM' : 'PM'}`,
  };
});
