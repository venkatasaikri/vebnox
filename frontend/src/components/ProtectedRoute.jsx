// src/components/ProtectedRoute.jsx
import { Navigate, Outlet } from 'react-router-dom';
import useAuthStore from '../store/useAuthStore';

export default function ProtectedRoute() {
  const { user, token } = useAuthStore();

  // If there is no token or user data, redirect them to the login page immediately
  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  // If they are logged in, allow them to pass through to the child routes (the Dashboard)
  return <Outlet />;
}