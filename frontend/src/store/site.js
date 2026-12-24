import { create } from 'zustand';
import { COMPANY } from '../config/company.js';
import { fetchSiteSettings } from '../lib/api.js';

/** Office hours and notice banner. Admin settings replace the defaults once they load. */
export const useSite = create((set) => ({
  hours: COMPANY.hours,
  banner: '',
  async load() {
    try {
      const { hours, banner } = await fetchSiteSettings();
      set({ hours: hours?.length ? hours : COMPANY.hours, banner: banner ?? '' });
    } catch {
      // Keep the defaults when the API cannot be reached.
    }
  },
}));
