import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const CoursesCTA = () => {
  return (
    <section className="bg-brand-gold py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6">
          Ready To Begin Your Learning Journey?
        </h2>
        <p className="text-lg text-gray-900/80 mb-10 max-w-2xl mx-auto">
          Enroll in our specialized batches today and get access to the best faculty, premium study materials, and a proven success methodology.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/register"
            className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-lg font-bold rounded-full shadow-lg text-white bg-brand-blue hover:bg-blue-900 hover:-translate-y-0.5 transition-all duration-300"
          >
            Enroll Now
            <ArrowRight className="ml-2 -mr-1 h-5 w-5" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center px-8 py-4 border-2 border-gray-900 text-lg font-bold rounded-full text-gray-900 bg-transparent hover:bg-gray-900 hover:text-brand-gold transition-all duration-300"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CoursesCTA;
