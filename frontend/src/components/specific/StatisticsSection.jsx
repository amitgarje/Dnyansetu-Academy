import React from 'react';
import { useCountUp, useFadeIn } from '../../hooks/useAnimations';

const StatItem = ({ value, label, delay }) => {
  const { ref: fadeRef, style } = useFadeIn(delay);
  const { ref: countRef, display } = useCountUp(value, 2000);

  return (
    <div
      ref={fadeRef}
      style={style}
      className="relative text-center group py-4 px-2"
    >
      <h3
        ref={countRef}
        className="text-4xl lg:text-6xl font-extrabold text-[#0A2A5E] tracking-tight mb-2 drop-shadow-sm"
      >
        {display}
      </h3>
      <div className="w-10 h-1 bg-[#F4A621] rounded-full mx-auto mb-3 transition-all duration-300 group-hover:w-16" />
      <p className="text-sm font-bold text-gray-500 uppercase tracking-wider">
        {label}
      </p>
    </div>
  );
};

const StatisticsSection = () => {
  const stats = [
    { value: '15000+', label: 'Active Students', delay: 0 },
    { value: '500+', label: 'Video Lectures', delay: 100 },
    { value: '100+', label: 'Mock Tests', delay: 200 },
    { value: '40+', label: 'Expert Teachers', delay: 300 },
  ];

  return (
    <section className="bg-white border-y border-gray-100 py-16 relative overflow-hidden">
      {/* Decorative bg element */}
      <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gray-200 to-transparent -translate-y-1/2" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8 divide-x divide-transparent md:divide-gray-100">
          {stats.map((stat, i) => (
            <StatItem key={i} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatisticsSection;
