// frontend/src/layouts/DashboardLayout.jsx
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  CheckSquare, 
  Store, 
  Star, 
  TrendingUp, 
  Map, 
  Sparkles, 
  LogOut 
} from 'lucide-react';
import useAuthStore from '../store/useAuthStore';
import NotificationBell from '../components/NotificationBell'; // 🚀 IMPORT THE BELL
import './DashboardLayout.css'; 

export default function DashboardLayout() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Helper to check if a link is the current active page
  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <div className="layout-container">
      {/* SIDEBAR NAVIGATION */}
      <aside className="sidebar">
        <div className="sidebar-header">Vebnox MGE</div>
        
        <nav className="sidebar-nav">
          <Link to="/" className={`nav-link ${isActive('/')}`}>
            <LayoutDashboard size={20} /> Dashboard Overview
          </Link>
          
          <Link to="/tasks" className={`nav-link ${isActive('/tasks')}`}>
            <CheckSquare size={20} /> Action Items
          </Link>
          
          <Link to="/businesses" className={`nav-link ${isActive('/businesses')}`}>
            <Store size={20} /> My Businesses
          </Link>

          <Link to="/reviews" className={`nav-link ${isActive('/reviews')}`}>
            <Star size={20} /> Review Booster
          </Link>

          <Link to="/rank-tracker" className={`nav-link ${isActive('/rank-tracker')}`}>
            <TrendingUp size={20} /> Rank Tracker
          </Link>

          <Link to="/competitors" className={`nav-link ${isActive('/competitors')}`}>
            <Map size={20} /> Competitors
          </Link>

          <Link to="/ai-assistant" className={`nav-link ${isActive('/ai-assistant')}`}>
            <Sparkles size={20} /> AI Assistant
          </Link>
        </nav>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="main-content">
        
        {/* TOP HEADER */}
        <header className="top-header">
          <h2>Growth Dashboard</h2>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
            
            {/* 🚀 NOTIFICATION BELL INJECTED HERE */}
            <NotificationBell />
            
            <span style={{ fontSize: '0.875rem', color: 'var(--clr-text-muted)', fontWeight: '500' }}>
              {user?.email}
            </span>
            
            <button 
              onClick={handleLogout} 
              style={{ 
                color: 'var(--clr-danger-text)', 
                display: 'flex', 
                gap: '6px', 
                alignItems: 'center',
                fontWeight: '500',
                cursor: 'pointer',
                background: 'none',
                border: 'none'
              }}
            >
              <LogOut size={18} /> Logout
            </button>
          </div>
        </header>
        
        {/* DYNAMIC PAGE INJECTION */}
        <div className="page-wrapper">
          <Outlet />
        </div>
        
      </main>
    </div>
  );
}