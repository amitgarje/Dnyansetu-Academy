import React from 'react';
import { Lightbulb, Video, FolderOpen, Target, LineChart, MessageCircle } from 'lucide-react';

const benefits = [
  { name: 'Expert Guidance', icon: Lightbulb, description: 'Learn directly from educators who have a track record of producing toppers.' },
  { name: 'Recorded Lectures', icon: Video, description: 'Missed a class? No problem. Access full HD recordings of all your sessions.' },
  { name: 'Notes Access', icon: FolderOpen, description: 'Downloadable PDF notes, mind maps, and formula sheets for every chapter.' },
  { name: 'Practice Tests', icon: Target, description: 'Weekly chapter-wise tests and full syllabus mock exams to build confidence.' },
  { name: 'Progress Tracking', icon: LineChart, description: 'Detailed performance reports shared with students and parents regularly.' },
  { name: 'Student Support', icon: MessageCircle, description: 'Dedicated doubt-solving groups and one-on-one mentoring sessions.' },
];

const BatchBenefits = () => {
  return (
    <section className="py-16 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-base text-brand-gold font-semibold tracking-wide uppercase">Why Us</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Why Join Our Batches?
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit) => (
            <div key={benefit.name} className="flex gap-4 p-6 rounded-2xl bg-gray-50 border border-gray-100 hover:bg-blue-50 transition-colors group">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center group-hover:bg-brand-blue transition-colors">
                  <benefit.icon className="w-6 h-6 text-brand-blue group-hover:text-white transition-colors" />
                </div>
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{benefit.name}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BatchBenefits;
