import React from 'react';
import { Video, FileText, ClipboardList, TrendingUp } from 'lucide-react';
import { useFadeIn } from '../../hooks/useAnimations';

const FeatureCard = ({ icon: Icon, title, description, delay }) => {
  const { ref, style } = useFadeIn(delay);

  return (
    <div
      ref={ref}
      style={style}
      className="bg-white rounded-[2rem] p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 group"
    >
      <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center mb-6 group-hover:bg-[#0A2A5E] group-hover:-translate-y-2 transition-all duration-300">
        <Icon className="w-8 h-8 text-[#0A2A5E] group-hover:text-white transition-colors" />
      </div>
      <h3 className="text-xl font-extrabold text-gray-900 mb-3 group-hover:text-[#0A2A5E] transition-colors">
        {title}
      </h3>
      <p className="text-gray-500 leading-relaxed text-sm font-medium">
        {description}
      </p>
    </div>
  );
};

const FeatureSection = () => {
  const features = [
    {
      icon: Video,
      title: 'Interactive Live Classes',
      description: 'Engage with expert teachers in real-time. Ask questions, participate in discussions, and understand concepts deeply.',
    },
    {
      icon: FileText,
      title: 'Comprehensive Study Notes',
      description: 'Get access to well-structured, easy-to-understand notes prepared by top educators to aid your revision.',
    },
    {
      icon: ClipboardList,
      title: 'Extensive Mock Tests',
      description: 'Practice with chapter-wise and full-length mock tests designed exactly on the latest board exam patterns.',
    },
    {
      icon: TrendingUp,
      title: 'Performance Tracking',
      description: 'Monitor your progress with detailed analytics and personalized feedback to identify and improve weak areas.',
    },
  ];

  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-xs font-bold tracking-widest uppercase text-[#F4A621] bg-[#FEF3E2] px-4 py-1.5 rounded-full mb-4">
            Why Choose Us
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0A2A5E] tracking-tight mb-6">
            Everything You Need To Excel
          </h2>
          <p className="text-lg text-gray-500 leading-relaxed">
            Dnyansetu Academy provides a complete ecosystem for student success. We combine great teaching with powerful technology.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} delay={index * 150} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;
