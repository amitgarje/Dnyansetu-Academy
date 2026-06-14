import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Button from '../../components/ui/Button';

const VerifyOTP = () => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(60);
  const [isLoading, setIsLoading] = useState(false);
  const inputRefs = useRef([]);
  
  const navigate = useNavigate();
  const location = useLocation();
  const identifier = location.state?.identifier || 'your email/mobile';
  const nextRoute = location.state?.next || '/';

  useEffect(() => {
    let interval = null;
    if (timer > 0) {
      interval = setInterval(() => setTimer(prev => prev - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const handleChange = (index, value) => {
    if (isNaN(Number(value))) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (index, e) => {
    // Backspace auto-focus previous input
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handleResend = () => {
    setTimer(60);
    // Simulate resend API
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const otpValue = otp.join('');
    if (otpValue.length < 6) return;

    setIsLoading(true);
    // Simulate Verification
    setTimeout(() => {
      setIsLoading(false);
      navigate(nextRoute);
    }, 1500);
  };

  return (
    <div>
      <Link to="/login" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-brand-blue mb-6 transition-colors group">
        <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
        Back to Login
      </Link>
      
      <div className="mb-8 text-center sm:text-left">
        <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Verify OTP</h2>
        <p className="mt-2 text-sm text-gray-600">
          We've sent a 6-digit verification code to <span className="font-semibold text-gray-900">{identifier}</span>.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="flex justify-between sm:justify-start gap-2 sm:gap-4">
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={el => inputRefs.current[index] = el}
              type="text"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              className="w-12 h-14 sm:w-14 sm:h-16 text-center text-2xl font-extrabold text-brand-blue border-2 border-gray-300 rounded-xl focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue bg-white transition-all shadow-sm"
              required
            />
          ))}
        </div>
        
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-500">Didn't receive the code?</span>
          <button
            type="button"
            disabled={timer > 0}
            onClick={handleResend}
            className={`font-semibold ${timer > 0 ? 'text-gray-400 cursor-not-allowed' : 'text-brand-blue hover:text-brand-gold transition-colors'}`}
          >
            {timer > 0 ? `Resend in ${timer}s` : 'Resend OTP'}
          </button>
        </div>

        <Button type="submit" fullWidth isLoading={isLoading} disabled={otp.join('').length < 6}>
          Verify OTP
        </Button>
      </form>
    </div>
  );
};

export default VerifyOTP;
