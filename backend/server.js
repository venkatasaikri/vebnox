// backend/server.js
import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { connectDB } from './config/db.js';

// Route Imports
import authRoutes from './routes/authRoutes.js';
import taskRoutes from './routes/taskRoutes.js';
import businessRoutes from './routes/businessRoutes.js';
import dashboardRoutes from './routes/dashboardRoutes.js';
import reviewRoutes from './routes/reviewRoutes.js';
import rankRoutes from './routes/rankRoutes.js';
import competitorRoutes from './routes/competitorRoutes.js';
import aiRoutes from './routes/aiRoutes.js';
import notificationRoutes from './routes/notificationRoutes.js'; // 🚀 NEW: Notification Routes

// Service Imports
import { startTaskEngine } from './services/taskEngine.js';

// Load Environment Variables
dotenv.config();

// Connect to MongoDB
connectDB();

// Initialize Express App
const app = express();

// Global Middleware
app.use(cors()); // Allow cross-origin requests from your React frontend
app.use(express.json()); // Parse incoming JSON payloads
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded data

// Mount API Routes
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/businesses', businessRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/reviews', reviewRoutes); 
app.use('/api/ranks', rankRoutes); 
app.use('/api/competitors', competitorRoutes);
app.use('/api/ai', aiRoutes); 
app.use('/api/notifications', notificationRoutes); // 🚀 Mounted Notification Routes

// Health Check Route
app.get('/', (req, res) => {
  res.send('Vebnox MGE API is running gracefully...');
});

// Global Error Handling Middleware
app.use((err, req, res, next) => {
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode);
  res.json({
    message: err.message,
    // Only show stack trace in development
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
});

// Start the Intelligent Task & Alert Engine (Background Cron Job)
startTaskEngine();

// Boot the Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});