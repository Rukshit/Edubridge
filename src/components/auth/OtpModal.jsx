import React, { useState, useEffect, useRef } from 'react';
import { Mail, Clock, RefreshCw, CheckCircle2, AlertCircle, Settings, Send } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { otpService, getEmailJsConfig, saveEmailJsConfig } from '../../lib/supabaseClient';

export function OtpVerificationDialog({
  isOpen,
  onClose,
  email,
  onVerified,
  purpose = 'verification', // 'verification' | 'login' | 'reset'
}) {
  const [digits, setDigits] = useState(['', '', '', '', '', '']);
  const [timeLeft, setTimeLeft] = useState(30);
  const [canResend, setCanResend] = useState(false);
  const [error, setError] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [emailStatus, setEmailStatus] = useState('');
  const [sentViaEmailJs, setSentViaEmailJs] = useState(false);

  // EmailJS Settings Drawer state
  const [showEmailJsConfig, setShowEmailJsConfig] = useState(false);
  const [emailJsServiceId, setEmailJsServiceId] = useState('');
  const [emailJsTemplateId, setEmailJsTemplateId] = useState('');
  const [emailJsPublicKey, setEmailJsPublicKey] = useState('');
  const [emailJsSavedNotice, setEmailJsSavedNotice] = useState(false);

  const inputRefs = useRef([]);

  useEffect(() => {
    const cfg = getEmailJsConfig();
    setEmailJsServiceId(cfg.serviceId);
    setEmailJsTemplateId(cfg.templateId);
    setEmailJsPublicKey(cfg.publicKey);
  }, [isOpen]);

  // Listen for OTP dispatch event
  useEffect(() => {
    const handleOtpSent = (e) => {
      if (e.detail?.email?.toLowerCase() === email?.toLowerCase()) {
        setSentViaEmailJs(Boolean(e.detail.sentViaEmailJs));
        setEmailStatus(e.detail.statusMessage || '');
      }
    };

    window.addEventListener('edubridge_otp_sent', handleOtpSent);

    return () => {
      window.removeEventListener('edubridge_otp_sent', handleOtpSent);
    };
  }, [email]);

  // Countdown timer
  useEffect(() => {
    if (!isOpen) {
      setDigits(['', '', '', '', '', '']);
      setError('');
      setTimeLeft(30);
      setCanResend(false);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setCanResend(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isOpen]);

  const handleDigitChange = (index, value) => {
    // Handle paste of 6-digit code
    if (value.length > 1) {
      const pasteDigits = value.replace(/\D/g, '').slice(0, 6).split('');
      if (pasteDigits.length > 0) {
        const newDigits = [...digits];
        pasteDigits.forEach((d, i) => {
          if (index + i < 6) newDigits[index + i] = d;
        });
        setDigits(newDigits);
        const nextIndex = Math.min(index + pasteDigits.length, 5);
        inputRefs.current[nextIndex]?.focus();
        if (newDigits.every((d) => d !== '')) {
          handleVerify(newDigits.join(''));
        }
      }
      return;
    }

    const cleanChar = value.replace(/\D/g, '');
    const newDigits = [...digits];
    newDigits[index] = cleanChar;
    setDigits(newDigits);
    setError('');

    if (cleanChar && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    if (cleanChar && index === 5 && newDigits.every((d) => d !== '')) {
      handleVerify(newDigits.join(''));
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = async (codeToVerify) => {
    const code = codeToVerify || digits.join('');
    if (code.length < 6) {
      setError('Please enter all 6 digits of the OTP.');
      return;
    }

    setIsVerifying(true);
    setError('');

    try {
      const res = otpService.verifyOtp(email, code);
      if (!res.success) {
        setError(res.error || 'Invalid OTP code.');
        setIsVerifying(false);
        return;
      }

      setIsVerifying(false);
      onVerified(code);
    } catch (err) {
      setError(err.message || 'Verification failed.');
      setIsVerifying(false);
    }
  };

  const handleResend = async () => {
    if (!canResend) return;
    await otpService.generateOtp(email, 'User', purpose);
    setTimeLeft(30);
    setCanResend(false);
    setDigits(['', '', '', '', '', '']);
    setError('');
    inputRefs.current[0]?.focus();
  };

  const handleSaveEmailJs = (e) => {
    e.preventDefault();
    saveEmailJsConfig({
      serviceId: emailJsServiceId.trim(),
      templateId: emailJsTemplateId.trim(),
      publicKey: emailJsPublicKey.trim(),
    });
    setEmailJsSavedNotice(true);
    setTimeout(() => {
      setEmailJsSavedNotice(false);
      setShowEmailJsConfig(false);
      handleResend(); // Resend using newly saved EmailJS credentials
    }, 1200);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Verify Email OTP"
      description={`Enter the 6-digit verification code sent to ${email}`}
      maxWidth="max-w-md"
    >
      <div className="space-y-4">
        {/* Real Email Notification Banner */}
        <div className="p-3.5 bg-blue-50/80 border border-blue-200 rounded-xl text-xs text-slate-800 flex items-start gap-2.5">
          <Mail className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <span className="font-semibold block text-blue-950">
              6-Digit Code Dispatched via Email
            </span>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              We sent a verification code to <strong>{email}</strong>. Please check your inbox (and spam/promotions folder) and enter the 6 digits below.
            </p>
          </div>
        </div>

        {/* EmailJS Live Keys Configuration & Troubleshooting Drawer */}
        {showEmailJsConfig && (
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-3 text-xs">
            <form onSubmit={handleSaveEmailJs} className="space-y-2">
              <div className="flex items-center justify-between pb-1 border-b border-slate-200">
                <span className="font-bold text-slate-800">EmailJS Service Keys</span>
                <span className="text-[10px] text-slate-400 font-mono">dashboard.emailjs.com</span>
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-0.5">Service ID</label>
                <input
                  type="text"
                  placeholder="e.g. service_juebdro"
                  value={emailJsServiceId}
                  onChange={(e) => setEmailJsServiceId(e.target.value)}
                  className="w-full p-1.5 rounded border border-slate-300 text-xs bg-white font-mono"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-0.5">Template ID</label>
                <input
                  type="text"
                  placeholder="e.g. template_7dwfmvn"
                  value={emailJsTemplateId}
                  onChange={(e) => setEmailJsTemplateId(e.target.value)}
                  className="w-full p-1.5 rounded border border-slate-300 text-xs bg-white font-mono"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-0.5">Public Key (User ID)</label>
                <input
                  type="text"
                  placeholder="e.g. bByYr9mGF4yxJKqGB"
                  value={emailJsPublicKey}
                  onChange={(e) => setEmailJsPublicKey(e.target.value)}
                  className="w-full p-1.5 rounded border border-slate-300 text-xs bg-white font-mono"
                />
              </div>
              <div className="pt-1 flex items-center justify-between">
                <span className="text-[10px] text-slate-500">
                  {emailJsSavedNotice ? 'Saved! Resending email...' : 'Saves keys and triggers fresh OTP.'}
                </span>
                <Button type="submit" variant="accent" size="sm" icon={Send}>
                  Save & Resend
                </Button>
              </div>
            </form>

            <div className="pt-2 border-t border-slate-200 text-[11px] text-slate-600 space-y-1">
              <span className="font-bold block text-slate-700">Why was email not delivered?</span>
              <ul className="list-disc list-inside space-y-0.5 text-[10px] text-slate-500">
                <li>Check delivery log: <a href="https://dashboard.emailjs.com/admin/history" target="_blank" rel="noreferrer" className="text-blue-600 underline">dashboard.emailjs.com/admin/history</a></li>
                <li>In your template settings, ensure <strong>To Email</strong> is set to <code className="bg-slate-200 px-1 rounded">&#123;&#123;to_email&#125;&#125;</code></li>
                <li>Marwadi University (<code className="bg-slate-200 px-1 rounded">@marwadiuniversity.ac.in</code>) Google Workspace inbound filter may hold external emails.</li>
              </ul>
            </div>
          </div>
        )}

        {/* 6 Digit Input Boxes */}
        <div className="flex items-center justify-between gap-2 pt-1">
          {digits.map((digit, idx) => (
            <input
              key={idx}
              ref={(el) => (inputRefs.current[idx] = el)}
              type="text"
              inputMode="numeric"
              maxLength={6}
              value={digit}
              onChange={(e) => handleDigitChange(idx, e.target.value)}
              onKeyDown={(e) => handleKeyDown(idx, e)}
              className="w-11 h-13 text-center text-xl font-bold font-mono rounded-xl border border-slate-300 bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-100 focus:outline-none transition-all text-slate-900 shadow-2xs"
            />
          ))}
        </div>

        {error && (
          <div className="flex items-center gap-2 text-xs text-rose-600 bg-rose-50 border border-rose-200 p-2.5 rounded-lg">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Resend and Countdown */}
        <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
          <div className="flex items-center gap-1.5 font-mono">
            <Clock className="w-3.5 h-3.5 text-slate-400" />
            {canResend ? (
              <span className="text-slate-600">Code expired</span>
            ) : (
              <span>Resend in {timeLeft}s</span>
            )}
          </div>

          <button
            type="button"
            disabled={!canResend}
            onClick={handleResend}
            className={`font-semibold flex items-center gap-1 transition-colors cursor-pointer ${
              canResend ? 'text-blue-600 hover:text-blue-800' : 'text-slate-300 cursor-not-allowed'
            }`}
          >
            <RefreshCw className="w-3.5 h-3.5" /> Resend OTP
          </button>
        </div>

        {/* Modal actions */}
        <div className="pt-2 flex justify-end gap-2 border-t border-slate-100">
          <Button variant="outline" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="accent"
            size="sm"
            onClick={() => handleVerify()}
            loading={isVerifying}
            disabled={digits.some((d) => d === '')}
          >
            Verify OTP & Complete
          </Button>
        </div>
      </div>
    </Modal>
  );
}
