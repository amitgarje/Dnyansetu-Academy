import React from 'react';
import { FileText, Download, Calendar } from 'lucide-react';

const NoteCard = ({ note }) => {
  const { title, subject, uploadedAt, fileType = 'PDF', pages } = note;

  const subjectColor = {
    Science: 'from-blue-500 to-blue-600',
    Math:    'from-purple-500 to-purple-600',
    English: 'from-green-500 to-green-600',
  };
  const gradient = subjectColor[subject] || 'from-gray-500 to-gray-600';

  const fileTypeColor = {
    PDF:  'bg-red-100 text-red-700',
    DOC:  'bg-blue-100 text-blue-700',
    PPT:  'bg-orange-100 text-orange-700',
  };
  const ftc = fileTypeColor[fileType] || 'bg-gray-100 text-gray-700';

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden group flex flex-col">
      {/* Icon area */}
      <div className={`h-20 bg-gradient-to-br ${gradient} flex items-center justify-center relative overflow-hidden`}>
        <FileText className="w-10 h-10 text-white/50" />
        <div className="absolute top-2 right-2">
          <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${ftc}`}>{fileType}</span>
        </div>
        {pages && (
          <div className="absolute bottom-2 right-2">
            <span className="text-white/70 text-xs">{pages} pages</span>
          </div>
        )}
      </div>

      {/* Body */}
      <div className="p-3 flex flex-col gap-2 flex-1">
        <p className="text-sm font-semibold text-gray-800 leading-snug line-clamp-2">{title}</p>
        <span className="text-xs font-medium text-gray-500">{subject}</span>

        <div className="flex items-center justify-between mt-auto pt-2 border-t border-gray-50">
          <div className="flex items-center gap-1 text-xs text-gray-400">
            <Calendar className="w-3 h-3" />
            <span>{uploadedAt}</span>
          </div>
          <button className="flex items-center gap-1 text-xs font-bold text-brand-blue hover:text-brand-gold transition-colors">
            <Download className="w-3.5 h-3.5" /> View
          </button>
        </div>
      </div>
    </div>
  );
};

export default NoteCard;
