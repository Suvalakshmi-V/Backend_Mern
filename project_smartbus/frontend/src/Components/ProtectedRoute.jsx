import { Navigate, useLocation } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
import { useAuth } from '../Hooks/useAuth';

/**
 * Guards role-specific routes (Conductor, Driver, Admin).
 */
const ProtectedRoute = ({ allowedRoles, children }) => {
  const { user, isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return (
      <div className="sb-container py-12">
        <div className="max-w-md mx-auto rounded-2xl border border-red-200 bg-white p-6 text-center space-y-3">
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-red-50 text-red-700">
            <ShieldAlert className="w-6 h-6" aria-hidden="true" />
          </div>
          <h2 className="text-lg font-bold text-slate-900">Access Restricted</h2>
          <p className="text-sm text-slate-600">
            Signed in as <span className="font-semibold capitalize">{user.role}</span>. This portal requires{' '}
            <span className="font-semibold capitalize">{allowedRoles.join(' or ')}</span> permissions.
          </p>
        </div>
      </div>
    );
  }

  return children;
};

export default ProtectedRoute;
