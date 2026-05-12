// src/pages/Login.jsx
import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import useAuthStore from '../store/useAuthStore';
import './Auth.css'; // Reusing the CSS from the Register step

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  // Pull login logic and state from our Zustand store
  const { login, user, isLoading, error } = useAuthStore();
  const navigate = useNavigate();

  // If the user is already logged in, send them straight to the dashboard
  useEffect(() => {
    if (user) {
      navigate('/');
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await login(email, password);
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Welcome Back to MGE</h2>
        
        {/* Display any login errors (e.g., "Invalid password") */}
        {error && <div className="auth-error">{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input 
              id="email"
              type="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              placeholder="admin@vebnox.com"
              required 
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input 
              id="password"
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              placeholder="••••••••"
              required 
            />
          </div>
          
          <button type="submit" className="btn-primary" disabled={isLoading}>
            {isLoading ? 'Verifying...' : 'Log In'}
          </button>
        </form>
        
        <div className="auth-link">
          Don't have an account yet? <Link to="/register">Create one</Link>
        </div>
      </div>
    </div>
  );
}