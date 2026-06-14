import React, { useEffect } from 'react';
import HeroSection from '../../components/specific/HeroSection';
import AdSlider from '../../components/specific/AdSlider';
import StatisticsSection from '../../components/specific/StatisticsSection';
import FeatureSection from '../../components/specific/FeatureSection';
import PopularCoursesSection from '../../components/specific/PopularCoursesSection';
import TestimonialsSection from '../../components/specific/TestimonialsSection';
import CTASection from '../../components/specific/CTASection';

const Home = () => {
  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <HeroSection />
      <AdSlider />
      <StatisticsSection />
      <FeatureSection />
      <PopularCoursesSection />
      <TestimonialsSection />
      <CTASection />
    </div>
  );
};

export default Home;
