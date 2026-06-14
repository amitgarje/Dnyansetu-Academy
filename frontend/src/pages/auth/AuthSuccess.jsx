import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';

const AuthSuccess = () => {
  const location = useLocation();
  const message = location.state?.message || 'Operation Successful';
  const buttonText = location.state?.buttonText || 'Go to Home';
  const link = location.state?.link || '/';

  return (
    <div className="text-center py-8">
      <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce-slow">
        <CheckCircle2 className="w-12 h-12 text-green-500" />
      </div>
      
      <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-4">
        Success!
      </h2>
      <p className="text-lg text-gray-600 mb-10 max-w-sm mx-auto leading-relaxed">
        {message}
      </p>
      
      <Link
        to={link}
        className="inline-flex items-center justify-center px-8 py-3.5 border border-transparent text-base font-bold rounded-lg shadow-md text-white bg-brand-blue hover:bg-blue-900 transition-all duration-300 w-full sm:w-auto hover:shadow-lg transform hover:-translate-y-0.5"
      >
        {buttonText}
      </Link>
    </div>
  );
};

export default AuthSuccess;
