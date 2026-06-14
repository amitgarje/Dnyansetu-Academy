import React from 'react';
import { PlayCircle, BookOpen } from 'lucide-react';

const ProgressBar = ({ value, max = 100, color = 'blue', size = 'md' }) => {
  const pct = Math.min(100, Math.round((value / max) * 100));
  const colorMap = {
    blue:   'bg-brand-blue',
    gold:   'bg-brand-gold',
    green:  'bg-emerald-500',
    red:    'bg-red-500',
    purple: 'bg-violet-500',
  };
  const sizeMap = { sm: 'h-1.5', md: 'h-2', lg: 'h-3' };

  return (
    <div className="w-full">
      <div className={`w-full bg-gray-200 rounded-full overflow-hidden ${sizeMap[size]}`}>
        <div
          className={`${sizeMap[size]} rounded-full transition-all duration-700 ease-out ${colorMap[color] || colorMap.blue}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
};

const CourseCard = ({ course }) => {
  const { title, subject, thumbnail, totalLectures, completedLectures, badge } = course;
  const pct = Math.round((completedLectures / totalLectures) * 100);

  const badgeColor = {
    Science: 'bg-blue-100 text-blue-700',
    Math:    'bg-purple-100 text-purple-700',
    English: 'bg-green-100 text-green-700',
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden group flex flex-col min-w-[260px] sm:min-w-0">
      {/* Thumbnail */}
      <div className="relative h-36 bg-gradient-to-br from-brand-blue to-blue-700 overflow-hidden flex-shrink-0">
        {thumbnail
          ? <img src={thumbnail} alt={title} className="w-full h-full object-cover" />
          : (
            <div className="w-full h-full flex items-center justify-center">
              <BookOpen className="w-12 h-12 text-white/30" />
            </div>
          )
        }
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        {badge && (
          <span className={`absolute top-3 left-3 text-xs font-bold px-2 py-0.5 rounded-full ${badgeColor[badge] || 'bg-white text-gray-700'}`}>
            {badge}
          </span>
        )}
        <div className="absolute bottom-3 left-3 right-3">
          <p className="text-white font-bold text-sm leading-tight drop-shadow">{title}</p>
        </div>
      </div>

      {/* Body */}
      <div className="p-4 flex flex-col gap-3 flex-1">
        {/* Progress */}
        <div>
          <div className="flex justify-between text-xs text-gray-500 mb-1.5 font-medium">
            <span>{completedLectures}/{totalLectures} Lectures</span>
            <span className="text-brand-blue font-bold">{pct}%</span>
          </div>
          <ProgressBar value={completedLectures} max={totalLectures} color="blue" />
        </div>

        {/* CTA */}
        <button className="w-full mt-auto flex items-center justify-center gap-2 bg-brand-blue hover:bg-blue-900 text-white text-sm font-semibold py-2.5 rounded-xl transition-colors duration-200 group-hover:bg-brand-gold">
          <PlayCircle className="w-4 h-4" />
          Continue Learning
        </button>
      </div>
    </div>
  );
};

export { ProgressBar };
export default CourseCard;
