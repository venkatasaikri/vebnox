// src/services/api.js
import axios from 'axios';

// Create an Axios instance pointing to your backend API
const api = axios.create({
  baseURL:import.meta.env.VITE_API_URL || 'http://localhost:5000/api', // Make sure this matches your Node.js server port
});

// Interceptor to automatically attach the token to all requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  
  return config;
}, (error) => {
  return Promise.reject(error);
});

export default api;