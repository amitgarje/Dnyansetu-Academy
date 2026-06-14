import React from 'react';

const StatCard = ({ icon: Icon, label, value, color = 'blue', trend }) => {
  const colorMap = {
    blue:   { bg: 'bg-blue-50',   icon: 'bg-brand-blue text-white',  text: 'text-brand-blue',  border: 'border-blue-100' },
    gold:   { bg: 'bg-amber-50',  icon: 'bg-brand-gold text-white',  text: 'text-amber-600',   border: 'border-amber-100' },
    green:  { bg: 'bg-emerald-50',icon: 'bg-emerald-500 text-white', text: 'text-emerald-600', border: 'border-emerald-100' },
    purple: { bg: 'bg-violet-50', icon: 'bg-violet-500 text-white',  text: 'text-violet-600',  border: 'border-violet-100' },
  };
  const c = colorMap[color] || colorMap.blue;

  return (
    <div className={`relative overflow-hidden rounded-2xl border ${c.border} ${c.bg} p-5 flex items-start gap-4 shadow-sm hover:shadow-md transition-shadow duration-200 group`}>
      {/* Icon */}
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${c.icon} shadow-md group-hover:scale-110 transition-transform duration-200`}>
        <Icon className="w-6 h-6" />
      </div>
      {/* Content */}
      <div className="min-w-0">
        <p className="text-2xl font-extrabold text-gray-900 leading-none mb-1">{value}</p>
        <p className="text-sm text-gray-500 font-medium truncate">{label}</p>
        {trend && (
          <p className={`text-xs font-semibold mt-1 ${c.text}`}>{trend}</p>
        )}
      </div>
      {/* Decorative circle */}
      <div className={`absolute -right-4 -bottom-4 w-20 h-20 rounded-full opacity-10 ${c.icon}`} />
    </div>
  );
};

export default StatCard;
