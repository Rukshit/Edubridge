import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  GraduationCap,
  Mail,
  Lock,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Key,
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { OtpVerificationDialog } from '../../components/auth/OtpModal';
import { authService } from '../../lib/supabaseClient';

export function ForgotPasswordPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [step, setStep] = useState('request'); // 'request' | 'reset'
  const [verifiedOtp, setVerifiedOtp] = useState('');

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [otpModalOpen, setOtpModalOpen] = useState(false);
  const [successNotice, setSuccessNotice] = useState(false);

  const handleRequestOtp = async (e) => {
    e.preventDefault();
    if (!email.trim()) {
      setError('Please provide your registered university email.');
      return;
    }

    setError('');
    setLoading(true);

    try {
      await authService.requestPasswordReset(email);
      setLoading(false);
      setOtpModalOpen(true);
    } catch (err) {
      setLoading(false);
      setError(err.message || 'Failed to initiate password reset.');
    }
  };

  const handleOtpVerified = (otpCode) => {
    setVerifiedOtp(otpCode);
    setOtpModalOpen(false);
    setStep('reset');
  };

  const handleCompleteReset = async (e) => {
    e.preventDefault();
    if (newPassword.length < 6) {
      setError('New password must be at least 6 characters long.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setError('');
    setLoading(true);

    try {
      await authService.completePasswordReset(email, verifiedOtp, newPassword);
      setLoading(false);
      setSuccessNotice(true);
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } catch (err) {
      setLoading(false);
      setError(err.message || 'Failed to update password.');
    }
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
          Account Password Recovery
        </h2>
        <p className="mt-1 text-xs text-slate-500 max-w-sm mx-auto">
          Verify your identity via 6-digit email OTP to set a new password.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow-xl border border-slate-200 sm:rounded-2xl sm:px-10 space-y-6">
          {successNotice ? (
            <div className="text-center py-6 space-y-3">
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900">
                Password Successfully Updated
              </h3>
              <p className="text-xs text-slate-500">
                Redirecting you to the sign-in page...
              </p>
            </div>
          ) : (
            <>
              {error && (
                <div className="flex items-center gap-2 text-xs text-rose-600 bg-rose-50 border border-rose-200 p-3 rounded-xl">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {step === 'request' ? (
                <form onSubmit={handleRequestOtp} className="space-y-4">
                  <Input
                    label="Registered University Email"
                    type="email"
                    required
                    placeholder="e.g. name@university.demo"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    icon={Mail}
                    hint="We will dispatch a secure 6-digit verification code to this address."
                  />

                  <div className="pt-2">
                    <Button
                      type="submit"
                      variant="accent"
                      size="md"
                      loading={loading}
                      className="w-full justify-center shadow-md font-semibold"
                      icon={Key}
                    >
                      Send Password Reset OTP
                    </Button>
                  </div>
                </form>
              ) : (
                <form onSubmit={handleCompleteReset} className="space-y-4">
                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl text-xs text-blue-900">
                    OTP Verified for <strong>{email}</strong>. Enter your new password below.
                  </div>

                  <Input
                    label="New Password"
                    type="password"
                    required
                    placeholder="Min 6 characters"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    icon={Lock}
                  />

                  <Input
                    label="Confirm New Password"
                    type="password"
                    required
                    placeholder="Re-enter new password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    icon={Lock}
                  />

                  <div className="pt-2">
                    <Button
                      type="submit"
                      variant="primary"
                      size="md"
                      loading={loading}
                      className="w-full justify-center shadow-md font-semibold"
                      icon={ArrowRight}
                      iconPosition="right"
                    >
                      Update Password & Sign In
                    </Button>
                  </div>
                </form>
              )}

              <div className="pt-4 border-t border-slate-100 text-center text-xs text-slate-500">
                Remembered your password?{' '}
                <Link to="/login" className="font-bold text-blue-600 hover:underline">
                  Return to Sign In
                </Link>
              </div>
            </>
          )}
        </div>
      </div>

      <OtpVerificationDialog
        isOpen={otpModalOpen}
        onClose={() => setOtpModalOpen(false)}
        email={email}
        purpose="password_reset"
        onVerified={handleOtpVerified}
      />
    </div>
  );
}

