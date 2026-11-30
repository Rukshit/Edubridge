import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  GraduationCap,
  Mail,
  Lock,
  ArrowRight,
  ShieldCheck,
  Smartphone,
  Key,
  AlertCircle,
  Sparkles,
  UserCheck,
  CheckCircle2,
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Modal } from '../../components/ui/Modal';
import { OtpVerificationDialog } from '../../components/auth/OtpModal';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { authService, otpService } from '../../lib/supabaseClient';

export function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { loginWithPassword, loginWithOtp, sessionConflictNotice, clearConflictNotice } = useAuth();
  const { t } = useLanguage();

  const [authMode, setAuthMode] = useState('password'); // 'password' | 'otp'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Single active device conflict modal
  const [conflictModalOpen, setConflictModalOpen] = useState(false);
  const [conflictingSessionData, setConflictingSessionData] = useState(null);

  // OTP login dialog
  const [otpModalOpen, setOtpModalOpen] = useState(false);

  const from = location.state?.from?.pathname || null;

  const redirectAfterLogin = (role) => {
    if (from) {
      navigate(from, { replace: true });
      return;
    }
    switch (role) {
      case 'student':
        navigate('/app/student', { replace: true });
        break;
      case 'teacher':
        navigate('/app/teacher', { replace: true });
        break;
      case 'parent':
        navigate('/app/parent', { replace: true });
        break;
      case 'admin':
        navigate('/app/admin', { replace: true });
        break;
      default:
        navigate('/app/student', { replace: true });
    }
  };

  const handlePasswordSubmit = async (e, forceTakeover = false) => {
    if (e) e.preventDefault();
    if (!email.trim() || (!password.trim() && !forceTakeover)) {
      setError('Please provide your email address and password.');
      return;
    }

    setError('');
    setLoading(true);

    try {
      const res = await loginWithPassword(email, password, forceTakeover);
      setLoading(false);

      if (res.sessionConflict) {
        setConflictingSessionData(res.existingSession);
        setConflictModalOpen(true);
        return;
      }

      setConflictModalOpen(false);
      redirectAfterLogin(res.user.role);
    } catch (err) {
      setLoading(false);
      setError(err.message || 'Login failed. Please verify your credentials.');
    }
  };

  const handleRequestOtp = async (e) => {
    e.preventDefault();
    if (!email.trim()) {
      setError('Please enter your email address to receive a login OTP.');
      return;
    }

    setError('');
    setLoading(true);

    try {
      await authService.requestLoginOtp(email);
      setLoading(false);
      setOtpModalOpen(true);
    } catch (err) {
      setLoading(false);
      setError(err.message || 'Failed to request OTP.');
    }
  };

  const handleOtpVerified = async (otpCode, forceTakeover = false) => {
    setLoading(true);
    try {
      const res = await loginWithOtp(email, otpCode, forceTakeover);
      setLoading(false);

      if (res.sessionConflict) {
        setConflictingSessionData(res.existingSession);
        setConflictModalOpen(true);
        return;
      }

      setOtpModalOpen(false);
      redirectAfterLogin(res.user.role);
    } catch (err) {
      setLoading(false);
      setError(err.message || 'Failed to log in with OTP.');
    }
  };

  const fillQuickCredential = (quickEmail, quickPass) => {
    setEmail(quickEmail);
    setPassword(quickPass);
    setError('');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 antialiased">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <Link to="/" className="inline-flex items-center gap-2.5 group mb-4">
          <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center text-white shadow-md group-hover:bg-blue-600 transition-colors">
            <GraduationCap className="w-6 h-6" />
          </div>
          <span className="text-2xl font-black tracking-tight text-slate-900 font-heading">
            EduBridge
          </span>
        </Link>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 font-heading">
          Sign In to Your Campus Portal
        </h2>
        <p className="mt-1 text-xs text-slate-500 max-w-sm mx-auto">
          Secure, role-based access for university students, faculty mentors, parents, and administrators.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow-xl border border-slate-200 sm:rounded-2xl sm:px-10 space-y-6">
          {/* Conflict notice if revoked from another device */}
          {sessionConflictNotice && (
            <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900 flex items-start gap-2.5">
              <Smartphone className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div className="flex-1">
                <span className="font-bold block">Session Terminated</span>
                <span>{sessionConflictNotice}</span>
              </div>
              <button
                type="button"
                onClick={clearConflictNotice}
                className="text-amber-500 hover:text-amber-800 font-bold"
              >
                &times;
              </button>
            </div>
          )}

          {/* Quick Pre-Seeded University Accounts for immediate testing */}
          <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-2 text-xs">
            <div className="flex items-center justify-between text-[11px] font-mono text-slate-500">
              <span className="flex items-center gap-1 font-semibold text-slate-700">
                <Sparkles className="w-3.5 h-3.5 text-blue-600" /> 1-Click Role Accounts
              </span>
              <span>SRS Verified</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5 pt-1">
              <button
                type="button"
                onClick={() => fillQuickCredential('alex.chen@university.demo', 'password123')}
                className="p-1.5 text-left rounded-lg bg-white border border-slate-200 hover:border-blue-500 hover:bg-blue-50/40 text-[11px] transition-colors cursor-pointer"
              >
                <span className="font-bold block text-slate-800">Student</span>
                <span className="text-[10px] text-slate-500 truncate block">B Rukshith Naidu (ICT)</span>
              </button>
              <button
                type="button"
                onClick={() => fillQuickCredential('sarah.jenkins@university.demo', 'password123')}
                className="p-1.5 text-left rounded-lg bg-white border border-slate-200 hover:border-emerald-500 hover:bg-emerald-50/40 text-[11px] transition-colors cursor-pointer"
              >
                <span className="font-bold block text-emerald-800">Teacher</span>
                <span className="text-[10px] text-slate-500 truncate block">Dr. Sarah Jenkins</span>
              </button>
              <button
                type="button"
                onClick={() => fillQuickCredential('david.chen@parent.demo', 'password123')}
                className="p-1.5 text-left rounded-lg bg-white border border-slate-200 hover:border-purple-500 hover:bg-purple-50/40 text-[11px] transition-colors cursor-pointer"
              >
                <span className="font-bold block text-purple-800">Parent</span>
                <span className="text-[10px] text-slate-500 truncate block">David Chen</span>
              </button>
              <button
                type="button"
                onClick={() => fillQuickCredential('robert.vance@university.demo', 'admin123')}
                className="p-1.5 text-left rounded-lg bg-white border border-slate-200 hover:border-amber-500 hover:bg-amber-50/40 text-[11px] transition-colors cursor-pointer"
              >
                <span className="font-bold block text-amber-800">Admin / HOD</span>
                <span className="text-[10px] text-slate-500 truncate block">Prof. Robert Vance</span>
              </button>
            </div>
          </div>

          {/* Tab Selector: Password vs OTP */}
          <div className="flex rounded-xl bg-slate-100 p-1 text-xs font-semibold">
            <button
              type="button"
              onClick={() => {
                setAuthMode('password');
                setError('');
              }}
              className={`flex-1 py-1.5 rounded-lg transition-all cursor-pointer ${
                authMode === 'password'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Password Login
            </button>
            <button
              type="button"
              onClick={() => {
                setAuthMode('otp');
                setError('');
              }}
              className={`flex-1 py-1.5 rounded-lg transition-all cursor-pointer ${
                authMode === 'otp'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Email OTP Login
            </button>
          </div>

          {error && (
            <div className="flex items-center gap-2 text-xs text-rose-600 bg-rose-50 border border-rose-200 p-3 rounded-xl">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Form */}
          {authMode === 'password' ? (
            <form onSubmit={handlePasswordSubmit} className="space-y-4">
              <Input
                label="University or Parent Email"
                type="email"
                required
                placeholder="e.g. name@university.demo"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                icon={Mail}
              />

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-semibold text-slate-700">
                    Account Password
                  </label>
                  <Link
                    to="/forgot-password"
                    className="text-[11px] font-semibold text-blue-600 hover:underline"
                  >
                    Forgot password?
                  </Link>
                </div>
                <Input
                  type="password"
                  required
                  placeholder="â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  icon={Lock}
                />
              </div>

              <div className="pt-2">
                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  loading={loading}
                  className="w-full justify-center shadow-md"
                  icon={ArrowRight}
                  iconPosition="right"
                >
                  Sign In with Password
                </Button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleRequestOtp} className="space-y-4">
              <Input
                label="Registered Account Email"
                type="email"
                required
                placeholder="e.g. name@university.demo"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                icon={Mail}
                hint="We will dispatch a secure 6-digit one-time password to this email."
              />

              <div className="pt-2">
                <Button
                  type="submit"
                  variant="accent"
                  size="md"
                  loading={loading}
                  className="w-full justify-center shadow-md"
                  icon={Key}
                >
                  Send Login OTP
                </Button>
              </div>
            </form>
          )}

          {/* Registration link */}
          <div className="pt-4 border-t border-slate-100 text-center text-xs text-slate-500">
            {t('login_no_account')}{' '}
            <Link to="/register" className="font-bold text-blue-600 hover:underline">
              Create University Account
            </Link>
          </div>
        </div>
      </div>

      {/* Single Active Device Conflict Warning Modal (FR-10, FR-11, FR-12, FR-13) */}
      <Modal
        isOpen={conflictModalOpen}
        onClose={() => setConflictModalOpen(false)}
        title="Active Session Detected on Another Device"
        description="EduBridge single-active-device security policy (FR-10)."
        maxWidth="max-w-md"
      >
        <div className="space-y-4 text-xs">
          <div className="p-3.5 bg-amber-50 border border-amber-200 rounded-xl text-amber-900 space-y-1.5">
            <div className="flex items-center gap-2 font-bold text-sm">
              <Smartphone className="w-4 h-4 text-amber-700" />
              Existing Session Found
            </div>
            <p className="text-[11px] leading-relaxed">
              This account already has an active session on:{' '}
              <strong className="text-amber-950">
                {conflictingSessionData?.device_label || 'Another browser / device'}
              </strong>
              .
            </p>
            <p className="text-[10px] text-amber-700 font-mono">
              Started: {new Date(conflictingSessionData?.created_at || Date.now()).toLocaleTimeString()}
            </p>
          </div>

          <p className="text-slate-600 leading-relaxed text-xs">
            To prevent concurrent tampering with academic records and maintain audit integrity, only one active device session is permitted per account.
          </p>

          <div className="pt-2 flex flex-col gap-2">
            <Button
              variant="accent"
              size="md"
              onClick={() => handlePasswordSubmit(null, true)}
              className="w-full justify-center"
            >
              Revoke Previous Session & Sign In Here
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setConflictModalOpen(false)}
              className="w-full justify-center"
            >
              Cancel Login
            </Button>
          </div>
        </div>
      </Modal>

      {/* OTP Dialog for passwordless login */}
      <OtpVerificationDialog
        isOpen={otpModalOpen}
        onClose={() => setOtpModalOpen(false)}
        email={email}
        purpose="login"
        onVerified={(code) => handleOtpVerified(code, false)}
      />
    </div>
  );
}




