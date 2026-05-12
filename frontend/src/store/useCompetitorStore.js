// frontend/src/store/useCompetitorStore.js
import { create } from 'zustand';
import api from '../services/api';

const useCompetitorStore = create((set, get) => ({
  competitors: [],
  isLoading: false,

  fetchCompetitors: async (businessId) => {
    set({ isLoading: true });
    try {
      const response = await api.get(`/competitors/${businessId}`);
      set({ competitors: response.data, isLoading: false });
    } catch (error) {
      console.error("Failed to fetch competitors", error);
      set({ isLoading: false });
    }
  },

  addCompetitor: async (businessId, competitorData) => {
    try {
      const response = await api.post('/competitors', { businessId, ...competitorData });
      set((state) => ({ 
        // Sort automatically by highest reviews
        competitors: [...state.competitors, response.data].sort((a, b) => b.reviewCount - a.reviewCount) 
      }));
    } catch (error) {
      console.error("Failed to add competitor", error);
    }
  },

  deleteCompetitor: async (id) => {
    try {
      await api.delete(`/competitors/${id}`);
      set((state) => ({
        competitors: state.competitors.filter(c => c._id !== id)
      }));
    } catch (error) {
      console.error("Failed to delete competitor", error);
    }
  }
}));

export default useCompetitorStore;