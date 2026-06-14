import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, ArrowLeft, AlertCircle, CheckCircle } from 'lucide-react';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import { authService } from '../../services/authService';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setSuccess('');
    try {
      await authService.forgotPassword(email);
      setSuccess('OTP sent! For this local setup, proceed to reset your password directly.');
      setTimeout(() => {
        navigate('/verify-otp', { state: { identifier: email, next: '/reset-password' } });
      }, 1500);
    } catch (err) {
      setError(err.message || 'No account found with this email address.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <Link to="/login" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-brand-blue mb-6 transition-colors group">
        <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
        Back to Login
      </Link>
      
      <div className="mb-8 text-center sm:text-left">
        <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Forgot Password</h2>
        <p className="mt-2 text-sm text-gray-600">
          Enter your registered email address. We'll verify your account and let you reset your password.
        </p>
      </div>

      {error && (
        <div className="mb-4 flex items-center gap-2 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          {error}
        </div>
      )}

      {success && (
        <div className="mb-4 flex items-center gap-2 rounded-lg bg-green-50 border border-green-200 px-4 py-3 text-sm text-green-700">
          <CheckCircle className="w-4 h-4 flex-shrink-0" />
          {success}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <Input
          id="email"
          label="Email Address"
          type="email"
          placeholder="Enter your registered email"
          icon={Mail}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        
        <Button type="submit" fullWidth isLoading={isLoading}>
          Verify Email
        </Button>
      </form>
    </div>
  );
};

export default ForgotPassword;
