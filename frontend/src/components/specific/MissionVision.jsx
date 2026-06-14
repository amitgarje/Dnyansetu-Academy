import React from 'react';
import { Eye, Flag } from 'lucide-react';

const MissionVision = () => {
  return (
    <section className="bg-gray-50 py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          
          {/* Mission Card */}
          <div className="bg-white p-8 md:p-12 rounded-3xl shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300 group transform hover:-translate-y-1">
            <div className="w-16 h-16 bg-brand-blue/10 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-brand-blue transition-colors duration-300">
              <Flag className="h-8 w-8 text-brand-blue group-hover:text-white transition-colors duration-300" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
            <p className="text-gray-600 text-lg leading-relaxed">
              To inspire and empower every student by delivering exceptional educational experiences, fostering critical thinking, and building a strong foundation for lifelong success in their academic and professional journeys.
            </p>
          </div>

          {/* Vision Card */}
          <div className="bg-brand-blue p-8 md:p-12 rounded-3xl shadow-lg border border-blue-800 hover:shadow-2xl transition-all duration-300 group transform hover:-translate-y-1">
            <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-brand-gold transition-colors duration-300">
              <Eye className="h-8 w-8 text-brand-gold group-hover:text-white transition-colors duration-300" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Our Vision</h3>
            <p className="text-blue-100 text-lg leading-relaxed">
              To be the leading educational institution recognized globally for academic excellence, innovative teaching methodologies, and shaping the brightest minds of tomorrow who will lead and innovate.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default MissionVision;
