import React, { useEffect } from 'react';
import { X, Clock, Users, BookOpen, FileText, CheckSquare, IndianRupee, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../../services/authService';

const CourseDetailModal = ({ course, onClose }) => {
  const navigate = useNavigate();

  // Prevent scrolling on body when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  const handleEnrollClick = () => {
    onClose();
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto flex flex-col transform transition-all">
        
        {/* Header Image & Close Button */}
        <div className="relative h-48 sm:h-64 flex-shrink-0">
          <img src={course.image} alt={course.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 bg-white/20 hover:bg-white/40 text-white rounded-full p-2 backdrop-blur-md transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
          
          <div className="absolute bottom-6 left-6 right-6">
            <span className="px-3 py-1 bg-brand-gold text-white text-xs font-bold rounded shadow-sm uppercase tracking-wide">
              {course.mode} Batch
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-2 leading-tight">
              {course.title}
            </h2>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 flex-1">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Left Column (Main details) */}
            <div className="lg:col-span-2 space-y-8">
              <section>
                <h3 className="text-xl font-bold text-gray-900 mb-3 border-b pb-2">Course Overview</h3>
                <p className="text-gray-600 leading-relaxed">
                  {course.description}
                </p>
              </section>

              <section>
                <h3 className="text-xl font-bold text-gray-900 mb-3 border-b pb-2">Syllabus Covered</h3>
                <ul className="space-y-2">
                  {course.syllabus.map((item, index) => (
                    <li key={index} className="flex items-start">
                      <div className="flex-shrink-0 h-5 w-5 rounded-full bg-blue-100 flex items-center justify-center mt-0.5 mr-3">
                        <div className="h-2 w-2 rounded-full bg-brand-blue"></div>
                      </div>
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h3 className="text-xl font-bold text-gray-900 mb-3 border-b pb-2">Key Benefits</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                    <p className="font-semibold text-gray-900 text-sm">Interactive Sessions</p>
                    <p className="text-gray-500 text-xs mt-1">Live doubt solving & discussions.</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                    <p className="font-semibold text-gray-900 text-sm">Exam Strategy</p>
                    <p className="text-gray-500 text-xs mt-1">Focus on previous year board papers.</p>
                  </div>
                </div>
              </section>
            </div>

            {/* Right Column (Stats & Actions) */}
            <div className="bg-blue-50/50 rounded-2xl p-6 border border-blue-100 h-fit space-y-6">
              <div>
                <p className="text-sm text-gray-500 font-medium uppercase tracking-wide">Course Fee</p>
                <p className="text-3xl font-extrabold text-brand-blue flex items-center mt-1">
                  <IndianRupee className="h-6 w-6 mr-1" />
                  {course.fee}
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-blue-100">
                <div className="flex items-center text-gray-700">
                  <Users className="h-5 w-5 mr-3 text-brand-gold" />
                  <div>
                    <p className="font-semibold text-sm">Instructor</p>
                    <p className="text-xs text-gray-500">{course.teacher}</p>
                  </div>
                </div>
                <div className="flex items-center text-gray-700">
                  <Clock className="h-5 w-5 mr-3 text-brand-gold" />
                  <div>
                    <p className="font-semibold text-sm">Duration</p>
                    <p className="text-xs text-gray-500">{course.duration}</p>
                  </div>
                </div>
                <div className="flex items-center text-gray-700">
                  <BookOpen className="h-5 w-5 mr-3 text-brand-gold" />
                  <div>
                    <p className="font-semibold text-sm">Lectures</p>
                    <p className="text-xs text-gray-500">{course.lectures} Total Sessions</p>
                  </div>
                </div>
                <div className="flex items-center text-gray-700">
                  <FileText className="h-5 w-5 mr-3 text-brand-gold" />
                  <div>
                    <p className="font-semibold text-sm">Study Material</p>
                    <p className="text-xs text-gray-500">{course.notes}</p>
                  </div>
                </div>
                <div className="flex items-center text-gray-700">
                  <CheckSquare className="h-5 w-5 mr-3 text-brand-gold" />
                  <div>
                    <p className="font-semibold text-sm">Assessments</p>
                    <p className="text-xs text-gray-500">{course.tests} Mock Tests</p>
                  </div>
                </div>
              </div>

              <button 
                onClick={handleEnrollClick}
                className="w-full py-3 px-4 bg-gradient-to-r from-brand-blue to-blue-800 text-white rounded-xl font-bold shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all text-lg mt-6"
              >
                Enroll Now
              </button>
            </div>
            
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetailModal;
