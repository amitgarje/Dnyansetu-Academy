import React, { useEffect, useState } from 'react';
import {
  BookOpen, Video, ClipboardList, FileText, Trophy, Flame,
  TrendingUp, Target, Award, ChevronRight, Sparkles,
  GraduationCap, BarChart3, Loader2, ShoppingCart, Zap, Clock, DollarSign, PlayCircle
} from 'lucide-react';
import StatCard from '../../components/dashboard/StatCard';
import CourseCard, { ProgressBar } from '../../components/dashboard/CourseCard';
import LectureCard from '../../components/dashboard/LectureCard';
import TestCard from '../../components/dashboard/TestCard';
import NoteCard from '../../components/dashboard/NoteCard';
import PaymentCard from '../../components/dashboard/PaymentCard';
import { useAuth } from '../../contexts/AuthContext';
import { studentService } from '../../services/studentService';
import { batchService } from '../../services/batchService';
import { lectureService } from '../../services/lectureService';
import { noteService } from '../../services/noteService';
import { testService } from '../../services/testService';
import { paymentService } from '../../services/paymentService';
import { courseService } from '../../services/courseService';
import { liveClassService } from '../../services/liveClassService';
import { useNavigate } from 'react-router-dom';

/* ─── SECTION HEADER ─── */
const SectionHeader = ({ icon: Icon, title, action }) => (
  <div className="flex items-center justify-between mb-4">
    <div className="flex items-center gap-2">
      <Icon className="w-5 h-5 text-brand-blue" />
      <h2 className="text-lg font-bold text-gray-800">{title}</h2>
    </div>
    {action && (
      <button className="flex items-center gap-1 text-xs font-semibold text-brand-blue hover:text-brand-gold transition-colors">
        {action} <ChevronRight className="w-3.5 h-3.5" />
      </button>
    )}
  </div>
);

