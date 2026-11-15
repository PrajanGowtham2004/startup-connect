import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';

import AppLayout from './components/layout/AppLayout';
import ProtectedRoute from './routes/ProtectedRoute';

import Login from './pages/auth/Login';
import Signup from './pages/auth/Signup';
import ForgotPassword from './pages/auth/ForgotPassword';

import EntrepreneurDashboard from './pages/entrepreneur/Dashboard';
import MyStartups from './pages/entrepreneur/MyStartups';
import CreateStartup from './pages/entrepreneur/CreateStartup';
import EditStartup from './pages/entrepreneur/EditStartup';
import EntrepreneurRequests from './pages/entrepreneur/Requests';

import InvestorDashboard from './pages/investor/Dashboard';
import Browse from './pages/investor/Browse';
import Saved from './pages/investor/Saved';
import InvestorRequests from './pages/investor/Requests';

import StartupDetails from './pages/shared/StartupDetails';
import Profile from './pages/shared/Profile';
import Settings from './pages/shared/Settings';
import Notifications from './pages/shared/Notifications';
import Messages from './pages/shared/Messages';

import NotFound from './pages/errors/NotFound';
import AccessDenied from './pages/errors/AccessDenied';

function RootRedirect() {
  const { currentUser, loading } = useAuth();
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[var(--bg)]">
        <div className="h-9 w-9 animate-spin rounded-full border-4 border-primary-500 border-t-transparent" />
      </div>
    );
  }
  if (!currentUser) return <Navigate to="/login" replace />;
  return <Navigate to={currentUser.role === 'entrepreneur' ? '/entrepreneur/dashboard' : '/investor/dashboard'} replace />;
}

export default function App() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      {/* Root */}
      <Route path="/" element={<RootRedirect />} />

      {/* Authenticated shell */}
      <Route element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
        {/* Entrepreneur */}
        <Route path="/entrepreneur/dashboard" element={<ProtectedRoute role="entrepreneur"><EntrepreneurDashboard /></ProtectedRoute>} />
        <Route path="/entrepreneur/startups" element={<ProtectedRoute role="entrepreneur"><MyStartups /></ProtectedRoute>} />
        <Route path="/entrepreneur/startups/new" element={<ProtectedRoute role="entrepreneur"><CreateStartup /></ProtectedRoute>} />
        <Route path="/entrepreneur/startups/:id/edit" element={<ProtectedRoute role="entrepreneur"><EditStartup /></ProtectedRoute>} />
        <Route path="/entrepreneur/requests" element={<ProtectedRoute role="entrepreneur"><EntrepreneurRequests /></ProtectedRoute>} />

        {/* Investor */}
        <Route path="/investor/dashboard" element={<ProtectedRoute role="investor"><InvestorDashboard /></ProtectedRoute>} />
        <Route path="/investor/browse" element={<ProtectedRoute role="investor"><Browse /></ProtectedRoute>} />
        <Route path="/investor/saved" element={<ProtectedRoute role="investor"><Saved /></ProtectedRoute>} />
        <Route path="/investor/requests" element={<ProtectedRoute role="investor"><InvestorRequests /></ProtectedRoute>} />

        {/* Shared */}
        <Route path="/startup/:id" element={<StartupDetails />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/messages" element={<Messages />} />
      </Route>

      {/* Errors */}
      <Route path="/access-denied" element={<AccessDenied />} />
      <Route path="/404" element={<NotFound />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
