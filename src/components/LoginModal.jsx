import React, { useState, useEffect, useRef } from 'react';
import { X, ArrowRight, Mail } from 'lucide-react';

// ── SVG icons ──────────────────────────────────────────────
const GoogleIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20">
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
  </svg>
);

const NaukriIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
    <circle cx="12" cy="12" r="12" fill="#0A66C2"/>
    <text x="4" y="16" fontSize="10" fill="white" fontWeight="bold" fontFamily="Arial">N</text>
  </svg>
);

// ── Main Component ─────────────────────────────────────────
const LoginModal = ({ isOpen, onClose }) => {
  const [email, setEmail] = useState('');
  const [step, setStep] = useState('login'); // 'login' | 'otp' | 'register'
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [timer, setTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);
  const otpRefs = useRef([]);
  const backdropRef = useRef(null);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      resetState();
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  // OTP resend countdown
  useEffect(() => {
    if (step !== 'otp') return;
    setTimer(30);
    setCanResend(false);
    const interval = setInterval(() => {
      setTimer(t => {
        if (t <= 1) { clearInterval(interval); setCanResend(true); return 0; }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [step]);

  const resetState = () => {
    setEmail('');
    setStep('login');
    setOtp(['', '', '', '', '', '']);
    setName('');
    setPhone('');
    setIsLoading(false);
  };

  const handleContinue = async () => {
    if (!email.trim()) return;
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 800));
    setIsLoading(false);
    setStep('otp');
  };

  const handleOtpChange = (index, value) => {
    if (!/^\d*$/.test(value)) return;
    const updated = [...otp];
    updated[index] = value.slice(-1);
    setOtp(updated);
    if (value && index < 5) otpRefs.current[index + 1]?.focus();
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handleVerifyOtp = async () => {
    if (otp.join('').length < 6) return;
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 800));
    setIsLoading(false);
    onClose();
  };

  const handleBackdropClick = (e) => {
    if (e.target === backdropRef.current) onClose();
  };

  if (!isOpen) return null;

  return (
    <div
      ref={backdropRef}
      onClick={handleBackdropClick}
      className="fixed inset-0 z-[9999] flex items-center justify-end"
      style={{ background: 'rgba(0,0,0,0.45)', backdropFilter: 'blur(2px)' }}
    >
      {/* Panel slides in from the right */}
      <div
        className="relative h-full w-full max-w-[420px] bg-white shadow-2xl flex flex-col overflow-y-auto"
        style={{ animation: 'slideInRight 0.28s cubic-bezier(0.22,1,0.36,1)' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-gray-100">
          {/* Logo */}
          <a href="/" className="flex items-center gap-[4px]">
            <div className="w-[28px] h-[28px] rounded-full bg-[#3b3b3b] flex items-center justify-center shrink-0">
              <div className="w-[14px] h-[10px] bg-transparent border-l-[3px] border-t-[3px] border-b-[3px] border-[#f87820] rounded-l-[2px] relative flex items-center overflow-visible">
                <div className="flex gap-[2px] ml-1">
                  <div className="w-[3px] h-[2px] bg-white -rotate-12 rounded-sm"></div>
                  <div className="w-[3px] h-[2px] bg-white rotate-12 rounded-sm"></div>
                </div>
              </div>
            </div>
            <span className="text-[20px] font-[700] tracking-tight text-[#222222] leading-none">
              coding<span className="font-[400] text-[#666666]">ninjas</span>
            </span>
          </a>
          <button
            onClick={onClose}
            className="flex items-center gap-1 text-[14px] text-gray-500 hover:text-gray-800 transition-colors font-medium"
          >
            Close <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 px-6 py-8">
          {step === 'login' && (
            <>
              <h2 className="text-[22px] font-[700] text-[#1a1a1a] mb-6">Login with</h2>

              {/* OAuth Buttons */}
              <div className="flex flex-col gap-3 mb-6">
                <button className="w-full flex items-center justify-center gap-3 border border-gray-300 rounded-lg py-[11px] text-[14px] font-[600] text-[#333] hover:bg-gray-50 hover:border-gray-400 transition-all">
                  <GoogleIcon />
                  Google
                </button>
                <button className="w-full flex items-center justify-center gap-3 border border-gray-300 rounded-lg py-[11px] text-[14px] font-[600] text-[#333] hover:bg-gray-50 hover:border-gray-400 transition-all">
                  {/* Naukri globe icon */}
                  <svg viewBox="0 0 24 24" width="20" height="20">
                    <circle cx="12" cy="12" r="11" fill="#005782"/>
                    <ellipse cx="12" cy="12" rx="4.5" ry="11" fill="none" stroke="#fff" strokeWidth="0.8"/>
                    <path d="M1.5 12h21M3.5 7h17M3.5 17h17" stroke="#fff" strokeWidth="0.8"/>
                  </svg>
                  Naukri
                </button>
              </div>

              {/* Divider */}
              <div className="flex items-center gap-3 mb-6">
                <div className="flex-1 h-px bg-gray-200" />
                <span className="text-[13px] text-gray-400 font-medium">OR</span>
                <div className="flex-1 h-px bg-gray-200" />
              </div>

              {/* Email Input */}
              <div className="mb-5">
                <label className="block text-[13px] font-[600] text-[#333] mb-1.5">
                  Enter email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleContinue()}
                  placeholder="Enter email here"
                  className="w-full border border-gray-300 rounded-lg px-4 py-[11px] text-[14px] text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#f66c3b] focus:ring-2 focus:ring-[#f66c3b]/20 transition-all"
                />
              </div>

              {/* Continue Button */}
              <button
                onClick={handleContinue}
                disabled={!email.trim() || isLoading}
                className={`w-full flex items-center justify-center gap-2 rounded-lg py-[12px] text-[14px] font-[700] transition-all
                  ${email.trim()
                    ? 'bg-[#f66c3b] text-white hover:bg-[#eb5b29] shadow-md hover:shadow-lg'
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200'
                  }`}
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>Continue <ArrowRight className="w-4 h-4" /></>
                )}
              </button>

              {/* Terms */}
              <p className="text-[11px] text-gray-400 mt-4 text-center leading-relaxed">
                By continuing, you agree to our{' '}
                <a href="#" className="text-[#f66c3b] hover:underline">Privacy Policy</a>{' '}
                and{' '}
                <a href="#" className="text-[#f66c3b] hover:underline">Terms of use</a>
              </p>
            </>
          )}

          {step === 'otp' && (
            <>
              <button
                onClick={() => setStep('login')}
                className="flex items-center gap-1 text-[13px] text-gray-500 hover:text-gray-800 mb-6 transition-colors"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
                Back
              </button>

              <h2 className="text-[22px] font-[700] text-[#1a1a1a] mb-1">Verify your email</h2>
              <p className="text-[13px] text-gray-500 mb-8">
                We've sent a 6-digit OTP to <span className="font-[600] text-[#333]">{email}</span>
              </p>

              {/* OTP Boxes */}
              <div className="flex gap-2 justify-between mb-6">
                {otp.map((digit, i) => (
                  <input
                    key={i}
                    ref={el => otpRefs.current[i] = el}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={e => handleOtpChange(i, e.target.value)}
                    onKeyDown={e => handleOtpKeyDown(i, e)}
                    className={`w-12 h-12 text-center text-[20px] font-[700] border rounded-lg focus:outline-none transition-all
                      ${digit
                        ? 'border-[#f66c3b] bg-[#fff5f1] text-[#f66c3b]'
                        : 'border-gray-300 focus:border-[#f66c3b] focus:ring-2 focus:ring-[#f66c3b]/20'
                      }`}
                  />
                ))}
              </div>

              {/* Resend */}
              <div className="text-center mb-6">
                {canResend ? (
                  <button
                    onClick={() => { setStep('login'); setTimeout(() => setStep('otp'), 50); }}
                    className="text-[13px] text-[#f66c3b] font-[600] hover:underline"
                  >
                    Resend OTP
                  </button>
                ) : (
                  <span className="text-[13px] text-gray-500">
                    Resend OTP in <span className="font-[600] text-[#333]">0:{String(timer).padStart(2,'0')}</span>
                  </span>
                )}
              </div>

              <button
                onClick={handleVerifyOtp}
                disabled={otp.join('').length < 6 || isLoading}
                className={`w-full flex items-center justify-center gap-2 rounded-lg py-[12px] text-[14px] font-[700] transition-all
                  ${otp.join('').length === 6
                    ? 'bg-[#f66c3b] text-white hover:bg-[#eb5b29] shadow-md hover:shadow-lg'
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200'
                  }`}
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>Verify & Login <ArrowRight className="w-4 h-4" /></>
                )}
              </button>
            </>
          )}
        </div>

        {/* Footer note */}
        <div className="px-6 pb-6 text-center">
          <p className="text-[12px] text-gray-400">
            New to Coding Ninjas?{' '}
            <button className="text-[#f66c3b] font-[600] hover:underline" onClick={() => setStep('login')}>
              Sign Up
            </button>
          </p>
        </div>
      </div>

      <style>{`
        @keyframes slideInRight {
          from { transform: translateX(100%); opacity: 0; }
          to   { transform: translateX(0);    opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default LoginModal;
