// frontend/src/App.jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Layouts & Security
import DashboardLayout from './layouts/DashboardLayout';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import DashboardHome from './pages/DashboardHome';
import TaskBoard from './pages/TaskBoard';
import BusinessProfile from './pages/BusinessProfile';
import ReviewBooster from './pages/ReviewBooster';
import RankTracker from './pages/RankTracker';
import Competitors from './pages/Competitors';
import AiAssistant from './pages/AiAssistant'; // 🚀 NEW: AI Assistant Page
import Login from './pages/Login';
import Register from './pages/Register';

function App() {
  return (
    <Router>
      <Routes>
        {/* PUBLIC ROUTES: Anyone can access these */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* PROTECTED ROUTES: Only logged-in users can access these */}
        <Route element={<ProtectedRoute />}>
          
          {/* Everything inside DashboardLayout gets the Sidebar & Header */}
          <Route path="/" element={<DashboardLayout />}>
            
            {/* The Command Center is the default page ("/") */}
            <Route index element={<DashboardHome />} />
            
            {/* The Action Items / Task Engine page */}
            <Route path="tasks" element={<TaskBoard />} />
            
            {/* The Business Management page */}
            <Route path="businesses" element={<BusinessProfile />} />

            {/* The Review Booster page */}
            <Route path="reviews" element={<ReviewBooster />} />

            {/* The Local SEO Rank Tracker page */}
            <Route path="rank-tracker" element={<RankTracker />} />

            {/* The Competitor Tracking Leaderboard */}
            <Route path="competitors" element={<Competitors />} />

            {/* The AI Content Generation Assistant */}
            <Route path="ai-assistant" element={<AiAssistant />} />
            
          </Route>
          
        </Route>
      </Routes>
    </Router>
  );
}

export default App;