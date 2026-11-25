import React from 'react';
import { Navigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ShieldAlert, Clock, LogOut, ArrowRight, RefreshCw } from 'lucide-react';
import { Button } from '../ui/Button';

export function ProtectedRoute({ children, allowedRoles }) {
  const { user, isAuthenticated, isLoading, logout, refreshUser } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
        <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-xs font-semibold text-slate-600 font-mono">
          Verifying EduBridge Session & Credentials...
        </p>
      </div>
    );
  }

  // Not authenticated -> redirect to login
  if (!isAuthenticated || !user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Account Status: Pending Approval (e.g. newly registered Teacher/Admin without pre-passcode)
  if (user.account_status === 'pending') {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-2xl border border-amber-200 shadow-xl p-6 sm:p-8 text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center mx-auto">
            <Clock className="w-6 h-6" />
          </div>
          <h2 className="text-lg font-bold text-slate-900 font-heading">
            Account Pending University Approval
          </h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            Welcome, <strong>{user.profile?.full_name || user.email}</strong>. Your{' '}
            <span className="font-semibold uppercase tracking-wider text-amber-700">
              {user.role}
            </span>{' '}
            account registration has been submitted and is currently pending verification by the University Administrator / Head of Department (SRS FR-16).
          </p>
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-[11px] text-slate-500 text-left">
            <span><strong>Campus Ref:</strong> {user.id}</span>
            <br />
            <span><strong>Registered Email:</strong> {user.email}</span>
          </div>
          <div className="pt-2 flex flex-col sm:flex-row gap-2 justify-center">
            <Button
              variant="outline"
              size="sm"
              onClick={refreshUser}
              icon={RefreshCw}
            >
              Refresh Status
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={logout}
              icon={LogOut}
            >
              Sign Out
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Account Status: Suspended
  if (user.account_status === 'suspended') {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-2xl border border-rose-200 shadow-xl p-8 text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <h2 className="text-lg font-bold text-slate-900 font-heading">
            Account Suspended
          </h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            This account has been temporarily restricted by the university administration. Please reach out to the Department Exam Cell or Academic Affairs desk.
          </p>
          <Button variant="primary" size="sm" onClick={logout} icon={LogOut}>
            Sign Out
          </Button>
        </div>
      </div>
    );
  }

  // Role verification (FR-18, NFR-06)
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    const rolePath = `/app/${user.role}`;

    return (
      <div className="min-h-[70vh] flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-2xl border border-rose-200 shadow-xl p-6 sm:p-8 text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center mx-auto border border-rose-100">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <h2 className="text-lg font-bold text-slate-900 font-heading">
            Access Restricted: Role Boundary
          </h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            You are signed in as a{' '}
            <strong className="text-slate-900 uppercase font-mono">{user.role}</strong>.
            This area requires{' '}
            <strong className="text-blue-700 font-mono">
              {allowedRoles.join(' or ')}
            </strong>{' '}
            credentials.
          </p>
          <div className="pt-2 flex justify-center gap-3">
            <Link to={rolePath}>
              <Button variant="accent" size="sm" icon={ArrowRight} iconPosition="right">
                Go to My {user.role.toUpperCase()} Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return children;
}

