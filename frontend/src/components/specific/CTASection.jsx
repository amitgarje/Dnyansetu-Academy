import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Smartphone, Sparkles, CheckCircle } from 'lucide-react';
import { useFadeIn } from '../../hooks/useAnimations';

const CTASection = () => {
  const { ref, style } = useFadeIn();

  return (
    <section className="relative overflow-hidden py-24" ref={ref} style={style}>
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#F4A621] to-[#d68b12]" />
      
      {/* Decorative patterns */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-full h-[60%] bg-gradient-to-t from-black/20 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-[2.5rem] p-8 sm:p-12 lg:p-16 shadow-2xl flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* Content */}
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-white/20 border border-white/30 px-4 py-2 rounded-full mb-6">
              <Sparkles className="w-4 h-4 text-white" />
              <span className="text-white text-sm font-bold tracking-wide uppercase">Join the Learning Revolution</span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight mb-6">
              Ready to Ace Your Board Exams?
            </h2>

            <p className="text-lg text-white/90 max-w-xl mx-auto lg:mx-0 leading-relaxed mb-8 font-medium">
              Get instant access to live classes, recorded lectures, study notes, and mock tests. Your success journey starts here.
            </p>

            <ul className="flex flex-col sm:flex-row gap-4 sm:gap-8 justify-center lg:justify-start text-white/80 font-bold text-sm mb-10">
              {['Interactive Learning', 'Expert Guidance', 'Proven Results'].map(t => (
                <li key={t} className="flex items-center justify-center gap-2">
                  <CheckCircle className="w-5 h-5 text-white" /> {t}
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link
                to="/register"
                className="inline-flex items-center justify-center w-full sm:w-auto gap-3 bg-[#0A2A5E] text-white px-8 py-4 rounded-xl text-lg font-extrabold hover:bg-white hover:text-[#0A2A5E] hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                Get Started Now <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>

          {/* Floating Phone App Promo */}
          <div className="hidden lg:block relative w-72 h-[500px] shrink-0" style={{ animation: 'floatCard 4s ease-in-out infinite alternate' }}>
            <div className="absolute inset-0 bg-[#0A2A5E] rounded-[3rem] p-3 shadow-2xl border-4 border-white/20">
              <div className="bg-white h-full w-full rounded-[2.5rem] overflow-hidden relative flex flex-col">
                <div className="bg-[#0A2A5E] h-48 flex items-center justify-center rounded-b-[2rem] shadow-sm relative z-10">
                  <img src="/Dnyansetu_logo.jpeg" alt="Logo" className="w-20 h-20 rounded-2xl border-4 border-white shadow-lg bg-white" />
                </div>
                <div className="flex-1 bg-gray-50 p-6 flex flex-col justify-center items-center text-center -mt-6 pt-10">
                  <h4 className="text-[#0A2A5E] font-extrabold text-xl mb-2">Dnyansetu App</h4>
                  <p className="text-gray-500 text-sm font-medium mb-6">Learn anytime, anywhere on your mobile device.</p>
                  <div className="w-full flex items-center justify-center gap-2 bg-[#F4A621] text-white py-3 rounded-xl font-bold text-sm shadow-md">
                    <Smartphone className="w-4 h-4" /> Download App
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default CTASection;
