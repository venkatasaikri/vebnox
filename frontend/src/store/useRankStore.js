// frontend/src/store/useRankStore.js
import { create } from 'zustand';
import api from '../services/api';

const useRankStore = create((set, get) => ({
  keywords: [],
  isLoading: false,

  fetchKeywords: async (businessId) => {
    set({ isLoading: true });
    try {
      const response = await api.get(`/ranks/${businessId}`);
      set({ keywords: response.data, isLoading: false });
    } catch (error) {
      console.error("Failed to fetch keywords", error);
      set({ isLoading: false });
    }
  },

  addKeyword: async (businessId, keyword, location) => {
    try {
      const response = await api.post('/ranks', { businessId, keyword, location });
      set((state) => ({ keywords: [...state.keywords, response.data] }));
    } catch (error) {
      console.error("Failed to add keyword", error);
    }
  },

  addRankEntry: async (keywordId, rank) => {
    try {
      const response = await api.post(`/ranks/${keywordId}/entry`, { rank });
      // Update the specific keyword in the local state
      set((state) => ({
        keywords: state.keywords.map(k => k._id === keywordId ? response.data : k)
      }));
    } catch (error) {
      console.error("Failed to add rank entry", error);
    }
  }
}));

export default useRankStore;