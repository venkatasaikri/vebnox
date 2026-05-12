// frontend/src/store/useDashboardStore.js
import { create } from 'zustand';
import api from '../services/api';

const useDashboardStore = create((set) => ({
  data: null,
  isLoading: true,

  fetchDashboardData: async () => {
    set({ isLoading: true });
    try {
      const response = await api.get('/dashboard');
      set({ data: response.data, isLoading: false });
    } catch (error) {
      console.error("Failed to fetch dashboard data", error);
      set({ isLoading: false });
    }
  }
}));

export default useDashboardStore;