import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Lock, AlertCircle } from 'lucide-react';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import { authService } from '../../services/authService';

const ResetPassword = () => {
  const [formData, setFormData] = useState({ password: '', confirmPassword: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  // Email passed via state from ForgotPassword -> VerifyOTP -> ResetPassword
  const email = location.state?.email || location.state?.identifier || '';

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
    if (error) setError('');
  };

  const getStrength = (pass) => {
    let score = 0;
    if (!pass) return 0;
    if (pass.length > 8) score += 1;
    if (pass.match(/[A-Z]/)) score += 1;
    if (pass.match(/[0-9]/)) score += 1;
    if (pass.match(/[^A-Za-z0-9]/)) score += 1;
    return score;
  };

  const strengthScore = getStrength(formData.password);
  
  const strengthData = {
    0: { color: 'bg-gray-200', text: 'Too short', textColor: 'text-gray-500' },
    1: { color: 'bg-red-500', text: 'Weak', textColor: 'text-red-500' },
    2: { color: 'bg-yellow-500', text: 'Fair', textColor: 'text-yellow-600' },
    3: { color: 'bg-blue-500', text: 'Good', textColor: 'text-blue-500' },
    4: { color: 'bg-green-500', text: 'Strong', textColor: 'text-green-500' },
  };

  const currentStrength = strengthData[strengthScore];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    setIsLoading(true);
    setError('');
    try {
      await authService.resetPassword(email, formData.password);
      navigate('/success', {
        state: {
          message: 'Password Reset Successfully',
          buttonText: 'Login Now',
          link: '/login'
        }
      });
    } catch (err) {
      setError(err.message || 'Failed to reset password. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <div className="mb-8 text-center sm:text-left">
        <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Create New Password</h2>
        <p className="mt-2 text-sm text-gray-600">
          Your new password must be different from previously used passwords.
        </p>
      </div>

      {error && (
        <div className="mb-4 flex items-center gap-2 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <Input
            id="password"
            label="New Password"
            type="password"
            placeholder="Enter new password"
            icon={Lock}
            value={formData.password}
            onChange={handleChange}
            required
          />
          
          {/* Password Strength Indicator */}
          {formData.password.length > 0 && (
            <div className="pt-1">
              <div className="flex gap-1 h-1.5 mb-1.5">
                {[1, 2, 3, 4].map((level) => (
                  <div 
                    key={level} 
                    className={`flex-1 rounded-full transition-colors duration-300 ${strengthScore >= level ? currentStrength.color : 'bg-gray-200'}`}
                  ></div>
                ))}
              </div>
              <p className={`text-xs font-semibold ${currentStrength.textColor}`}>
                Password strength: {currentStrength.text}
              </p>
            </div>
          )}
        </div>
        
        <Input
          id="confirmPassword"
          label="Confirm New Password"
          type="password"
          placeholder="Confirm new password"
          icon={Lock}
          value={formData.confirmPassword}
          onChange={handleChange}
          error={formData.confirmPassword && formData.password !== formData.confirmPassword ? "Passwords do not match" : null}
          required
        />

        <Button type="submit" fullWidth isLoading={isLoading} disabled={strengthScore < 2 || formData.password !== formData.confirmPassword}>
          Update Password
        </Button>
      </form>
    </div>
  );
};

export default ResetPassword;
