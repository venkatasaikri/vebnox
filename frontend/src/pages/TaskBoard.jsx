// frontend/src/pages/TaskBoard.jsx
import { useEffect, useState } from 'react';
import useTaskStore from '../store/useTaskStore';
import { CheckCircle, Clock, Link as LinkIcon, Target } from 'lucide-react';
import './TaskBoard.css';

export default function TaskBoard() {
  const { tasks, analytics, fetchTasks, fetchAnalytics, updateTaskStatus, isLoading } = useTaskStore();
  const [activeProofId, setActiveProofId] = useState(null);
  const [proofUrl, setProofUrl] = useState('');

  useEffect(() => {
    fetchTasks();
    fetchAnalytics(); // Fetch the progress bar data on load
  }, []);

  const handleComplete = (taskId) => {
    if (!proofUrl) return alert("Please provide a proof link!");
    updateTaskStatus(taskId, 'Completed', { url: proofUrl, type: 'link' });
    setActiveProofId(null);
    setProofUrl('');
  };

  const pendingTasks = tasks.filter(t => t.status === 'Pending');
  const completedTasks = tasks.filter(t => t.status === 'Completed');

  if (isLoading) return <div className="p-8">Loading Engine Data...</div>;

  return (
    <div className="task-board-container">
      
      {/* 🚀 PROGRESS DASHBOARD */}
      <div className="progress-dashboard mb-8">
        <div className="flex justify-between items-end mb-2">
          <div>
            <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
              <Target size={24} className="text-blue-600" />
              Growth Progress
            </h2>
            <p className="text-sm text-gray-500">Your overall task completion rate.</p>
          </div>
          <div className="text-2xl font-bold text-blue-600">
            {analytics.progressPercentage}%
          </div>
        </div>

        <div className="progress-bar-bg">
          <div 
            className="progress-bar-fill" 
            style={{ width: `${analytics.progressPercentage}%` }}
          ></div>
        </div>

        <div className="stats-row mt-4">
          <div className="stat-box">
            <span className="stat-label">Total Tasks</span>
            <span className="stat-value">{analytics.total}</span>
          </div>
          <div className="stat-box">
            <span className="stat-label text-yellow-600">Pending</span>
            <span className="stat-value">{analytics.pending}</span>
          </div>
          <div className="stat-box">
            <span className="stat-label text-green-600">Completed</span>
            <span className="stat-value">{analytics.completed}</span>
          </div>
        </div>
      </div>
      {/* 🚀 END PROGRESS DASHBOARD */}

      {/* TASK COLUMNS */}
      <div className="flex gap-8">
        
        {/* PENDING COLUMN */}
        <div className="flex-1">
          <h2 className="font-semibold text-gray-700 flex items-center gap-2 mb-4">
            <Clock size={18} className="text-blue-500" /> 
            Action Items ({pendingTasks.length})
          </h2>
          
          <div className="flex flex-col gap-4">
            {pendingTasks.map(task => (
              <div key={task._id} className="task-card">
                <div className="flex justify-between items-start mb-2">
                  <span className={`badge ${task.impact}`}>{task.impact} Priority</span>
                  <span className="text-xs font-semibold text-gray-400 uppercase">{task.type}</span>
                </div>
                <h3 className="font-medium text-lg mb-4">{task.title}</h3>
                
                <div className="flex gap-2">
                  <button 
                    onClick={() => setActiveProofId(task._id)}
                    className="btn-primary flex-1 text-sm py-2"
                  >
                    Mark Complete
                  </button>
                  <button 
                    onClick={() => updateTaskStatus(task._id, 'Blocked')}
                    className="btn-secondary text-sm py-2 px-3 text-red-600 bg-red-50 hover:bg-red-100"
                  >
                    Block
                  </button>
                </div>

                {/* Proof Submission Dropdown */}
                {activeProofId === task._id && (
                  <div className="mt-4 p-3 bg-gray-50 rounded border border-gray-200">
                    <label className="text-xs font-semibold mb-1 block">Proof of Work (Link)</label>
                    <div className="flex gap-2">
                      <input 
                        type="url" 
                        placeholder="https://g.page/review/..." 
                        className="flex-1 p-2 border rounded text-sm"
                        value={proofUrl}
                        onChange={(e) => setProofUrl(e.target.value)}
                      />
                      <button 
                        onClick={() => handleComplete(task._id)}
                        className="bg-green-600 text-white px-3 rounded text-sm font-medium hover:bg-green-700"
                      >
                        Submit
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* COMPLETED COLUMN */}
        <div className="flex-1">
          <h2 className="font-semibold text-gray-700 flex items-center gap-2 mb-4">
            <CheckCircle size={18} className="text-green-500" /> 
            Verified Growth ({completedTasks.length})
          </h2>
          
          <div className="flex flex-col gap-4">
            {completedTasks.map(task => (
              <div key={task._id} className="task-card bg-gray-50 opacity-75">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-semibold text-gray-400 uppercase">{task.type}</span>
                  <span className="text-green-600 text-sm font-medium flex items-center gap-1">
                    <CheckCircle size={14} /> Done
                  </span>
                </div>
                <h3 className="font-medium text-gray-700 mb-3">{task.title}</h3>
                
                {task.proof?.provided && (
                  <a 
                    href={task.proof.url} 
                    target="_blank" 
                    rel="noreferrer"
                    className="flex items-center gap-1 text-sm text-blue-600 hover:underline"
                  >
                    <LinkIcon size={14} /> View Proof
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
        
      </div>
    </div>
  );
}