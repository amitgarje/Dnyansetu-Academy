import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, PlayCircle, Star, Users, TrendingUp, BookOpen, CheckCircle } from 'lucide-react';

const FLOATING = [
  { top: '15%', left: '5%', size: 80, delay: 0 },
  { top: '70%', left: '3%', size: 50, delay: 1 },
  { top: '30%', right: '6%', size: 60, delay: 0.5 },
  { top: '80%', right: '4%', size: 40, delay: 1.5 },
  { top: '50%', left: '50%', size: 30, delay: 0.8 },
];

const FloatingBlob = ({ style, size, delay }) => (
  <div
    className="absolute rounded-full bg-gradient-to-br from-blue-400/20 to-indigo-500/10 blur-xl pointer-events-none"
    style={{
      width: size, height: size,
      animation: `floatBlob ${3 + delay}s ease-in-out infinite alternate`,
      animationDelay: `${delay}s`,
      ...style,
    }}
  />
);

const HeroSection = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-br from-[#040f2e] via-[#0A2A5E] to-[#0d3575]">
      {/* Animated background shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {FLOATING.map((b, i) => (
          <FloatingBlob key={i} style={{ top: b.top, left: b.left, right: b.right }} size={b.size} delay={b.delay} />
        ))}
        {/* Grid lines */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />
        {/* Gradient orbs */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-[#F4A621]/20 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-blue-600/20 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateX(0)' : 'translateX(-40px)',
              transition: 'opacity 0.8s ease, transform 0.8s ease',
            }}
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F4A621]/15 border border-[#F4A621]/30 text-[#F4A621] text-sm font-bold mb-8">
              <span className="w-2 h-2 rounded-full bg-[#F4A621] animate-pulse" />
              #1 Trusted Academy for Class 10 Prep
            </div>

            <h1 className="text-5xl sm:text-6xl xl:text-7xl font-extrabold text-white leading-[1.05] tracking-tight mb-6">
              Bridging
              <span className="block text-[#F4A621]">Knowledge.</span>
              Building
              <span className="block text-blue-300">Futures.</span>
            </h1>

            <p className="text-lg text-blue-200/80 max-w-lg leading-relaxed mb-8">
              Empowering students with premium educational content — interactive live sessions, comprehensive notes, and adaptive practice tests to ace your board exams.
            </p>

            {/* Trust points */}
            <div className="flex flex-wrap gap-x-6 gap-y-2 mb-10">
              {['Expert Faculty', 'Live Sessions', 'Study Notes', 'Mock Tests'].map((item) => (
                <span key={item} className="flex items-center gap-1.5 text-sm text-blue-200/80 font-medium">
                  <CheckCircle className="w-4 h-4 text-[#F4A621]" /> {item}
                </span>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 mb-10">
              <Link
                to="/register"
                id="hero-start-learning-btn"
                className="inline-flex items-center gap-2 px-8 py-4 bg-[#F4A621] text-gray-900 font-extrabold rounded-full hover:bg-amber-400 hover:shadow-[0_0_30px_rgba(244,166,33,0.4)] hover:-translate-y-1 transition-all duration-300 text-base"
              >
                Start Learning Free <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/courses"
                id="hero-explore-courses-btn"
                className="inline-flex items-center gap-2 px-8 py-4 border-2 border-white/30 text-white font-bold rounded-full hover:border-white/70 hover:bg-white/10 hover:-translate-y-1 transition-all duration-300 text-base"
              >
                <PlayCircle className="w-5 h-5 text-[#F4A621]" /> Explore Courses
              </Link>
            </div>

            {/* Social proof */}
            <div className="flex items-center gap-4">
              <div className="flex -space-x-2.5">
                {['from-orange-400 to-red-500', 'from-blue-400 to-indigo-500', 'from-green-400 to-emerald-500', 'from-purple-400 to-pink-500'].map((g, i) => (
                  <div key={i} className={`w-9 h-9 rounded-full border-2 border-[#0A2A5E] bg-gradient-to-br ${g} flex items-center justify-center text-white text-xs font-extrabold`}>
                    {String.fromCharCode(65 + i)}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 text-[#F4A621] fill-current" />)}
                </div>
                <p className="text-sm text-blue-200/70 mt-0.5">
                  <span className="font-bold text-white">10,000+</span> students enrolled
                </p>
              </div>
            </div>
          </div>

          {/* Right Visual */}
          <div
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateX(0)' : 'translateX(40px)',
              transition: 'opacity 0.8s ease 0.2s, transform 0.8s ease 0.2s',
            }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-lg">
              {/* Glow */}
              <div className="absolute -inset-8 bg-[#F4A621]/10 rounded-full blur-3xl" />
              <div className="absolute -inset-8 bg-blue-600/10 rounded-full blur-3xl animate-pulse" />

              {/* Main card */}
              <div className="relative rounded-3xl overflow-hidden shadow-[0_0_80px_rgba(10,42,94,0.8)] border border-white/10 bg-gradient-to-br from-[#0d3575]/90 to-[#040f2e]/90 backdrop-blur-xl aspect-[4/3]">
                {/* Decorative pattern */}
                <div
                  className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage: 'radial-gradient(circle, #F4A621 1px, transparent 1px)',
                    backgroundSize: '24px 24px',
                  }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="w-24 h-24 rounded-3xl bg-white/10 border border-white/20 flex items-center justify-center mx-auto mb-5 backdrop-blur-sm shadow-xl">
                      <img src="/Dnyansetu_logo.jpeg" alt="Dnyansetu" className="w-16 h-16 object-contain rounded-2xl" />
                    </div>
                    <h3 className="text-2xl font-extrabold text-white">Dnyansetu Academy</h3>
                    <p className="text-blue-300 text-sm mt-1.5">Your Bridge to Knowledge</p>
                    <div className="mt-6 grid grid-cols-3 gap-3">
                      {[
                        { icon: BookOpen, label: 'Courses', val: '50+' },
                        { icon: Users, label: 'Students', val: '10K+' },
                        { icon: TrendingUp, label: 'Success', val: '95%' },
                      ].map(({ icon: Icon, label, val }) => (
                        <div key={label} className="bg-white/10 rounded-xl p-3 border border-white/10">
                          <Icon className="w-5 h-5 text-[#F4A621] mx-auto mb-1" />
                          <p className="text-lg font-extrabold text-white">{val}</p>
                          <p className="text-[10px] text-blue-300">{label}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating stats cards */}
              <div
                className="absolute -bottom-4 -left-6 bg-white rounded-2xl shadow-2xl px-4 py-3 flex items-center gap-3 border border-gray-100"
                style={{ animation: 'floatCard 3s ease-in-out infinite alternate' }}
              >
                <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-[#F4A621]" />
                </div>
                <div>
                  <p className="text-xl font-extrabold text-[#0A2A5E]">95%</p>
                  <p className="text-[10px] text-gray-500 font-medium">Success Rate</p>
                </div>
              </div>
              <div
                className="absolute -top-3 -right-4 bg-white rounded-2xl shadow-2xl px-4 py-3 flex items-center gap-3 border border-gray-100"
                style={{ animation: 'floatCard 3.5s ease-in-out infinite alternate-reverse' }}
              >
                <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center">
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
                </div>
                <div>
                  <p className="text-sm font-extrabold text-gray-900">Live Now</p>
                  <p className="text-[10px] text-gray-500">Session ongoing</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 60L1440 60L1440 20C1200 60 960 0 720 20C480 40 240 0 0 20L0 60Z" fill="white" fillOpacity="0.04" />
          <path d="M0 60L1440 60L1440 40C1200 70 960 20 720 40C480 60 240 20 0 40L0 60Z" fill="white" fillOpacity="0.03" />
        </svg>
      </div>

      <style>{`
        @keyframes floatBlob {
          0% { transform: translateY(0) scale(1); }
          100% { transform: translateY(-20px) scale(1.1); }
        }
        @keyframes floatCard {
          0% { transform: translateY(0); }
          100% { transform: translateY(-8px); }
        }
      `}</style>
    </section>
  );
};

export default HeroSection;
