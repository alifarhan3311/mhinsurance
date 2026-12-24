import { COMPANY } from '../config/company.js';

// Staff see every time in office time, wherever they are.
const format = (options) => {
  const formatter = new Intl.DateTimeFormat('en-CA', { timeZone: COMPANY.timezone, ...options });
  return (value) => formatter.format(new Date(value));
};

export const formatDateTime = format({ dateStyle: 'medium', timeStyle: 'short' });
export const formatDay = format({ dateStyle: 'medium' });
export const formatTime = format({ timeStyle: 'short' });
/** YYYY-MM-DD */
export const isoDay = format({});

/** `month` is "YYYY-MM". */
export function shiftMonth(month, by) {
  const [year, number] = month.split('-').map(Number);
  return new Date(Date.UTC(year, number - 1 + by, 1)).toISOString().slice(0, 7);
}

export const formatMonth = (month) =>
  new Intl.DateTimeFormat('en-CA', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
    new Date(`${month}-01T00:00:00Z`),
  );

/** Weeks of a month as rows of "YYYY-MM-DD", with null outside the month. */
export function monthGrid(month) {
  const [year, number] = month.split('-').map(Number);
  const offset = new Date(Date.UTC(year, number - 1, 1)).getUTCDay();
  const days = new Date(Date.UTC(year, number, 0)).getUTCDate();
  const cells = Array.from({ length: Math.ceil((offset + days) / 7) * 7 }, (_, index) => {
    const day = index - offset + 1;
    return day >= 1 && day <= days ? `${month}-${String(day).padStart(2, '0')}` : null;
  });
  return Array.from({ length: cells.length / 7 }, (_, week) => cells.slice(week * 7, week * 7 + 7));
}
