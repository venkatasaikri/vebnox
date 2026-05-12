// backend/controllers/taskController.js
import Task from '../models/Task.js';
import Business from '../models/Business.js';

// @desc    Get all tasks for logged-in user
// @route   GET /api/tasks
export const getTasks = async (req, res) => {
  try {
    // Find businesses owned by the user
    const businesses = await Business.find({ user: req.user._id });
    const businessIds = businesses.map(b => b._id);

    // Fetch tasks linked to those businesses
    const tasks = await Task.find({ business: { $in: businessIds } }).sort({ createdAt: -1 });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch tasks' });
  }
};

// @desc    Update task status & submit proof
// @route   PUT /api/tasks/:id/status
export const updateTaskStatus = async (req, res) => {
  const { status, proofUrl, proofType } = req.body;

  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: 'Task not found' });

    task.status = status;

    if (status === 'Completed' && proofUrl) {
      task.proof = {
        provided: true,
        type: proofType || 'link',
        url: proofUrl,
        submittedAt: new Date()
      };
    }

    const updatedTask = await task.save();
    res.json(updatedTask);
  } catch (error) {
    res.status(500).json({ message: 'Failed to update task' });
  }
};
// Add this to backend/controllers/taskController.js

// @desc    Get task analytics and progress for the dashboard
// @route   GET /api/tasks/analytics
export const getTaskAnalytics = async (req, res) => {
  try {
    // 1. Find all businesses owned by the user
    const businesses = await Business.find({ user: req.user._id });
    const businessIds = businesses.map(b => b._id);

    // 2. Fetch all tasks linked to those businesses
    const tasks = await Task.find({ business: { $in: businessIds } });

    // 3. Calculate the metrics
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(t => t.status === 'Completed').length;
    const pendingTasks = tasks.filter(t => t.status === 'Pending').length;
    const blockedTasks = tasks.filter(t => t.status === 'Blocked').length;

    // 4. Calculate percentage (prevent dividing by zero)
    let progressPercentage = 0;
    if (totalTasks > 0) {
      progressPercentage = Math.round((completedTasks / totalTasks) * 100);
    }

    // 5. Send the payload to the frontend
    res.json({
      total: totalTasks,
      completed: completedTasks,
      pending: pendingTasks,
      blocked: blockedTasks,
      progressPercentage
    });
  } catch (error) {
    console.error("🔥 ANALYTICS ERROR:", error);
    res.status(500).json({ message: 'Failed to fetch task analytics' });
  }
};