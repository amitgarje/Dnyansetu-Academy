import React from 'react';
import { Link, Outlet } from 'react-router-dom';

const AuthLayout = () => {
  return (
    <div className="min-h-screen bg-white flex">
      {/* Left Side: Illustration (Hidden on Mobile) */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-brand-blue overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-gold/20 rounded-full mix-blend-multiply filter blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/10 rounded-full mix-blend-multiply filter blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>
        </div>

        <div className="relative z-10 w-full flex flex-col justify-between p-12">
          {/* Logo */}
          <Link to="/" className="inline-block w-max">
            <div className="bg-white p-3 rounded-xl shadow-lg inline-flex items-center">
              <img src="/Dnyansetu_logo.jpeg" alt="Dnyansetu Academy" className="h-10 w-auto object-contain" />
            </div>
          </Link>

          {/* Marketing Copy & Image */}
          <div className="flex flex-col flex-1 justify-center mt-12">
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
              Unlock Your <br/>
              <span className="text-brand-gold">True Potential</span>
            </h1>
            <p className="text-lg text-blue-100 max-w-md mb-12">
              Join Dnyansetu Academy and experience a revolutionary approach to learning designed for board excellence.
            </p>

            <div className="relative w-full max-w-md rounded-2xl overflow-hidden shadow-2xl border border-white/10">
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1471&q=80" 
                alt="Students collaborating" 
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-brand-blue/30 mix-blend-multiply"></div>
            </div>
          </div>
          
          {/* Footer inside layout */}
          <div className="text-sm text-blue-200 mt-12">
            &copy; {new Date().getFullYear()} Dnyansetu Academy. All rights reserved.
          </div>
        </div>
      </div>

      {/* Right Side: Form Content */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-4 sm:px-6 lg:px-20 py-12 bg-white relative">
        {/* Mobile Header (Only visible on small screens) */}
        <div className="lg:hidden mb-10 text-center flex flex-col items-center">
          <Link to="/" className="inline-block mb-6">
            <img src="/Dnyansetu_logo.jpeg" alt="Dnyansetu Academy" className="h-16 w-auto object-contain drop-shadow-md" />
          </Link>
          <h2 className="text-2xl font-bold text-brand-blue">Dnyansetu Academy</h2>
        </div>

        <div className="w-full max-w-md mx-auto relative z-10">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
