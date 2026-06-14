import React from 'react';
import { CheckCircle, XCircle, AlertTriangle, Info } from 'lucide-react';

const Alert = ({ type = 'info', message, className = '' }) => {
  const styles = {
    success: {
      bg: 'bg-green-50',
      border: 'border-green-200',
      icon: <CheckCircle className="h-5 w-5 text-green-500" />,
      text: 'text-green-800'
    },
    error: {
      bg: 'bg-red-50',
      border: 'border-red-200',
      icon: <XCircle className="h-5 w-5 text-red-500" />,
      text: 'text-red-800'
    },
    warning: {
      bg: 'bg-yellow-50',
      border: 'border-yellow-200',
      icon: <AlertTriangle className="h-5 w-5 text-yellow-500" />,
      text: 'text-yellow-800'
    },
    info: {
      bg: 'bg-blue-50',
      border: 'border-blue-200',
      icon: <Info className="h-5 w-5 text-blue-500" />,
      text: 'text-blue-800'
    }
  };

  const currentStyle = styles[type] || styles.info;

  if (!message) return null;

  return (
    <div className={`flex items-start p-4 rounded-lg border ${currentStyle.bg} ${currentStyle.border} ${className}`}>
      <div className="flex-shrink-0 mt-0.5">
        {currentStyle.icon}
      </div>
      <div className="ml-3 flex-1">
        <p className={`text-sm font-medium ${currentStyle.text}`}>
          {message}
        </p>
      </div>
    </div>
  );
};

export default Alert;
