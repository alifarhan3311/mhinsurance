import { api } from './api.js';

const data = (request) => request.then((response) => response.data);

export const logIn = (credentials) => data(api.post('/auth/login', credentials));
export const logOut = () => api.post('/auth/logout');
export const fetchMe = () => data(api.get('/auth/me'));

export const fetchStats = (signal) => data(api.get('/admin/stats', { signal }));
export const fetchUsers = (signal) => data(api.get('/admin/users', { signal }));

export const fetchLeads = (params, signal) => data(api.get('/admin/leads', { params, signal }));
export const fetchLead = (id, signal) => data(api.get(`/admin/leads/${id}`, { signal }));
export const updateLead = (id, changes) => data(api.patch(`/admin/leads/${id}`, changes));

export async function downloadLeads(params) {
  const blob = await data(
    api.get('/admin/leads', { params: { ...params, format: 'csv' }, responseType: 'blob' }),
  );
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'mh-insurance-leads.csv';
  link.click();
  URL.revokeObjectURL(url);
}

export const fetchAppointments = (params, signal) =>
  data(api.get('/admin/appointments', { params, signal }));
export const updateAppointment = (id, changes) =>
  data(api.patch(`/admin/appointments/${id}`, changes));

export const fetchAllArticles = (signal) => data(api.get('/admin/articles', { signal }));
export const fetchArticleById = (id, signal) => data(api.get(`/admin/articles/${id}`, { signal }));
export const saveArticle = (id, article) =>
  data(id ? api.put(`/admin/articles/${id}`, article) : api.post('/admin/articles', article));
export const deleteArticle = (id) => api.delete(`/admin/articles/${id}`);
export function uploadImage(file) {
  const form = new FormData();
  form.append('image', file);
  return data(api.post('/admin/uploads', form, { timeout: 60000 }));
}

export const fetchSettings = (signal) => data(api.get('/admin/settings', { signal }));
export const saveSettings = (changes) => data(api.patch('/admin/settings', changes));

/** The server's own explanation when it gave one, or `fallback`. */
export const serverMessage = (error, fallback) =>
  (error.response?.status < 500 || error.response?.status === 501) && error.response.data?.error
    ? error.response.data.error
    : fallback;
