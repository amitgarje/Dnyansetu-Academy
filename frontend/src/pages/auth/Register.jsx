import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Phone, Lock, Book, Building, AlertCircle } from 'lucide-react';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import { authService } from '../../services/authService';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '', mobile: '', email: '', password: '', confirmPassword: '',
    studentClass: '', school: '', terms: false
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { id, value, type, checked } = e.target;
    setFormData(prev => ({ ...prev, [id]: type === 'checkbox' ? checked : value }));
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    setIsLoading(true);
    setError('');
    try {
      await authService.register({
        fullName: formData.name,
        email: formData.email,
        phone: formData.mobile,
        password: formData.password,
      });
      navigate('/success', {
        state: {
          message: 'Account Created Successfully',
          buttonText: 'Go To Login',
          link: '/login'
        }
      });
    } catch (err) {
      setError(err.message || 'Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <div className="mb-8 text-center sm:text-left">
        <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Create Account</h2>
        <p className="mt-2 text-sm text-gray-600">
          Join Dnyansetu Academy and start your journey to academic excellence.
        </p>
      </div>

      {error && (
        <div className="mb-4 flex items-center gap-2 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Personal Info Section */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wide border-b pb-2">Personal Information</h3>
          
          <Input id="name" label="Full Name" placeholder="John Doe" icon={User} value={formData.name} onChange={handleChange} required />
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input id="mobile" label="Mobile Number" type="tel" placeholder="9876543210" icon={Phone} value={formData.mobile} onChange={handleChange} />
            <Input id="email" label="Email Address" type="email" placeholder="john@example.com" icon={Mail} value={formData.email} onChange={handleChange} required />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input id="password" label="Password" type="password" placeholder="Create password" icon={Lock} value={formData.password} onChange={handleChange} required />
            <Input id="confirmPassword" label="Confirm Password" type="password" placeholder="Confirm password" icon={Lock} value={formData.confirmPassword} onChange={handleChange} required />
          </div>
        </div>

        {/* Academic Info Section */}
        <div className="space-y-4 pt-2">
          <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wide border-b pb-2">Academic Information</h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="w-full">
              <label htmlFor="studentClass" className="block text-sm font-medium text-gray-700 mb-1.5">Class / Standard</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Book className="h-5 w-5 text-gray-400" />
                </div>
                <select id="studentClass" className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-brand-blue focus:border-brand-blue sm:text-sm bg-white" value={formData.studentClass} onChange={handleChange}>
                  <option value="">Select Class</option>
                  <option value="10th">10th SSC</option>
                  <option value="9th">9th SSC</option>
                  <option value="8th">8th Foundation</option>
                </select>
              </div>
            </div>
            
            <Input id="school" label="School Name" placeholder="Enter school name" icon={Building} value={formData.school} onChange={handleChange} />
          </div>
        </div>

        {/* Terms */}
        <div className="flex items-start pt-2">
          <div className="flex items-center h-5">
            <input id="terms" type="checkbox" className="h-4 w-4 text-brand-blue focus:ring-brand-blue border-gray-300 rounded" checked={formData.terms} onChange={handleChange} required />
          </div>
          <div className="ml-3 text-sm">
            <label htmlFor="terms" className="font-medium text-gray-700">
              I agree to the <a href="#" className="text-brand-blue hover:underline">Terms & Conditions</a> and <a href="#" className="text-brand-blue hover:underline">Privacy Policy</a>
            </label>
          </div>
        </div>

        <div className="pt-2">
          <Button type="submit" fullWidth isLoading={isLoading}>
            Create Account
          </Button>
        </div>
      </form>

      <div className="mt-8 text-center">
        <p className="text-sm text-gray-600">
          Already have an account?{' '}
          <Link to="/login" className="font-bold text-brand-blue hover:text-brand-gold transition-colors">
            Login Instead
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
