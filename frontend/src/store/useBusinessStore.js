// frontend/src/store/useBusinessStore.js
import { create } from 'zustand';
import api from '../services/api';

const useBusinessStore = create((set, get) => ({
  businesses: [],
  isLoading: false,
  error: null,

  fetchBusinesses: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.get('/businesses');
      set({ businesses: response.data, isLoading: false });
    } catch (err) {
      set({ error: err.response?.data?.message || 'Failed to fetch businesses', isLoading: false });
    }
  },

  addBusiness: async (businessData) => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.post('/businesses', businessData);
      set((state) => ({ 
        businesses: [...state.businesses, response.data],
        isLoading: false 
      }));
      return true; // Return true on success to close modals
    } catch (err) {
      set({ error: err.response?.data?.message || 'Failed to add business', isLoading: false });
      return false;
    }
  },

  deleteBusiness: async (id) => {
    try {
      await api.delete(`/businesses/${id}`);
      set((state) => ({
        businesses: state.businesses.filter((b) => b._id !== id)
      }));
    } catch (err) {
      console.error("Failed to delete business", err);
    }
  }
}));

export default useBusinessStore;