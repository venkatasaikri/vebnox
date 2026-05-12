// frontend/src/store/useReviewStore.js
import { create } from 'zustand';
import api from '../services/api';

const useReviewStore = create((set) => ({
  isLogging: false,

  logReviewSent: async (businessId) => {
    set({ isLogging: true });
    try {
      await api.post(`/reviews/log-send/${businessId}`);
      set({ isLogging: false });
      return true;
    } catch (error) {
      console.error("Failed to log review send", error);
      set({ isLogging: false });
      return false;
    }
  }
}));

export default useReviewStore;