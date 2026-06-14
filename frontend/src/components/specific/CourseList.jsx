import React, { useState, useEffect } from 'react';
import CourseCard from './CourseCard';
import CourseDetailModal from './CourseDetailModal';
import { courseService } from '../../services/courseService';
import { Loader2, BookOpen } from 'lucide-react';

const CourseList = () => {
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const data = await courseService.getAll();
        // Map backend format to card format
        const mapped = data.map(c => ({
          id: c.courseId,
          title: c.courseName,
          description: c.description || 'Comprehensive course with full syllabus coverage.',
          teacher: 'Expert Faculty',
          duration: c.duration || 'N/A',
          lectures: 'Included',
          notes: 'Included (PDF)',
          tests: 'Regular',
          fee: c.fees ? c.fees.toLocaleString('en-IN') : 'Contact Us',
          mode: 'Offline',
          image: c.thumbnail || 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
          syllabus: [],
          status: c.status,
        }));
        setCourses(mapped);
      } catch (err) {
        setError('Failed to load courses. Please try again later.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  const openModal = (course) => setSelectedCourse(course);
  const closeModal = () => setSelectedCourse(null);

  if (loading) {
    return (
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-center py-20">
          <Loader2 className="w-10 h-10 animate-spin text-brand-blue" />
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
          <p className="text-red-500">{error}</p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {courses.length === 0 ? (
          <div className="text-center py-20">
            <BookOpen className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 text-lg font-medium">No courses available at the moment.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course) => (
              <CourseCard key={course.id} course={course} onViewDetails={openModal} />
            ))}
          </div>
        )}

        {selectedCourse && (
          <CourseDetailModal course={selectedCourse} onClose={closeModal} />
        )}
      </div>
    </section>
  );
};

export default CourseList;
