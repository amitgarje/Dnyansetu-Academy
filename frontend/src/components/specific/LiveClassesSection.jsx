import React from 'react';
import { Link } from 'react-router-dom';
import { Radio, Clock, Users, ArrowRight, Calendar } from 'lucide-react';

const liveClasses = [
  {
    id: 1,
    subject: 'Mathematics',
    topic: 'Mastering Algebra & Equations',
    teacher: 'Priya Sharma',
    teacherInitial: 'PS',
    teacherColor: 'bg-purple-500',
    time: '10:30 AM',
    duration: '90 min',
    students: 47,
    isLive: true,
    accentColor: 'border-l-[#F4A621]',
  },
  {
    id: 2,
    subject: 'Science',
    topic: 'Carbon and its Compounds',
    teacher: 'Amit Patil',
    teacherInitial: 'AP',
    teacherColor: 'bg-blue-500',
    time: '12:00 PM',
    duration: '75 min',
    students: 31,
    isLive: false,
    accentColor: 'border-l-[#0A2A5E]',
  },
];

const upcomingClasses = [
  { subject: 'English', topic: 'Comprehension & Essay Writing', time: '2:00 PM', date: 'Today' },
  { subject: 'Social Science', topic: 'History - Nationalism in India', time: '4:00 PM', date: 'Today' },
  { subject: 'Marathi', topic: 'गद्य – कविता विश्लेषण', time: '10:00 AM', date: 'Tomorrow' },
];

const LiveClassesSection = () => {
  return (
    <section className="py-16 lg:py-24 bg-[#0A2A5E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse"></span>
              <span className="text-xs font-bold tracking-widest uppercase text-red-400">Happening Now</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Live Classes
            </h2>
            <p className="mt-2 text-blue-200 text-base max-w-xl">
              Join ongoing live sessions or plan ahead for upcoming classes
            </p>
          </div>
          <Link
            to="/register"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#F4A621] text-white font-bold text-sm rounded-full hover:bg-[#e09610] hover:shadow-lg transition-all duration-300 whitespace-nowrap"
          >
            View Schedule <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Live Class Cards */}
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {liveClasses.map((cls) => (
              <div
                key={cls.id}
                className={`bg-white/10 backdrop-blur-sm rounded-2xl border border-white/10 border-l-4 ${cls.accentColor} p-5 hover:bg-white/15 transition-all duration-300`}
              >
                {/* Live Badge */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold text-[#F4A621] uppercase tracking-wider">{cls.subject}</span>
                  {cls.isLive ? (
                    <div className="flex items-center gap-1.5 bg-red-500/20 px-2.5 py-1 rounded-full">
                      <Radio size={10} className="text-red-400 animate-pulse" />
                      <span className="text-xs font-bold text-red-400">LIVE</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1.5 bg-blue-500/20 px-2.5 py-1 rounded-full">
                      <Clock size={10} className="text-blue-300" />
                      <span className="text-xs font-bold text-blue-300">{cls.time}</span>
                    </div>
                  )}
                </div>

                <h3 className="text-white font-bold text-base leading-snug mb-3">
                  {cls.topic}
                </h3>

                {/* Teacher */}
                <div className="flex items-center gap-2 mb-4">
                  <div className={`w-8 h-8 rounded-full ${cls.teacherColor} flex items-center justify-center text-white text-xs font-bold`}>
                    {cls.teacherInitial}
                  </div>
                  <span className="text-blue-200 text-sm">{cls.teacher}</span>
                </div>

                {/* Meta */}
                <div className="flex items-center justify-between text-xs text-blue-300">
                  <div className="flex items-center gap-1">
                    <Users size={12} />
                    <span>{cls.students} joined</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock size={12} />
                    <span>{cls.duration}</span>
                  </div>
                </div>

                {/* Join Button */}
                <Link
                  to="/register"
                  className={`mt-4 w-full flex items-center justify-center py-2.5 rounded-xl font-bold text-sm transition-all duration-300 ${
                    cls.isLive
                      ? 'bg-red-500 text-white hover:bg-red-400'
                      : 'bg-white/20 text-white hover:bg-white/30'
                  }`}
                >
                  {cls.isLive ? 'Join Now' : 'Set Reminder'}
                </Link>
              </div>
            ))}
          </div>

          {/* Upcoming Schedule */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl border border-white/10 p-5">
            <div className="flex items-center gap-2 mb-5">
              <Calendar size={16} className="text-[#F4A621]" />
              <h3 className="text-white font-bold text-base">Upcoming Classes</h3>
            </div>

            <div className="space-y-4">
              {upcomingClasses.map((cls, i) => (
                <div key={i} className="flex items-start gap-3 pb-4 border-b border-white/10 last:border-0 last:pb-0">
                  <div className="w-10 h-10 rounded-xl bg-[#F4A621]/20 flex-shrink-0 flex items-center justify-center">
                    <span className="text-[#F4A621] font-bold text-xs">{cls.subject.slice(0, 2).toUpperCase()}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-semibold text-sm leading-tight truncate">{cls.topic}</p>
                    <p className="text-[#F4A621] text-xs font-semibold mt-0.5">{cls.subject}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-blue-300 text-xs">{cls.time}</span>
                      <span className="w-1 h-1 rounded-full bg-blue-400"></span>
                      <span className="text-blue-300 text-xs">{cls.date}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <Link
              to="/register"
              className="mt-5 w-full flex items-center justify-center py-2.5 rounded-xl bg-[#F4A621] text-white font-bold text-sm hover:bg-[#e09610] transition-colors"
            >
              View Full Schedule
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
};

export default LiveClassesSection;
