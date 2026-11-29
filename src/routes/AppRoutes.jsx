/**
 * AppRoutes – centralized route definitions.
 * Public:    /  /candidates  /login  /signup
 * Protected: /dashboard (voter), /results (any auth), /admin (admin only)
 */
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ProtectedRoute from '../components/ProtectedRoute';

import Home          from '../pages/Home';
import Candidates    from '../pages/Candidates';
import Login         from '../pages/Login';
import Signup        from '../pages/Signup';
import Dashboard     from '../pages/Dashboard';
import Results       from '../pages/Results';
import AdminDashboard from '../pages/AdminDashboard';
import NotFound      from '../pages/NotFound';

const AppRoutes = () => {
  const { token, user } = useAuth();

  return (
    <Routes>
      {/* Public */}
      <Route path="/" element={<Home />} />
      <Route path="/candidates" element={<Candidates />} />
      <Route
        path="/login"
        element={
          token
            ? <Navigate to={user?.role === 'admin' ? '/admin' : '/dashboard'} replace />
            : <Login />
        }
      />
      <Route
        path="/signup"
        element={
          token
            ? <Navigate to={user?.role === 'admin' ? '/admin' : '/dashboard'} replace />
            : <Signup />
        }
      />

      {/* Protected – voters */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      {/* Protected – any authenticated user (voters & admins can see results) */}
      <Route
        path="/results"
        element={
          <ProtectedRoute>
            <Results />
          </ProtectedRoute>
        }
      />

      {/* Protected – admin only */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute adminOnly>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      {/* 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
