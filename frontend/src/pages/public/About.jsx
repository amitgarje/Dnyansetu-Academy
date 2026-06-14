import React from 'react';
import AboutHero from '../../components/specific/AboutHero';
import OurStory from '../../components/specific/OurStory';
import MissionVision from '../../components/specific/MissionVision';
import AboutFeatures from '../../components/specific/AboutFeatures';
import LearningApproach from '../../components/specific/LearningApproach';
import StatisticsSection from '../../components/specific/StatisticsSection';
import AboutCTA from '../../components/specific/AboutCTA';

const About = () => {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <AboutHero />
      <OurStory />
      <MissionVision />
      <AboutFeatures />
      <LearningApproach />
      <StatisticsSection />
      <AboutCTA />
    </div>
  );
};

export default About;
