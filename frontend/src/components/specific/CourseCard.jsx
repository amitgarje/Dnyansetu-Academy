import React from 'react';
import { Clock, Users, BookOpen, FileText, CheckSquare, IndianRupee } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../../services/authService';

const CourseCard = ({ course, onViewDetails }) => {
  const navigate = useNavigate();

  const handleEnrollClick = () => {
    const user = authService.getCurrentUser();
    if (user) {
      if (user.role === 'admin') {
        navigate('/admin/dashboard');
      } else {
        navigate('/student/payments');
      }
    } else {
      navigate('/register');
    }
  };

  return (
    <div className="flex flex-col bg-white rounded-2xl shadow-md overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 group hover:-translate-y-1">
      {/* Thumbnail */}
      <div className="relative h-48 sm:h-56 overflow-hidden">
        <img 
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" 
          src={course.image} 
          alt={course.title} 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex gap-2">
          <span className={`px-2.5 py-1 rounded text-xs font-bold text-white shadow-sm ${course.mode === 'Offline' ? 'bg-brand-blue' : course.mode === 'Online' ? 'bg-green-500' : 'bg-brand-gold'}`}>
            {course.mode}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-6 flex flex-col justify-between">
        <div className="flex-1">
          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-brand-blue transition-colors">
            {course.title}
          </h3>
          <p className="text-sm text-gray-500 line-clamp-2 mb-4">
            {course.description}
          </p>
          
          {/* Key Stats Grid */}
          <div className="grid grid-cols-2 gap-y-3 gap-x-2 text-sm text-gray-600 mb-6 bg-gray-50 p-3 rounded-lg border border-gray-100">
            <div className="flex items-center gap-1.5">
              <Users className="h-4 w-4 text-brand-gold" />
              <span className="truncate">{course.teacher}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-brand-gold" />
              <span>{course.duration}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <BookOpen className="h-4 w-4 text-brand-gold" />
              <span>{course.lectures} Lectures</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckSquare className="h-4 w-4 text-brand-gold" />
              <span>{course.tests} Tests</span>
            </div>
          </div>
        </div>
        
        {/* Footer actions */}
        <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
          <div className="flex items-center text-lg font-bold text-gray-900">
            <IndianRupee className="h-5 w-5" />
            <span>{course.fee}</span>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={() => onViewDetails(course)}
              className="px-4 py-2 border border-brand-blue text-brand-blue rounded-md text-sm font-semibold hover:bg-blue-50 transition-colors"
            >
              Details
            </button>
            <button 
              onClick={handleEnrollClick}
              className="px-4 py-2 bg-brand-blue text-white rounded-md text-sm font-semibold hover:bg-blue-800 shadow-sm transition-colors"
            >
              Enroll
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
