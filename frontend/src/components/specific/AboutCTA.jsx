import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';

const AboutCTA = () => {
  return (
    <section className="bg-white py-16 lg:py-24 border-t border-gray-100">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-brand-blue rounded-3xl p-8 md:p-16 text-center relative overflow-hidden shadow-2xl">
          {/* Decorative Background */}
          <div className="absolute inset-0 z-0 opacity-20">
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-gold rounded-full filter blur-3xl transform translate-x-1/3 -translate-y-1/3"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-400 rounded-full filter blur-3xl transform -translate-x-1/3 translate-y-1/3"></div>
          </div>

          <div className="relative z-10 flex flex-col items-center">
            <span className="inline-flex items-center justify-center p-3 bg-white/10 rounded-full mb-6 text-brand-gold backdrop-blur-md border border-white/20">
              <Sparkles className="w-8 h-8" />
            </span>
            
            <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6 tracking-tight">
              Start Your Learning Journey Today
            </h2>
            <p className="text-lg md:text-xl text-blue-100 mb-10 max-w-2xl mx-auto leading-relaxed">
              Join thousands of successful students who have transformed their academic careers with Dnyansetu Academy's proven methodology.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center w-full sm:w-auto">
              <Link
                to="/register"
                className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-lg font-bold rounded-full shadow-lg text-brand-blue bg-white hover:bg-gray-50 hover:scale-105 transition-all duration-300 w-full sm:w-auto"
              >
                Register Now
                <ArrowRight className="ml-2 -mr-1 h-5 w-5" />
              </Link>
              <Link
                to="/courses"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-brand-gold text-lg font-bold rounded-full text-white bg-transparent hover:bg-brand-gold/10 transition-all duration-300 w-full sm:w-auto"
              >
                Explore Courses
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutCTA;
