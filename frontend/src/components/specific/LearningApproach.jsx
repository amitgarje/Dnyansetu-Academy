import React from 'react';
import { BookOpen, Target, PenTool, TrendingUp, Award } from 'lucide-react';

const steps = [
  { id: 1, name: 'Learn', icon: BookOpen, color: 'text-blue-500', bg: 'bg-blue-100', description: 'Grasp core concepts.' },
  { id: 2, name: 'Practice', icon: Target, color: 'text-orange-500', bg: 'bg-orange-100', description: 'Solve problems.' },
  { id: 3, name: 'Test', icon: PenTool, color: 'text-purple-500', bg: 'bg-purple-100', description: 'Evaluate knowledge.' },
  { id: 4, name: 'Improve', icon: TrendingUp, color: 'text-teal-500', bg: 'bg-teal-100', description: 'Analyze and adapt.' },
  { id: 5, name: 'Succeed', icon: Award, color: 'text-brand-gold', bg: 'bg-yellow-100', description: 'Achieve your goals.' },
];

const LearningApproach = () => {
  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-base text-brand-gold font-semibold tracking-wide uppercase">Our Methodology</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            The Learning Approach
          </p>
        </div>

        <div className="relative">
          {/* Desktop Connecting Line */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-blue-200 via-brand-gold to-brand-blue transform -translate-y-1/2 rounded-full opacity-30"></div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 relative z-10">
            {steps.map((step, index) => (
              <div key={step.name} className="relative flex flex-col items-center group">
                {/* Mobile Connecting Line */}
                {index !== steps.length - 1 && (
                  <div className="md:hidden absolute left-1/2 top-24 bottom-[-2rem] w-1 bg-gradient-to-b from-blue-200 to-brand-gold transform -translate-x-1/2 opacity-30 z-0"></div>
                )}
                
                <div className="relative z-10 w-24 h-24 rounded-full bg-white shadow-xl flex items-center justify-center border-4 border-white group-hover:border-brand-blue transition-colors duration-300">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center ${step.bg} group-hover:scale-110 transition-transform duration-300`}>
                    <step.icon className={`w-8 h-8 ${step.color}`} />
                  </div>
                </div>
                
                <div className="mt-6 text-center bg-white p-4 rounded-xl shadow-sm border border-gray-100 w-full relative z-10 hover:shadow-md transition-shadow">
                  <h3 className="text-lg font-bold text-gray-900">{step.name}</h3>
                  <p className="text-sm text-gray-500 mt-1">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LearningApproach;
