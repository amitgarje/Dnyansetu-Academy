import React from 'react';

const stats = [
  { id: 1, name: 'Students Mentored', value: '500+', accent: 'bg-brand-gold' },
  { id: 2, name: 'Success Rate', value: '95%', accent: 'bg-green-400' },
  { id: 3, name: 'Completed Tests', value: '1000+', accent: 'bg-brand-blue' },
];

const StudentSuccessStats = () => {
  return (
    <section className="bg-white py-16 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {stats.map((stat) => (
            <div 
              key={stat.id} 
              className="relative p-8 rounded-2xl bg-gray-50 border border-gray-100 text-center overflow-hidden group hover:shadow-lg transition-all duration-300"
            >
              <div className={`absolute top-0 left-0 w-full h-1 ${stat.accent} opacity-50 group-hover:opacity-100 transition-opacity`}></div>
              
              <h3 className="text-5xl font-extrabold text-brand-blue tracking-tight mb-2">
                {stat.value}
              </h3>
              <p className="text-base font-semibold text-gray-600 uppercase tracking-wide">
                {stat.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StudentSuccessStats;
