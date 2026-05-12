// backend/controllers/dashboardController.js
import Business from '../models/Business.js';
import Task from '../models/Task.js';

// @desc    Get aggregated data for the main dashboard
// @route   GET /api/dashboard
export const getDashboardSummary = async (req, res) => {
  try {
    // 1. Fetch user's businesses
    const businesses = await Business.find({ user: req.user._id });
    const businessIds = businesses.map(b => b._id);

    // 2. Fetch user's tasks
    const tasks = await Task.find({ business: { $in: businessIds } }).sort({ createdAt: -1 });

    // 3. Calculate core metrics
    const totalBusinesses = businesses.length;
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(t => t.status === 'Completed').length;
    const pendingTasks = tasks.filter(t => t.status === 'Pending').length;

    const progressPercentage = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

    // 4. Send a clean, organized payload back to React
    res.json({
      metrics: {
        progressPercentage,
        pendingTasks,
        completedTasks,
        totalBusinesses
      },
      // Send a small preview of the most urgent tasks and businesses for the UI
      recentTasks: tasks.filter(t => t.status === 'Pending').slice(0, 3),
      businessesPreview: businesses.slice(0, 3)
    });
  } catch (error) {
    console.error("🔥 DASHBOARD ERROR:", error);
    res.status(500).json({ message: 'Failed to fetch dashboard summary' });
  }
};