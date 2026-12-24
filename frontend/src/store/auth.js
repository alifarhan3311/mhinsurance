import { create } from 'zustand';
import { fetchMe, logIn, logOut } from '../lib/adminApi.js';
import { api } from '../lib/api.js';

/** `status` is 'checking', 'in', 'out' or 'offline'. */
export const useAuth = create((set) => ({
  user: null,
  status: 'checking',
  async check() {
    set({ status: 'checking' });
    try {
      set({ user: await fetchMe(), status: 'in' });
    } catch (error) {
      set({ user: null, status: error.response?.status === 401 ? 'out' : 'offline' });
    }
  },
  async logIn(credentials) {
    set({ user: await logIn(credentials), status: 'in' });
  },
  async logOut() {
    await logOut();
    set({ user: null, status: 'out' });
  },
}));

// An expired session sends staff back to the login page, whatever they were doing.
api.interceptors.response.use(undefined, (error) => {
  const { status } = useAuth.getState();
  if (error.response?.status === 401 && status === 'in') {
    useAuth.setState({ user: null, status: 'out' });
  }
  return Promise.reject(error);
});
