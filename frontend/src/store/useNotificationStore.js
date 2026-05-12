// frontend/src/store/useNotificationStore.js
import { create } from 'zustand';
import api from '../services/api';

const useNotificationStore = create((set, get) => ({
  notifications: [],
  unreadCount: 0,

  fetchNotifications: async () => {
    try {
      const response = await api.get('/notifications');
      const data = response.data;
      set({ 
        notifications: data,
        unreadCount: data.filter(n => !n.isRead).length
      });
    } catch (error) {
      console.error("Failed to fetch notifications", error);
    }
  },

  markAsRead: async (id) => {
    try {
      await api.put(`/notifications/${id}/read`);
      set((state) => {
        const updated = state.notifications.map(n => 
          n._id === id ? { ...n, isRead: true } : n
        );
        return {
          notifications: updated,
          unreadCount: updated.filter(n => !n.isRead).length
        };
      });
    } catch (error) {
      console.error("Failed to mark as read", error);
    }
  }
}));

export default useNotificationStore;