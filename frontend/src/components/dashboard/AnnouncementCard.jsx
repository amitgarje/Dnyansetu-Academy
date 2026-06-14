import React from 'react';
import { Megaphone, Video, ClipboardList, AlertTriangle, Calendar } from 'lucide-react';

const typeConfig = {
  lecture:      { icon: Video,          bg: 'bg-blue-50',   border: 'border-blue-100',   iconBg: 'bg-blue-500',   dot: 'bg-blue-500' },
  test:         { icon: ClipboardList,  bg: 'bg-purple-50', border: 'border-purple-100', iconBg: 'bg-purple-500', dot: 'bg-purple-500' },
  announcement: { icon: Megaphone,      bg: 'bg-amber-50',  border: 'border-amber-100',  iconBg: 'bg-brand-gold', dot: 'bg-brand-gold' },
  notice:       { icon: AlertTriangle,  bg: 'bg-red-50',    border: 'border-red-100',    iconBg: 'bg-red-500',    dot: 'bg-red-500' },
};

const AnnouncementCard = ({ announcement }) => {
  const { title, body, date, type = 'announcement', isNew } = announcement;
  const c = typeConfig[type] || typeConfig.announcement;
  const Icon = c.icon;

  return (
    <div className={`flex gap-3 p-3.5 rounded-xl border ${c.border} ${c.bg} transition-all duration-200 hover:shadow-sm group`}>
      {/* Icon */}
      <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${c.iconBg} shadow-sm group-hover:scale-105 transition-transform duration-200`}>
        <Icon className="w-4.5 h-4.5 text-white" />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <p className="text-sm font-bold text-gray-800 leading-snug">{title}</p>
          {isNew && (
            <span className="flex-shrink-0 text-xs font-bold text-white bg-red-500 px-1.5 py-0.5 rounded-full">New</span>
          )}
        </div>
        {body && <p className="text-xs text-gray-500 mt-0.5 line-clamp-2 leading-relaxed">{body}</p>}
        <div className="flex items-center gap-1 mt-1.5">
          <Calendar className="w-3 h-3 text-gray-400" />
          <span className="text-xs text-gray-400">{date}</span>
        </div>
      </div>
    </div>
  );
};

export default AnnouncementCard;
