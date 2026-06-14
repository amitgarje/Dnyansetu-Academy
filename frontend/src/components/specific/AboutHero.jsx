import React from 'react';

const AboutHero = () => {
  return (
    <section className="relative bg-brand-blue py-20 lg:py-28 overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-gold/10 rounded-full mix-blend-multiply filter blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/5 rounded-full mix-blend-multiply filter blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>
        
        {/* Abstract pattern */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 text-brand-gold font-semibold text-sm mb-6 border border-brand-gold/20 backdrop-blur-sm">
          <span className="flex h-2 w-2 rounded-full bg-brand-gold mr-2 animate-pulse"></span>
          Discover Our Legacy
        </div>
        
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-6">
          About <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold to-yellow-300">Dnyansetu Academy</span>
        </h1>
        
        <p className="mt-4 text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto font-light">
          Your Bridge to Knowledge and Success
        </p>
      </div>
    </section>
  );
};

export default AboutHero;
