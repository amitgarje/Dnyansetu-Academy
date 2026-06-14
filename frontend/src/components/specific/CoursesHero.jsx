import React from 'react';

const CoursesHero = () => {
  return (
    <section className="relative bg-brand-white pt-16 pb-12 lg:pt-24 lg:pb-20 overflow-hidden border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="lg:grid lg:grid-cols-2 lg:gap-8 items-center">
          
          {/* Text Content */}
          <div className="sm:text-center lg:text-left z-10 mb-12 lg:mb-0">
            <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
              <span className="block">Our Courses</span>
              <span className="block text-brand-blue">& Batches</span>
            </h1>
            <p className="mt-6 text-base text-gray-600 sm:mt-8 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-8 md:text-xl lg:mx-0">
              Choose the right batch and start your journey towards academic success. We offer specialized programs tailored for board excellence.
            </p>
          </div>
          
          {/* Illustration */}
          <div className="relative sm:max-w-lg sm:mx-auto lg:max-w-none lg:mx-0 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md aspect-video rounded-3xl overflow-hidden shadow-2xl">
              <img 
                className="w-full h-full object-cover"
                src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80" 
                alt="Educational illustration" 
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-blue/80 to-transparent mix-blend-multiply"></div>
              
              <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur p-4 rounded-xl shadow-lg border border-white/50">
                <div className="flex items-center gap-3">
                  <div className="bg-brand-gold p-2 rounded-full text-white font-bold">A+</div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">Proven Methodology</p>
                    <p className="text-xs text-gray-600">Structured for maximum retention</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Decorative background circle */}
            <div className="absolute -z-10 top-1/2 right-1/2 transform translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-brand-gold/20 rounded-full blur-3xl"></div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default CoursesHero;
