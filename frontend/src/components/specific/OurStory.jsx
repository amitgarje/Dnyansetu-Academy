import React from 'react';
import { BookOpen, Target, TrendingUp, Award } from 'lucide-react';

const focusAreas = [
  { name: 'Conceptual Learning', icon: BookOpen, color: 'text-blue-500', bg: 'bg-blue-100' },
  { name: 'Regular Practice', icon: Target, color: 'text-green-500', bg: 'bg-green-100' },
  { name: 'Student Growth', icon: TrendingUp, color: 'text-purple-500', bg: 'bg-purple-100' },
  { name: 'Academic Excellence', icon: Award, color: 'text-brand-gold', bg: 'bg-orange-100' },
];

const OurStory = () => {
  return (
    <section className="py-16 lg:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          
          {/* Text Content */}
          <div>
            <h2 className="text-base text-brand-gold font-semibold tracking-wide uppercase mb-2">Our Story</h2>
            <h3 className="text-3xl font-extrabold text-gray-900 sm:text-4xl mb-6">
              Empowering Minds, Shaping Futures
            </h3>
            
            <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
              <p>
                Dnyansetu Academy is dedicated to providing quality education to students through both offline classroom teaching and online learning resources. We believe that education is the bridge that connects ambition to achievement.
              </p>
              <p>
                Founded with a passion for teaching, our academy has consistently produced top-performing students. We blend traditional teaching methodologies with modern technology to ensure every student understands the core concepts deeply and thoroughly.
              </p>
            </div>
            
            <div className="mt-10 grid grid-cols-2 gap-6">
              {focusAreas.map((area) => (
                <div key={area.name} className="flex items-center gap-4">
                  <div className={`p-3 rounded-xl ${area.bg}`}>
                    <area.icon className={`h-6 w-6 ${area.color}`} />
                  </div>
                  <span className="font-semibold text-gray-900">{area.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Image Content */}
          <div className="mt-12 lg:mt-0 relative">
            <div className="relative rounded-2xl shadow-xl overflow-hidden aspect-w-4 aspect-h-3 sm:aspect-w-16 sm:aspect-h-9 lg:aspect-none lg:h-[500px]">
              <img 
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700" 
                src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80" 
                alt="Students studying together" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent"></div>
            </div>
            
            {/* Decorative box */}
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-brand-blue rounded-2xl -z-10 hidden sm:block"></div>
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-brand-gold rounded-full -z-10 hidden sm:block opacity-50"></div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default OurStory;
