import React from 'react';
import CoursesHero from '../../components/specific/CoursesHero';
import CourseSearchFilter from '../../components/specific/CourseSearchFilter';
import CourseList from '../../components/specific/CourseList';
import BatchBenefits from '../../components/specific/BatchBenefits';
import BatchLearningFlow from '../../components/specific/BatchLearningFlow';
import StudentSuccessStats from '../../components/specific/StudentSuccessStats';
import CoursesCTA from '../../components/specific/CoursesCTA';

const Courses = () => {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <CoursesHero />
      <CourseSearchFilter />
      <CourseList />
      <BatchBenefits />
      <BatchLearningFlow />
      <StudentSuccessStats />
      <CoursesCTA />
    </div>
  );
};

export default Courses;
