import React from 'react';
import { Users, Video, FileText, CheckCircle, BarChart, HeartHandshake } from 'lucide-react';

const features = [
  { name: 'Experienced Teachers', description: 'Our faculty consists of subject matter experts with years of teaching experience.', icon: Users },
  { name: 'Recorded Lectures', description: 'Never miss a class with our comprehensive library of high-quality recorded sessions.', icon: Video },
  { name: 'Study Materials', description: 'Get access to curated notes, formulas, and question banks for quick revision.', icon: FileText },
  { name: 'Regular Tests', description: 'Weekly and monthly mock tests to evaluate your preparation and exam readiness.', icon: CheckCircle },
  { name: 'Performance Tracking', description: 'Detailed analytics and personalized feedback to help you identify and improve weak areas.', icon: BarChart },
  { name: 'Student Support', description: '24/7 dedicated academic support and doubt-clearing sessions for every student.', icon: HeartHandshake },
];

const AboutFeatures = () => {
  return (
    <section className="py-16 lg:py-24 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-base text-brand-gold font-semibold tracking-wide uppercase">Why Choose Us</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            What Sets Us Apart
          </p>
          <p className="mt-4 text-xl text-gray-500">
            We provide a holistic learning environment designed to bring out the best in every student.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div key={feature.name} className="relative p-8 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-lg hover:border-brand-blue/30 transition-all duration-300 group">
              <div className="w-14 h-14 bg-gray-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-brand-blue transition-colors duration-300">
                <feature.icon className="h-7 w-7 text-brand-blue group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.name}</h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutFeatures;
