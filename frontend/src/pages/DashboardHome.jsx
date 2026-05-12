// frontend/src/pages/DashboardHome.jsx
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import useDashboardStore from '../store/useDashboardStore';
import { Target, Clock, CheckCircle, Store, ArrowRight } from 'lucide-react';
import './DashboardHome.css';

export default function DashboardHome() {
  const { data, fetchDashboardData, isLoading } = useDashboardStore();

  useEffect(() => {
    fetchDashboardData();
  }, []);

  if (isLoading || !data) return <div className="p-8 text-gray-500">Loading Dashboard...</div>;

  const { metrics, recentTasks, businessesPreview } = data;

  return (
    <div className="dashboard-home">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Welcome to your Dashboard</h1>
        <p className="text-gray-500">Here is a high-level overview of your local SEO growth.</p>
      </div>

      {/* METRICS ROW */}
      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-header">
            <span className="metric-title">Growth Progress</span>
            <Target size={20} className="text-blue-500" />
          </div>
          <div className="metric-value text-blue-600">{metrics.progressPercentage}%</div>
          <div className="progress-bar-bg mt-3">
            <div className="progress-bar-fill" style={{ width: `${metrics.progressPercentage}%` }}></div>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <span className="metric-title">Pending Actions</span>
            <Clock size={20} className="text-yellow-500" />
          </div>
          <div className="metric-value">{metrics.pendingTasks}</div>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <span className="metric-title">Completed Actions</span>
            <CheckCircle size={20} className="text-green-500" />
          </div>
          <div className="metric-value">{metrics.completedTasks}</div>
        </div>

        <div className="metric-card">
          <div className="metric-header">
            <span className="metric-title">Connected Locations</span>
            <Store size={20} className="text-purple-500" />
          </div>
          <div className="metric-value">{metrics.totalBusinesses}</div>
        </div>
      </div>

      {/* BOTTOM SECTIONS */}
      <div className="dashboard-sections mt-8">
        {/* Urgent Tasks */}
        <div className="dash-section-card">
          <div className="section-header">
            <h3 className="font-semibold text-lg">Next Actions</h3>
            <Link to="/tasks" className="view-all-link">View All <ArrowRight size={14} /></Link>
          </div>
          <div className="section-body">
            {recentTasks.length === 0 ? (
              <p className="text-gray-500 text-sm py-4">No pending tasks! You are all caught up.</p>
            ) : (
              recentTasks.map(task => (
                <div key={task._id} className="quick-task-item">
                  <div className={`w-2 h-2 rounded-full ${task.impact === 'high' ? 'bg-red-500' : 'bg-blue-500'}`}></div>
                  <span className="font-medium text-gray-700">{task.title}</span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Business Preview */}
        <div className="dash-section-card">
          <div className="section-header">
            <h3 className="font-semibold text-lg">Active Businesses</h3>
            <Link to="/businesses" className="view-all-link">Manage <ArrowRight size={14} /></Link>
          </div>
          <div className="section-body">
            {businessesPreview.length === 0 ? (
              <p className="text-gray-500 text-sm py-4">No businesses connected yet.</p>
            ) : (
              businessesPreview.map(business => (
                <div key={business._id} className="quick-business-item">
                  <Store size={16} className="text-gray-400" />
                  <span className="font-medium text-gray-700">{business.name}</span>
                  <span className="text-xs text-gray-400 ml-auto">{business.location}</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}