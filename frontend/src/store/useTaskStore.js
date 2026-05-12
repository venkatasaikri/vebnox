// frontend/src/store/useTaskStore.js
import { create } from 'zustand';
import api from '../services/api';

const useTaskStore = create((set, get) => ({
  tasks: [],
  analytics: { total: 0, completed: 0, pending: 0, progressPercentage: 0 }, // New state
  isLoading: false,

  fetchTasks: async () => {
    set({ isLoading: true });
    try {
      const response = await api.get('/tasks');
      set({ tasks: response.data, isLoading: false });
    } catch (error) {
      console.error("Failed to fetch tasks", error);
      set({ isLoading: false });
    }
  },

  // New function to fetch progress data
  fetchAnalytics: async () => {
    try {
      const response = await api.get('/tasks/analytics');
      set({ analytics: response.data });
    } catch (error) {
      console.error("Failed to fetch analytics", error);
    }
  },

  updateTaskStatus: async (taskId, status, proofData = null) => {
    try {
      const payload = { status };
      if (proofData) {
        payload.proofUrl = proofData.url;
        payload.proofType = proofData.type;
      }

      const response = await api.put(`/tasks/${taskId}/status`, payload);
      
      set((state) => ({
        tasks: state.tasks.map(t => t._id === taskId ? response.data : t)
      }));

      // Refresh analytics after a task is updated!
      get().fetchAnalytics(); 

    } catch (error) {
      console.error("Failed to update task", error);
    }
  }
}));

export default useTaskStore;