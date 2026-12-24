import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const EMPTY = { services: [], province: 'ON' };

/** Quote answers. Kept in localStorage so a visitor can come back and finish. */
export const useQuote = create(
  persist(
    (set) => ({
      step: 'services',
      answers: EMPTY,
      goTo: (step) => set({ step }),
      save: (values) => set((state) => ({ answers: { ...state.answers, ...values } })),
      reset: () => set({ step: 'services', answers: EMPTY }),
    }),
    {
      name: 'mh-quote',
      version: 1,
      // Contact details stay out of storage in case the device is shared.
      partialize: ({ step, answers }) => {
        const { email, phone, message, ...kept } = answers;
        void [email, phone, message];
        return { step, answers: kept };
      },
    },
  ),
);
