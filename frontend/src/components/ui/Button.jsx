import React from 'react';
import Spinner from './Spinner';

const Button = ({ 
  children, 
  variant = 'primary', 
  isLoading = false, 
  className = '', 
  disabled,
  fullWidth = false,
  ...props 
}) => {
  const baseClasses = 'inline-flex items-center justify-center font-bold rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed';
  
  const variants = {
    primary: 'bg-brand-blue text-white hover:bg-blue-900 focus:ring-brand-blue shadow-md hover:shadow-lg',
    secondary: 'bg-brand-gold text-white hover:bg-yellow-600 focus:ring-brand-gold shadow-md hover:shadow-lg',
    outline: 'border-2 border-brand-blue text-brand-blue bg-transparent hover:bg-blue-50 focus:ring-brand-blue',
    ghost: 'bg-transparent text-gray-600 hover:text-brand-blue hover:bg-blue-50',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-8 py-3.5 text-base',
  };

  return (
    <button
      className={`
        ${baseClasses} 
        ${variants[variant]} 
        ${sizes.md} 
        ${fullWidth ? 'w-full' : ''} 
        ${className}
      `}
      disabled={isLoading || disabled}
      {...props}
    >
      {isLoading ? (
        <>
          <Spinner className="mr-2 h-4 w-4" />
          Processing...
        </>
      ) : (
        children
      )}
    </button>
  );
};

export default Button;
