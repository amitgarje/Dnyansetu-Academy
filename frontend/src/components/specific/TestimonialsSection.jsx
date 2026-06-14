import React, { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { useFadeIn } from '../../hooks/useAnimations';

const testimonials = [
  {
    id: 1, name: 'Rohan Sharma', role: 'SSC Class 10', score: '95%',
    content: '"Dnyansetu Academy completely transformed my approach to studies. The live classes are incredibly engaging and the faculty is always there to clear doubts. I scored 95% in my boards!"',
    initial: 'RS', color: 'from-orange-400 to-red-500',
  },
  {
    id: 2, name: 'Priya Patel', role: 'SSC Class 10', score: '92%',
    content: '"The structured notes and mock tests gave me real confidence before exams. I tell all my friends to join Dnyansetu Academy without any hesitation. It is truly the best in the area!"',
    initial: 'PP', color: 'from-pink-500 to-rose-500',
  },
  {
    id: 3, name: 'Aditya Verma', role: 'SSC Class 10', score: '97%',
    content: '"I was struggling with Science and Maths, but after joining Dnyansetu the subject became my strongest. The mentors really push you to achieve your full potential. Highly recommended!"',
    initial: 'AV', color: 'from-blue-500 to-indigo-500',
  },
  {
    id: 4, name: 'Sneha Gupta', role: 'SSC Class 10', score: '96%',
    content: '"The best part is the recorded lectures. I can revise any topic anytime. The test series is exactly like the board exams. Thank you Dnyansetu!"',
    initial: 'SG', color: 'from-green-400 to-emerald-500',
  }
];

const TestimonialsSection = () => {
  const [current, setCurrent] = useState(0);
  const { ref, style } = useFadeIn();

  useEffect(() => {
    const t = setInterval(() => {
      setCurrent((c) => (c + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(t);
  }, []);

  const prev = () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

  return (
    <section className="py-20 lg:py-28 bg-[#fafcff] relative overflow-hidden" ref={ref} style={style}>
      {/* Decorative background */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-100/50 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <span className="inline-block text-xs font-bold tracking-widest uppercase text-[#F4A621] bg-[#F4A621]/10 px-4 py-1.5 rounded-full mb-4">
            Student Reviews
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0A2A5E] tracking-tight">
            What Our Top Achievers Say
          </h2>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Main Card Slider */}
          <div className="overflow-hidden relative rounded-[2.5rem] bg-white shadow-xl shadow-blue-900/5 border border-gray-100 p-8 sm:p-12">
            <Quote size={64} className="absolute top-6 right-8 text-gray-50/50 rotate-180 pointer-events-none" />
            
            <div className="relative min-h-[220px]">
              {testimonials.map((t, i) => (
                <div
                  key={t.id}
                  className="absolute top-0 left-0 w-full transition-all duration-700 ease-in-out"
                  style={{
                    opacity: i === current ? 1 : 0,
                    transform: `translateY(${i === current ? '0' : '20px'})`,
                    pointerEvents: i === current ? 'auto' : 'none'
                  }}
                >
                  <div className="flex gap-2 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={18} className="text-[#F4A621] fill-current" />
                    ))}
                  </div>
                  
                  <p className="text-xl sm:text-2xl text-gray-700 font-medium leading-relaxed mb-8 italic">
                    {t.content}
                  </p>
                  
                  <div className="flex items-center gap-4">
                    <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white font-extrabold text-xl shadow-md`}>
                      {t.initial}
                    </div>
                    <div>
                      <h4 className="font-extrabold text-[#0A2A5E] text-lg">{t.name}</h4>
                      <div className="flex items-center gap-2">
                        <span className="text-gray-500 text-sm font-medium">{t.role}</span>
                        <span className="w-1 h-1 rounded-full bg-gray-300" />
                        <span className="text-green-600 text-sm font-extrabold bg-green-50 px-2 py-0.5 rounded-md">Board Score: {t.score}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between mt-8 max-w-[200px] mx-auto">
            <button onClick={prev} className="w-12 h-12 rounded-full bg-white border border-gray-100 shadow-sm flex items-center justify-center text-gray-600 hover:text-[#0A2A5E] hover:border-[#0A2A5E] hover:shadow-md transition-all">
              <ChevronLeft size={24} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`rounded-full transition-all duration-300 ${i === current ? 'w-8 h-2.5 bg-[#F4A621]' : 'w-2.5 h-2.5 bg-gray-300 hover:bg-gray-400'}`}
                />
              ))}
            </div>
            <button onClick={next} className="w-12 h-12 rounded-full bg-white border border-gray-100 shadow-sm flex items-center justify-center text-gray-600 hover:text-[#0A2A5E] hover:border-[#0A2A5E] hover:shadow-md transition-all">
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
