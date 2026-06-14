import React from 'react';
import { UserPlus, MonitorPlay, Pencil, Trophy } from 'lucide-react';

const steps = [
  {
    id: '01',
    name: 'Enroll',
    description: 'Sign up for free, choose your course and get instant access to your learning dashboard.',
    icon: UserPlus,
    color: 'bg-[#FEF3E2] text-[#F4A621] border-[#F4A621]/20',
    lineColor: 'bg-[#F4A621]/30',
  },
  {
    id: '02',
    name: 'Learn',
    description: 'Attend live classes or watch recorded lectures from expert faculty at your own pace.',
    icon: MonitorPlay,
    color: 'bg-blue-50 text-blue-600 border-blue-200',
    lineColor: 'bg-blue-300/50',
  },
  {
    id: '03',
    name: 'Practice',
    description: 'Solve chapter-wise tests and assignments to strengthen your understanding.',
    icon: Pencil,
    color: 'bg-green-50 text-green-600 border-green-200',
    lineColor: 'bg-green-300/50',
  },
  {
    id: '04',
    name: 'Succeed',
    description: 'Achieve top ranks, score high in board exams and unlock your academic potential.',
    icon: Trophy,
    color: 'bg-purple-50 text-purple-600 border-purple-200',
    lineColor: 'bg-purple-300/50',
  },
];

const ProcessSection = () => {
  return (
    <section className="py-16 lg:py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block text-xs font-bold tracking-widest uppercase text-[#F4A621] bg-[#FEF3E2] px-3 py-1 rounded-full mb-3">
            How It Works
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0A2A5E] tracking-tight">
            Your Learning Journey
          </h2>
          <p className="mt-3 text-gray-500 max-w-xl mx-auto text-base">
            Four simple steps to transform your academic performance
          </p>
        </div>

        {/* Steps */}
        <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-4">
          {/* Connecting line for desktop */}
          <div className="hidden lg:block absolute top-8 left-0 right-0 h-0.5 bg-gradient-to-r from-[#F4A621] via-blue-300 to-purple-300 z-0 mx-16"></div>

          {steps.map((step, index) => (
            <div key={step.id} className="relative text-center group z-10">

              {/* Step Icon */}
              <div className={`mx-auto w-16 h-16 rounded-2xl border-2 ${step.color} flex items-center justify-center mb-5 bg-white shadow-md group-hover:scale-110 transition-transform duration-300`}>
                <step.icon size={26} />
              </div>

              {/* Step Number */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-3 w-6 h-6 rounded-full bg-[#0A2A5E] flex items-center justify-center">
                <span className="text-white text-xs font-extrabold">{index + 1}</span>
              </div>

              {/* Content */}
              <h3 className="text-lg font-extrabold text-[#0A2A5E] mb-2">{step.name}</h3>
              <p className="text-sm text-gray-500 leading-relaxed px-2">
                {step.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ProcessSection;
