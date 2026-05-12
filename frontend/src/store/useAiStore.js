// frontend/src/store/useAiStore.js
import { create } from 'zustand';
import api from '../services/api';

const useAiStore = create((set) => ({
  isGeneratingPost: false,
  isGeneratingReply: false,

  generatePost: async (payload) => {
    set({ isGeneratingPost: true });
    try {
      const response = await api.post('/ai/generate-post', payload);
      set({ isGeneratingPost: false });
      return response.data.result;
    } catch (error) {
      console.error("Failed to generate post", error);
      set({ isGeneratingPost: false });
      return "Error generating content. Please try again.";
    }
  },

  generateReply: async (payload) => {
    set({ isGeneratingReply: true });
    try {
      const response = await api.post('/ai/generate-reply', payload);
      set({ isGeneratingReply: false });
      return response.data.result;
    } catch (error) {
      console.error("Failed to generate reply", error);
      set({ isGeneratingReply: false });
      return "Error generating reply. Please try again.";
    }
  }
}));

export default useAiStore;