import React from 'react';
import { Play, Clock, MonitorPlay } from 'lucide-react';

const LectureCard = ({ lecture }) => {
  const { title, subject, duration, thumbnail, uploadedAt } = lecture;

  const subjectColor = {
    Science: 'text-blue-600 bg-blue-50',
    Math:    'text-purple-600 bg-purple-50',
    English: 'text-green-600 bg-green-50',
  };
  const sc = subjectColor[subject] || 'text-gray-600 bg-gray-100';

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden group flex flex-col">
      {/* Thumbnail */}
      <div className="relative h-32 bg-gradient-to-br from-slate-800 to-slate-600 overflow-hidden flex-shrink-0">
        {thumbnail
          ? <img src={thumbnail} alt={title} className="w-full h-full object-cover opacity-80" />
          : (
            <div className="w-full h-full flex items-center justify-center">
              <MonitorPlay className="w-10 h-10 text-white/30" />
            </div>
          )
        }
        {/* Play button overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-11 h-11 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30 group-hover:scale-110 transition-transform duration-200">
            <Play className="w-5 h-5 text-white fill-white ml-0.5" />
          </div>
        </div>
        {/* Duration badge */}
        <div className="absolute bottom-2 right-2 flex items-center gap-1 bg-black/70 rounded-md px-1.5 py-0.5">
          <Clock className="w-3 h-3 text-white" />
          <span className="text-white text-xs font-medium">{duration}</span>
        </div>
      </div>

      {/* Body */}
      <div className="p-3 flex flex-col gap-2 flex-1">
        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full w-max ${sc}`}>{subject}</span>
        <p className="text-sm font-semibold text-gray-800 leading-snug line-clamp-2">{title}</p>
        <div className="flex items-center justify-between mt-auto pt-1">
          <span className="text-xs text-gray-400">{uploadedAt}</span>
          <button className="text-xs font-bold text-brand-blue hover:text-brand-gold transition-colors flex items-center gap-1">
            <Play className="w-3 h-3 fill-current" /> Watch
          </button>
        </div>
      </div>
    </div>
  );
};

export default LectureCard;
