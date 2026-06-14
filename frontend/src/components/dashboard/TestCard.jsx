import React from 'react';
import { Calendar, Clock, ArrowRight, AlertCircle, CheckCircle2 } from 'lucide-react';

const TestCard = ({ test }) => {
  const { title, subject, date, time, status, marks } = test;

  const subjectColor = {
    Science: 'bg-blue-500',
    Math:    'bg-purple-500',
    English: 'bg-green-500',
  };
  const accent = subjectColor[subject] || 'bg-gray-500';

  const statusConfig = {
    upcoming:  { label: 'Upcoming',  bg: 'bg-amber-50',   text: 'text-amber-700',  border: 'border-amber-200',  icon: AlertCircle, iconColor: 'text-amber-500' },
    completed: { label: 'Completed', bg: 'bg-green-50',   text: 'text-green-700',  border: 'border-green-200',  icon: CheckCircle2, iconColor: 'text-green-500' },
    missed:    { label: 'Missed',    bg: 'bg-red-50',     text: 'text-red-700',    border: 'border-red-200',    icon: AlertCircle, iconColor: 'text-red-500' },
  };
  const sc = statusConfig[status] || statusConfig.upcoming;
  const StatusIcon = sc.icon;

  return (
    <div className={`bg-white rounded-2xl border ${sc.border} shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden`}>
      {/* Accent bar */}
      <div className={`h-1 w-full ${accent}`} />

      <div className="p-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-gray-800 leading-snug line-clamp-2">{title}</p>
            <p className="text-xs text-gray-500 mt-0.5">{subject}</p>
          </div>
          <span className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${sc.bg} ${sc.text} flex-shrink-0`}>
            <StatusIcon className={`w-3 h-3 ${sc.iconColor}`} />
            {sc.label}
          </span>
        </div>

        {/* Date & Time */}
        <div className="flex items-center gap-4 mb-4">
          <div className="flex items-center gap-1.5 text-xs text-gray-500">
            <Calendar className="w-3.5 h-3.5 text-gray-400" />
            <span>{date}</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-gray-500">
            <Clock className="w-3.5 h-3.5 text-gray-400" />
            <span>{time}</span>
          </div>
        </div>

        {/* Action / Score */}
        {status === 'completed' && marks ? (
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-500">Score</span>
            <span className="text-base font-extrabold text-brand-blue">{marks.scored}/{marks.total}</span>
          </div>
        ) : status === 'upcoming' ? (
          <button className="w-full flex items-center justify-center gap-1.5 bg-brand-blue hover:bg-blue-900 text-white text-xs font-bold py-2.5 rounded-xl transition-colors duration-200">
            Attempt Now <ArrowRight className="w-3.5 h-3.5" />
          </button>
        ) : (
          <p className="text-xs text-red-400 font-medium text-center py-1">Test window closed</p>
        )}
      </div>
    </div>
  );
};

export default TestCard;
