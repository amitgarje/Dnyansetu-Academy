import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Star, Clock, Video, ArrowRight, Loader2 } from 'lucide-react';
import { api } from '../../services/api';
import { useFadeIn } from '../../hooks/useAnimations';

const CourseCard = ({ course, delay }) => {
  const { ref, style } = useFadeIn(delay);

  return (
    <div
      ref={ref}
      style={style}
      className="group bg-white rounded-3xl border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 flex flex-col"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
        <img
          src={course.thumbnail ? `http://localhost:8080${course.thumbnail}` : '/Dnyansetu_logo.jpeg'}
          alt={course.courseName}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent to-transparent opacity-80" />
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex gap-2">
          <span className="bg-white/90 backdrop-blur-sm text-[#0A2A5E] text-xs font-extrabold px-3 py-1.5 rounded-full shadow-sm">
            {course.status === 'ACTIVE' ? 'Active' : 'Closed'}
          </span>
          <span className="bg-[#F4A621] text-white text-xs font-extrabold px-3 py-1.5 rounded-full shadow-sm flex items-center gap-1">
            <Star size={12} className="fill-current" /> 4.9
          </span>
        </div>
      </div>

      <div className="p-6 sm:p-8 flex flex-col flex-1 relative">
        {/* Floating icon */}
        <div className="absolute -top-6 right-6 w-12 h-12 bg-white rounded-2xl shadow-lg border border-gray-100 flex items-center justify-center text-[#0A2A5E] group-hover:scale-110 transition-transform">
          <BookOpen className="w-5 h-5" />
        </div>

        <h3 className="text-xl font-extrabold text-[#0A2A5E] mb-3 group-hover:text-blue-600 transition-colors line-clamp-2">
          {course.courseName}
        </h3>
        
        <p className="text-sm text-gray-500 mb-6 line-clamp-2 leading-relaxed flex-1">
          {course.description || 'Comprehensive learning module with live classes, notes, and tests.'}
        </p>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="flex flex-col gap-1">
            <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">Duration</span>
            <span className="flex items-center gap-1.5 text-sm font-bold text-gray-700">
              <Clock className="w-4 h-4 text-[#F4A621]" /> {course.duration || '6 Months'}
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">Format</span>
            <span className="flex items-center gap-1.5 text-sm font-bold text-gray-700">
              <Video className="w-4 h-4 text-[#F4A621]" /> Online Live
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-5 border-t border-gray-100">
          <div className="flex flex-col">
            <span className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-0.5">Fees</span>
            <span className="text-xl font-extrabold text-[#0A2A5E]">₹{course.fees || 'Free'}</span>
          </div>
          <Link
            to="/register"
            className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-[#0A2A5E] group-hover:text-white transition-colors"
          >
            <ArrowRight className="w-5 h-5 -rotate-45 group-hover:rotate-0 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  );
};

const PopularCoursesSection = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/public/courses')
      .then(data => setCourses(data.slice(0, 3)))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="py-24 bg-gray-50 relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-100/40 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-bold tracking-widest uppercase text-blue-600 bg-blue-50 border border-blue-100 px-4 py-1.5 rounded-full mb-4">
              Premium Learning
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0A2A5E] tracking-tight">
              Our Popular Courses
            </h2>
            <p className="mt-4 text-gray-500 text-lg leading-relaxed">
              Master your subjects with our expertly crafted courses designed for board exam success.
            </p>
          </div>
          <Link
            to="/courses"
            className="inline-flex items-center gap-2 text-[#0A2A5E] font-bold hover:text-blue-600 transition-colors group"
          >
            View All Courses 
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-12 h-12 animate-spin text-[#0A2A5E]" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course, i) => (
              <CourseCard key={course.courseId} course={course} delay={i * 150} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default PopularCoursesSection;
