import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children, role }) {
  const { currentUser } = useAuth();
  const location = useLocation();

  if (!currentUser) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  if (role && currentUser.role !== role) {
    return <Navigate to={currentUser.role === 'entrepreneur' ? '/entrepreneur/dashboard' : '/investor/dashboard'} replace />;
  }
  return children;
}
