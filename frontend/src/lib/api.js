import axios from 'axios';
import { FORM } from '../content/forms.js';
import { getSource } from './source.js';

const baseURL =
  import.meta.env.VITE_API_URL || (import.meta.env.DEV ? 'http://localhost:5000/api' : '/api');

export const api = axios.create({ baseURL, withCredentials: true, timeout: 15000 });

const RESEND_WAIT = 10_000; // ms
let lastSent = 0;

/** Sends a public form. The server also limits how often one visitor can submit. */
async function submit(path, body) {
  if (Date.now() - lastSent < RESEND_WAIT) throw new Error('too-soon');
  const { data } = await api.post(path, body);
  lastSent = Date.now();
  return data;
}

export const submitLead = (lead) => submit('/leads', { ...lead, source: getSource() });
export const requestAppointment = (request) => submit('/appointments', request);
export const subscribe = (subscriber) => submit('/newsletter', subscriber);

export const fetchArticles = (params, signal) =>
  api.get('/articles', { params, signal }).then(({ data }) => data);
export const fetchArticle = (slug, signal) =>
  api.get(`/articles/${encodeURIComponent(slug)}`, { signal }).then(({ data }) => data);
export const fetchSiteSettings = () => api.get('/settings').then(({ data }) => data);

export function submitErrorMessage(error) {
  if (error.message === 'too-soon') return FORM.failed.tooSoon;
  if (error.response?.status === 429) return FORM.failed.tooMany;
  return FORM.failed.generic;
}

/** Splits "Amina Khan" into the first and last name the lead record stores. */
export function splitName(fullName) {
  const [firstName, ...rest] = fullName.trim().split(/\s+/);
  return { firstName, lastName: rest.join(' ') };
}
