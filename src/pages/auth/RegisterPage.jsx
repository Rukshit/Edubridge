import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  GraduationCap,
  Mail,
  Lock,
  User,
  Building2,
  Globe,
  Phone,
  ShieldAlert,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Sparkles,
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { OtpVerificationDialog } from '../../components/auth/OtpModal';
import { useAuth } from '../../context/AuthContext';
import { SUPPORTED_LANGUAGES } from '../../data/languages';

export function RegisterPage() {
  const navigate = useNavigate();
  const { register, loginWithPassword } = useAuth();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState('student');
  const [department, setDepartment] = useState('Computer Science & Engineering');
  const [studentOrEmpId, setStudentOrEmpId] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredLanguage, setPreferredLanguage] = useState('en');
  const [adminPasscode, setAdminPasscode] = useState('');

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [otpModalOpen, setOtpModalOpen] = useState(false);

  const departmentsList = [
    { value: 'Computer Science & Engineering', label: 'Computer Science & Engineering (CSE)' },
    { value: 'Information & Communication Technology', label: 'Information & Communication Tech (ICT)' },
    { value: 'Electronics & Communication', label: 'Electronics & Communication (ECE)' },
    { value: 'Mathematics & Computing', label: 'Mathematics & Computing' },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !password) {
      setError('Please complete all required fields.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    if (role === 'student' && !studentOrEmpId.trim()) {
      setError('Please provide your University Roll / Enrollment Number.');
      return;
    }

    setError('');
    setLoading(true);

    try {
      await register({
        fullName,
        email,
        password,
        role,
        preferredLanguage,
        department,
        studentOrEmployeeId: studentOrEmpId,
        phone,
        adminPasscode,
      });

      setLoading(false);
      setOtpModalOpen(true); // Open OTP verification dialog
    } catch (err) {
      setLoading(false);
      setError(err.message || 'Registration failed. Please try again.');
    }
  };

  const handleOtpVerified = async () => {
    setOtpModalOpen(false);
    // Log user in automatically
    try {
      const res = await loginWithPassword(email, password, true);
      switch (res.user.role) {
        case 'student':
          navigate('/app/student');
          break;
        case 'teacher':
          navigate('/app/teacher');
          break;
        case 'parent':
          navigate('/app/parent');
          break;
        case 'admin':
          navigate('/app/admin');
          break;
        default:
          navigate('/app/student');
      }
    } catch {
      navigate('/login');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 antialiased">
      <div className="sm:mx-auto sm:w-full sm:max-w-xl text-center">
        <Link to="/" className="inline-flex items-center gap-2.5 group mb-4">
          <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center text-white shadow-md group-hover:bg-blue-600 transition-colors">
            <GraduationCap className="w-6 h-6" />
          </div>
          <span className="text-2xl font-black tracking-tight text-slate-900 font-heading">
            EduBridge
          </span>
        </Link>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 font-heading">
          Create University Account
        </h2>
        <p className="mt-1 text-xs text-slate-500 max-w-md mx-auto">
          Join the multilingual academic communication network. Account permissions are verified according to institutional policy.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-xl">
        <div className="bg-white py-8 px-4 shadow-xl border border-slate-200 sm:rounded-2xl sm:px-10 space-y-6">
          {error && (
            <div className="flex items-center gap-2 text-xs text-rose-600 bg-rose-50 border border-rose-200 p-3 rounded-xl">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Role Selection */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                I am registering as: <span className="text-rose-500">*</span>
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { id: 'student', label: 'Student', desc: 'Enrolled B.Tech' },
                  { id: 'teacher', label: 'Faculty Mentor', desc: 'Teacher / Advisor' },
                  { id: 'parent', label: 'Parent / Family', desc: 'Student Guardian' },
                  { id: 'admin', label: 'Admin / HOD', desc: 'Governance' },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setRole(item.id)}
                    className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                      role === item.id
                        ? 'border-blue-600 bg-blue-50/60 ring-1 ring-blue-600'
                        : 'border-slate-200 hover:border-slate-300 bg-slate-50/50'
                    }`}
                  >
                    <span className="text-xs font-bold text-slate-900 block">
                      {item.label}
                    </span>
                    <span className="text-[10px] text-slate-500 block mt-0.5">
                      {item.desc}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Full Legal Name"
                required
                placeholder="e.g. Alex Chen or Priya Sharma"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                icon={User}
              />

              <Input
                label="Email Address"
                type="email"
                required
                placeholder="e.g. name@university.demo"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                icon={Mail}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Password"
                type="password"
                required
                placeholder="Min 6 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                icon={Lock}
              />

              <Input
                label="Confirm Password"
                type="password"
                required
                placeholder="Re-enter password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                icon={Lock}
              />
            </div>

            {/* Role Conditional Fields */}
            {role === 'student' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <Input
                  label="Student Roll / Enrollment No."
                  required
                  placeholder="e.g. 2023-CS-042"
                  value={studentOrEmpId}
                  onChange={(e) => setStudentOrEmpId(e.target.value)}
                />

                <Select
                  label="Department"
                  options={departmentsList}
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                />
              </div>
            )}

            {role === 'teacher' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <Input
                  label="Faculty Employee ID"
                  required
                  placeholder="e.g. FAC-CSE-018"
                  value={studentOrEmpId}
                  onChange={(e) => setStudentOrEmpId(e.target.value)}
                />

                <Input
                  label="Faculty Verification Code"
                  placeholder="Use FACULTY-2026 or leave blank for review"
                  value={adminPasscode}
                  onChange={(e) => setAdminPasscode(e.target.value)}
                  hint="Pre-approved demo passcode: FACULTY-2026"
                />
              </div>
            )}

            {role === 'parent' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <Input
                  label="Mobile Contact Number"
                  type="tel"
                  required
                  placeholder="e.g. +91 98765 43210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  icon={Phone}
                />

                <Input
                  label="Student's Roll Number to Link"
                  required
                  placeholder="e.g. 2023-CS-042 (Alex Chen)"
                  value={studentOrEmpId}
                  onChange={(e) => setStudentOrEmpId(e.target.value)}
                  hint="Establishes parent-student link request (FR-21)"
                />
              </div>
            )}

            {role === 'admin' && (
              <div className="pt-1">
                <Input
                  label="HOD / Institutional Admin Code"
                  required
                  placeholder="Enter EDU-ADMIN-2026"
                  value={adminPasscode}
                  onChange={(e) => setAdminPasscode(e.target.value)}
                  hint="Demo authorization key: EDU-ADMIN-2026"
                />
              </div>
            )}

            {/* Preferred Language Selection (SRS BCP-47: en, te, gu, hi, etc.) */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5 flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-blue-600" />
                <span>Preferred Communication & UI Language</span>
              </label>
              <select
                value={preferredLanguage}
                onChange={(e) => setPreferredLanguage(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white text-slate-900 text-xs px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 cursor-pointer"
              >
                {SUPPORTED_LANGUAGES.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.flag} {lang.name} ({lang.nativeName})
                  </option>
                ))}
              </select>
              <p className="mt-1 text-[11px] text-slate-500">
                Messages from mentors and official bulletins will be translated into this language.
              </p>
            </div>

            <div className="pt-3">
              <Button
                type="submit"
                variant="accent"
                size="md"
                loading={loading}
                className="w-full justify-center shadow-md font-semibold"
                icon={ArrowRight}
                iconPosition="right"
              >
                Register & Verify Email OTP
              </Button>
            </div>
          </form>

          {/* Sign In Link */}
          <div className="pt-4 border-t border-slate-100 text-center text-xs text-slate-500">
            Already have an account?{' '}
            <Link to="/login" className="font-bold text-blue-600 hover:underline">
              Sign In to EduBridge
            </Link>
          </div>
        </div>
      </div>

      {/* OTP Dialog */}
      <OtpVerificationDialog
        isOpen={otpModalOpen}
        onClose={() => setOtpModalOpen(false)}
        email={email}
        purpose="registration"
        onVerified={handleOtpVerified}
      />
    </div>
  );
}

