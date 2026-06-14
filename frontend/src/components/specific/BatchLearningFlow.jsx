import React from 'react';
import { LogIn, Key, PlaySquare, PenTool, TrendingUp, Award } from 'lucide-react';

const flowSteps = [
  { id: 1, name: 'Enroll', icon: LogIn, desc: 'Register for the batch' },
  { id: 2, name: 'Get Access', icon: Key, desc: 'Login to portal' },
  { id: 3, name: 'Watch Lectures', icon: PlaySquare, desc: 'Live & recorded' },
  { id: 4, name: 'Practice Tests', icon: PenTool, desc: 'Mock exams' },
  { id: 5, name: 'Track Progress', icon: TrendingUp, desc: 'View reports' },
  { id: 6, name: 'Achieve Success', icon: Award, desc: 'Top the boards' },
];

const BatchLearningFlow = () => {
  return (
    <section className="py-16 bg-gray-900 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-base text-brand-gold font-semibold tracking-wide uppercase">The Roadmap</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight sm:text-4xl">
            Batch Learning Flow
          </p>
        </div>

        {/* Desktop View */}
        <div className="hidden lg:flex items-center justify-between relative">
          <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-800 -translate-y-1/2 z-0"></div>
          
          {flowSteps.map((step, index) => (
            <div key={step.id} className="relative z-10 flex flex-col items-center w-40 group">
              <div className="w-16 h-16 rounded-full bg-gray-800 border-2 border-gray-700 flex items-center justify-center mb-4 group-hover:bg-brand-blue group-hover:border-brand-blue transition-all duration-300">
                <step.icon className="w-7 h-7 text-brand-gold group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-bold text-sm text-center mb-1">{step.name}</h3>
              <p className="text-xs text-gray-400 text-center">{step.desc}</p>
            </div>
          ))}
        </div>

        {/* Mobile View */}
        <div className="lg:hidden relative">
          <div className="absolute left-8 top-0 bottom-0 w-1 bg-gray-800 z-0"></div>
          
          <div className="space-y-8">
            {flowSteps.map((step) => (
              <div key={step.id} className="relative z-10 flex items-center">
                <div className="w-16 h-16 rounded-full bg-gray-800 border-2 border-gray-700 flex items-center justify-center flex-shrink-0">
                  <step.icon className="w-7 h-7 text-brand-gold" />
                </div>
                <div className="ml-6">
                  <h3 className="font-bold text-lg">{step.name}</h3>
                  <p className="text-sm text-gray-400">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BatchLearningFlow;