/* ─── DASHBOARD PAGE ─── */
const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState(null);
  const [enrolledBatches, setEnrolledBatches] = useState([]);
  const [lectures, setLectures] = useState([]);
  const [liveLectures, setLiveLectures] = useState([]);
  const [notes, setNotes] = useState([]);
  const [tests, setTests] = useState([]);
  const [payments, setPayments] = useState([]);
  const [progress, setProgress] = useState([]);
  const [testHistory, setTestHistory] = useState([]);
  const [availableCourses, setAvailableCourses] = useState([]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        // Fetch profile, enrolled batches, progress, payments and test history in parallel
        const [profileData, batchData, progressData, paymentData, historyData] =
          await Promise.all([
            studentService.getProfile(),
            studentService.getEnrolledCourses(),
            studentService.getProgress(),
            paymentService.getStatus(),
            testService.getHistory(),
          ]);

        setProfile(profileData);
        setEnrolledBatches(batchData);
        setProgress(progressData);
        setPayments(paymentData);
        setTestHistory(historyData);

        // If student has at least one batch, load lectures, notes, tests for the first batch
        if (batchData && batchData.length > 0) {
          const firstBatchId = batchData[0].batchId;
          const [lectureData, noteData, testData] = await Promise.all([
            lectureService.getByBatchId(firstBatchId),
            noteService.getByBatchId(firstBatchId),
            testService.getByBatchId(firstBatchId),
          ]);
          setLectures(lectureData.filter(l => !l.isLive).slice(0, 4)); // Show max 4 recent recorded
          setNotes(noteData.slice(0, 4));
          setTests(testData.slice(0, 4));
          
          // Fetch ONGOING live classes for ALL enrolled batches
          const liveClassesArrays = await Promise.all(
            batchData.map(b => liveClassService.getOngoingLiveClasses(b.batchId))
          );
          setLiveLectures(liveClassesArrays.flat());
        }
        // Fetch all available/active courses (for promotions)
        try {
          const allCourses = await courseService.getAll();
          const enrolledCourseIds = new Set(
            batchData.map(b => b.course?.courseId).filter(Boolean)
          );
          setAvailableCourses(
            allCourses
              .filter(c => c.status === 'ACTIVE' && !enrolledCourseIds.has(c.courseId))
              .slice(0, 6)
          );
        } catch (_) { /* ignore if courses fail */ }

      } catch (err) {
        console.error('Error loading dashboard:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  // Compute stats from real data
  const watchedCount = progress.filter(p => p.watched).length;
  const stats = [
    { icon: BookOpen, label: 'Active Courses', value: String(enrolledBatches.length), color: 'blue', trend: 'Enrolled batches' },
    { icon: Video, label: 'Lectures Watched', value: String(watchedCount), color: 'green', trend: `of ${lectures.length + watchedCount} total` },
    { icon: ClipboardList, label: 'Tests Available', value: String(tests.length), color: 'purple', trend: `${testHistory.length} completed` },
    { icon: FileText, label: 'Notes Available', value: String(notes.length), color: 'gold', trend: 'In your batch' },
  ];

  // Map batches to course card format
  const activeCourses = enrolledBatches.map(batch => ({
    title: batch.batchName,
    subject: batch.course?.courseName || 'Course',
    badge: batch.batchStatus,
    totalLectures: lectures.length,
    completedLectures: watchedCount,
  }));

  // Map lectures to lecture card format
  const recentLectures = lectures.map(lec => ({
    title: lec.lectureTitle,
    subject: lec.batch?.course?.courseName || 'Lecture',
    duration: lec.duration || 'N/A',
    uploadedAt: lec.uploadDate ? new Date(lec.uploadDate).toLocaleDateString() : 'Recently',
  }));

  // Map tests to test card format
  const upcomingTests = tests.map(test => {
    const result = testHistory.find(r => r.test?.testId === test.testId);
    return {
      title: test.testName,
      subject: test.batch?.course?.courseName || 'Test',
      date: test.testDate ? new Date(test.testDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : 'Scheduled',
      time: '10:00 AM',
      status: result ? 'completed' : 'upcoming',
      marks: result ? { scored: result.score, total: test.totalMarks } : undefined,
    };
  });

  // Map notes to note card format
  const recentNotes = notes.map(note => ({
    title: note.title,
    subject: note.batch?.course?.courseName || 'Notes',
    uploadedAt: note.uploadedAt ? new Date(note.uploadedAt).toLocaleDateString('en-IN') : 'Recently',
    fileType: 'PDF',
    pages: null,
  }));

  // Map payments to payment card format
  const paymentCards = payments.map(p => ({
    batch: `Payment #${p.paymentId}`,
    amount: parseFloat(p.amount || 0),
    status: p.paymentStatus === 'APPROVED' ? 'paid'
           : p.paymentStatus === 'PENDING' ? 'verification'
           : 'pending',
    paidDate: p.paymentDate ? new Date(p.paymentDate).toLocaleDateString('en-IN') : '',
    transactionId: `PAY${p.paymentId}`,
  }));

  // Compute learning progress
  const totalLectureCount = lectures.length + watchedCount;
  const completionPct = totalLectureCount > 0 ? Math.round((watchedCount / totalLectureCount) * 100) : 0;
  const testPerf = testHistory.length > 0
    ? Math.round(testHistory.reduce((sum, r) => sum + (r.score || 0), 0) / testHistory.length)
    : 0;
  const learningProgress = [
    { label: 'Course Completion', value: completionPct, color: 'blue' },
    { label: 'Test Performance', value: testPerf, color: 'purple' },
  ];

  const achievements = [
    { icon: Trophy, label: 'Tests Completed', value: testHistory.length, color: 'from-amber-400 to-amber-600', bgLight: 'bg-amber-50' },
    { icon: Target, label: 'Lectures Watched', value: watchedCount, color: 'from-blue-400 to-blue-600', bgLight: 'bg-blue-50' },
    { icon: Flame, label: 'Batches Enrolled', value: enrolledBatches.length, color: 'from-red-400 to-orange-500', bgLight: 'bg-red-50' },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="flex flex-col items-center gap-3 text-brand-blue">
          <Loader2 className="w-10 h-10 animate-spin" />
          <p className="text-sm font-semibold text-gray-500">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  const studentName = profile?.fullName?.split(' ')[0] || user?.fullName?.split(' ')[0] || 'Student';
  const batchName = enrolledBatches.length > 0 ? enrolledBatches[0].batchName : 'No batch enrolled';

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">

      {/* ═══════ WELCOME BANNER ═══════ */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-brand-blue via-blue-800 to-blue-900 p-6 sm:p-8 text-white shadow-xl">
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-gold/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl" />

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-5 h-5 text-brand-gold" />
              <span className="text-xs font-semibold text-brand-gold uppercase tracking-wide">Student Dashboard</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold leading-tight mb-2">
              Welcome Back, {studentName} 👋
            </h1>
            <p className="text-sm sm:text-base text-blue-200 max-w-lg">
              Continue your learning journey with Dnyansetu Academy.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 sm:flex-col sm:items-end">
            <span className="inline-flex items-center gap-1.5 bg-white/15 backdrop-blur-sm rounded-full px-3 py-1.5 text-xs font-medium border border-white/10">
              <GraduationCap className="w-3.5 h-3.5" /> {batchName}
            </span>
            <span className="inline-flex items-center gap-1.5 bg-emerald-500/20 backdrop-blur-sm rounded-full px-3 py-1.5 text-xs font-semibold text-emerald-300 border border-emerald-400/20">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Active
            </span>
          </div>
        </div>
      </section>

      {/* ═══════ PENDING APPROVAL WARNING ═══════ */}
      {payments.some(p => p.paymentStatus === 'PENDING') && (
        <section className="bg-amber-50 border border-amber-200 rounded-2xl p-5 flex items-start gap-4 shadow-sm animate-pulse">
          <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center flex-shrink-0 text-amber-600">
            <Loader2 className="w-5 h-5 animate-spin" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-amber-800">Waiting for Admin Approval</h3>
            <p className="text-xs text-amber-600 mt-1">
              Your payment is currently under verification. Once approved, you will get access to the courses and lectures.
            </p>
            <p className="text-xs text-amber-700 font-bold mt-2">
              For immediate approval, please contact Admin: +91 9876543210
            </p>
          </div>
        </section>
      )}

      {/* ═══════ HAPPENING NOW - LIVE CLASSES ═══════ */}
      {liveLectures.length > 0 && (
        <section className="bg-gradient-to-r from-red-50 to-orange-50 rounded-2xl border border-red-100 p-6 shadow-sm">
          <SectionHeader icon={PlayCircle} title="Happening Now - Live Classes" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {liveLectures.map((liveLec, i) => (
              <div key={i} className="bg-white rounded-xl p-4 shadow-sm border border-red-100 flex flex-col gap-3">
                <div className="flex items-start justify-between">
                  <h3 className="font-bold text-gray-900">{liveLec.title}</h3>
                  <span className="flex items-center gap-1.5 px-2 py-1 bg-red-100 text-red-600 rounded-md text-[10px] font-bold uppercase tracking-wider animate-pulse">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500" /> Live
                  </span>
                </div>
                <div className="text-xs text-gray-500 flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5" />
                  {liveLec.duration || 'Ongoing'}
                </div>
                <a
                  href={liveLec.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white text-sm font-bold py-2 rounded-lg transition-colors mt-2"
                >
                  <PlayCircle className="w-4 h-4" /> Join Live Session
                </a>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ═══════ QUICK STATS ═══════ */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {stats.map((s, i) => (
          <StatCard key={i} {...s} />
        ))}
      </section>


      {/* ═══════ MY ACTIVE COURSES ═══════ */}
      {activeCourses.length > 0 && (
        <section>
          <SectionHeader icon={BookOpen} title="My Active Courses" action="View All" />
          <div className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory scrollbar-thin lg:grid lg:grid-cols-3 lg:overflow-visible">
            {activeCourses.map((course, i) => (
              <div key={i} className="snap-start flex-shrink-0 w-[280px] lg:w-auto">
                <CourseCard course={course} />
              </div>
            ))}
          </div>
        </section>
      )}


      {/* ═══════ RECENT LECTURES ═══════ */}
      {recentLectures.length > 0 && (
        <section>
          <SectionHeader icon={Video} title="Recent Lectures" action="See All" />
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {recentLectures.map((lec, i) => (
              <LectureCard key={i} lecture={lec} />
            ))}
          </div>
        </section>
      )}


      {/* ═══════ UPCOMING TESTS + RECENT NOTES ═══════ */}
      {(upcomingTests.length > 0 || recentNotes.length > 0) && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Tests */}
          {upcomingTests.length > 0 && (
            <section>
              <SectionHeader icon={ClipboardList} title="Tests" action="All Tests" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {upcomingTests.map((test, i) => (
                  <TestCard key={i} test={test} />
                ))}
              </div>
            </section>
          )}

          {/* Notes */}
          {recentNotes.length > 0 && (
            <section>
              <SectionHeader icon={FileText} title="Recent Notes" action="All Notes" />
              <div className="grid grid-cols-2 gap-3">
                {recentNotes.map((note, i) => (
                  <NoteCard key={i} note={note} />
                ))}
              </div>
            </section>
          )}
        </div>
      )}


      {/* ═══════ PAYMENT STATUS ═══════ */}
      {paymentCards.length > 0 && (
        <section>
          <SectionHeader icon={BarChart3} title="Payment Status" action="Payment History" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {paymentCards.map((p, i) => (
              <PaymentCard key={i} payment={p} />
            ))}
          </div>
        </section>
      )}


      {/* ═══════ EXPLORE MORE COURSES ═══════ */}
      {availableCourses.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <ShoppingCart className="w-5 h-5 text-brand-blue" />
              <h2 className="text-lg font-bold text-gray-800">Explore More Courses</h2>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-widest bg-brand-gold text-white px-2 py-0.5 rounded-full animate-pulse">New</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {availableCourses.map((course) => (
              <div
                key={course.courseId}
                className="group relative overflow-hidden bg-gradient-to-br from-white to-blue-50/40 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                {/* Decorative top bar */}
                <div className="h-1.5 w-full bg-gradient-to-r from-brand-blue to-brand-gold" />

                {/* Thumbnail */}
                {course.thumbnail && (
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={course.thumbnail}
                      alt={course.courseName}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                )}

                <div className="p-5 space-y-3">
                  <div>
                    <h3 className="font-extrabold text-gray-900 text-base leading-snug line-clamp-2">{course.courseName}</h3>
                    {course.description && (
                      <p className="text-xs text-gray-500 mt-1 line-clamp-2">{course.description}</p>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-3 text-xs">
                    {course.duration && (
                      <span className="flex items-center gap-1 text-gray-500">
                        <Clock className="w-3.5 h-3.5 text-gray-400" />
                        {course.duration}
                      </span>
                    )}
                    {course.fees != null && (
                      <span className="flex items-center gap-1 font-bold text-brand-blue">
                        <DollarSign className="w-3.5 h-3.5" />
                        ₹{course.fees}
                      </span>
                    )}
                    {course.deadline && (
                      <span className="flex items-center gap-1 text-amber-600 font-semibold">
                        <Zap className="w-3.5 h-3.5" />
                        Enroll by {new Date(course.deadline).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}
                      </span>
                    )}
                  </div>

                  {payments.some(p => p.course?.courseId === course.courseId && p.paymentStatus === 'PENDING') ? (
                    <button
                      disabled
                      className="w-full flex items-center justify-center gap-2 bg-amber-100 text-amber-700 text-sm font-bold py-2.5 rounded-xl transition-colors shadow-sm cursor-not-allowed"
                    >
                      <Clock className="w-4 h-4" /> Wait for Admin Approval
                    </button>
                  ) : (
                    <button
                      onClick={() => navigate('/student/payments')}
                      className="w-full flex items-center justify-center gap-2 bg-brand-blue hover:bg-brand-gold text-white text-sm font-bold py-2.5 rounded-xl transition-colors shadow-sm"
                    >
                      <ShoppingCart className="w-4 h-4" /> Enroll Now
                    </button>
                  )}
                </div>

                {/* Glow effect on hover */}
                <div className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 ring-2 ring-brand-blue/20" />
              </div>
            ))}
          </div>
        </section>
      )}


      {/* ═══════ LEARNING PROGRESS ═══════ */}
      {learningProgress.some(item => item.value > 0) && (
        <section>
          <SectionHeader icon={TrendingUp} title="Learning Progress" />
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 space-y-5">
            {learningProgress.map((item, i) => (
              <div key={i}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-gray-700">{item.label}</span>
                  <span className="text-sm font-extrabold text-gray-900">{item.value}%</span>
                </div>
                <ProgressBar value={item.value} max={100} color={item.color} size="lg" />
              </div>
            ))}
            <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-400 font-medium">Overall Grade</p>
                <p className="text-2xl font-extrabold text-brand-blue">
                  {completionPct >= 80 ? 'A+' : completionPct >= 60 ? 'A' : completionPct >= 40 ? 'B' : 'C'}
                </p>
              </div>
              <div className="w-14 h-14 rounded-full bg-brand-blue/10 flex items-center justify-center">
                <Award className="w-7 h-7 text-brand-blue" />
              </div>
            </div>
          </div>
        </section>
      )}


      {/* ═══════ ACHIEVEMENTS ═══════ */}
      <section>
        <SectionHeader icon={Trophy} title="Achievements" />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {achievements.map((ach, i) => {
            const AchIcon = ach.icon;
            return (
              <div
                key={i}
                className={`relative overflow-hidden rounded-2xl ${ach.bgLight} border border-gray-100 p-5 flex items-center gap-4 shadow-sm hover:shadow-md transition-all duration-200 group`}
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${ach.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <AchIcon className="w-7 h-7 text-white" />
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-gray-900">{ach.value}</p>
                  <p className="text-sm text-gray-500 font-medium">{ach.label}</p>
                </div>
                <div className={`absolute -right-6 -bottom-6 w-24 h-24 rounded-full bg-gradient-to-br ${ach.color} opacity-10`} />
              </div>
            );
          })}
        </div>
      </section>

      {/* Show empty state if no data at all */}
      {enrolledBatches.length === 0 && !loading && (
        <section className="text-center py-16 bg-white rounded-2xl border border-gray-100 shadow-sm">
          <GraduationCap className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-700 mb-2">No Courses Yet</h3>
          <p className="text-sm text-gray-500">You haven't been enrolled in any course yet. Please contact the admin to get enrolled.</p>
        </section>
      )}

    </div>
  );
};

export default Dashboard;
