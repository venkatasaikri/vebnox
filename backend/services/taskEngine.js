// backend/services/taskEngine.js
import cron from 'node-cron';
import Business from '../models/Business.js';
import Task from '../models/Task.js';
import Notification from '../models/Notification.js'; // 🚀 NEW: Import Notification model

const generateDynamicTasksAndAlerts = async () => {
  console.log('⚙️ Running Dynamic Task & Alert Engine...');
  
  try {
    const businesses = await Business.find({});

    for (const business of businesses) {
      const { metrics, user } = business;
      
      // --- 1. GENERATE TASKS (Your existing logic) ---
      if (metrics.reviewCount < 50) {
        const existingTask = await Task.findOne({ business: business._id, type: 'Reputation', status: 'Pending' });
        if (!existingTask) {
          await Task.create({
            business: business._id, assignedTo: user, title: 'Get 5 new customer reviews this week', type: 'Reputation', impact: 'high'
          });
        }
      }

      const sevenDaysAgo = new Date();
      sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
      
      if (!metrics.lastPostDate || new Date(metrics.lastPostDate) < sevenDaysAgo) {
        const existingTask = await Task.findOne({ business: business._id, type: 'Engagement', status: 'Pending' });
        if (!existingTask) {
          await Task.create({
            business: business._id, assignedTo: user, title: 'Publish a new update to Google Maps', type: 'Engagement', impact: 'high'
          });
        }
      }

      // --- 🚀 2. GENERATE ALERTS & REMINDERS ---
      
      // Find tasks that have been pending for more than 3 days
      const threeDaysAgo = new Date();
      threeDaysAgo.setDate(threeDaysAgo.getDate() - 3);

      const overdueTasks = await Task.find({
        business: business._id,
        status: 'Pending',
        createdAt: { $lt: threeDaysAgo }
      });

      if (overdueTasks.length > 0) {
        // Check if we already alerted them today to avoid spamming
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const existingAlert = await Notification.findOne({
          user: user,
          type: 'alert',
          createdAt: { $gte: today }
        });

        if (!existingAlert) {
          await Notification.create({
            user: user,
            title: 'Action Required: Overdue Tasks',
            message: `You have ${overdueTasks.length} growth tasks waiting for you. Completing these boosts your SEO.`,
            type: 'alert',
            actionLink: '/tasks'
          });
        }
      }
    }
    console.log('✅ Dynamic tasks and alerts synced.');
  } catch (error) {
    console.error('❌ Engine Error:', error);
  }
};

export const startTaskEngine = () => {
  // Runs every midnight
  cron.schedule('0 0 * * *', generateDynamicTasksAndAlerts);
  console.log('⚙️ MGE Task & Alert Engine Initialized.');
};