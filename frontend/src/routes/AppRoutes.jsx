import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import PublicLayout from '../layouts/PublicLayout';
import AuthLayout from '../layouts/AuthLayout';
import StudentLayout from '../layouts/StudentLayout';
import AdminLayout from '../layouts/AdminLayout';
import ProtectedRoute from './ProtectedRoute';

// Public Pages
import Home from '../pages/public/Home';
import About from '../pages/public/About';
import Courses from '../pages/public/Courses';

// Auth Pages
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';
import ForgotPassword from '../pages/auth/ForgotPassword';
import VerifyOTP from '../pages/auth/VerifyOTP';
import ResetPassword from '../pages/auth/ResetPassword';
import AuthSuccess from '../pages/auth/AuthSuccess';

// Student Pages
import StudentDashboard from '../pages/student/Dashboard';
import MyCourses from '../pages/student/MyCourses';
import Lectures from '../pages/student/Lectures';
import Notes from '../pages/student/Notes';
import Tests from '../pages/student/Tests';
import Payments from '../pages/student/Payments';
import Profile from '../pages/student/Profile';

// Admin Pages
import AdminDashboard from '../pages/admin/Dashboard';
import ManageStudents from '../pages/admin/ManageStudents';
import ManageCourses from '../pages/admin/ManageCourses';
import ManageBatches from '../pages/admin/ManageBatches';
import ManageLectures from '../pages/admin/ManageLectures';
import ManageNotes from '../pages/admin/ManageNotes';
import ManageTests from '../pages/admin/ManageTests';
import ManagePayments from '../pages/admin/ManagePayments';
import ManageMessages from '../pages/admin/ManageMessages';
import ManageLiveClasses from '../pages/admin/ManageLiveClasses';
import ManageAdvertisements from '../pages/admin/ManageAdvertisements';

// Placeholder component for routes still under development
const Placeholder = ({ name }) => (
  <div className="flex flex-col items-center justify-center min-h-[40vh] text-center p-8">
    <div className="w-16 h-16 rounded-2xl bg-brand-blue/10 flex items-center justify-center mb-4">
      <span className="text-2xl">🚧</span>
    </div>
    <h1 className="text-2xl font-extrabold text-gray-800 mb-2">{name}</h1>
    <p className="text-gray-500 text-sm">This section is connected to the backend and will be available soon.</p>
  </div>
);

const AppRoutes = () => {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/contact" element={<Placeholder name="Contact Us" />} />
        </Route>

        {/* Auth Routes */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/verify-otp" element={<VerifyOTP />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/success" element={<AuthSuccess />} />
        </Route>

        {/* Student Protected Routes */}
        <Route element={<ProtectedRoute allowedRoles={['student']} />}>
          <Route element={<StudentLayout />}>
            <Route path="/student/dashboard" element={<StudentDashboard />} />
            <Route path="/student/courses" element={<MyCourses />} />
            <Route path="/student/lectures" element={<Lectures />} />
            <Route path="/student/notes" element={<Notes />} />
            <Route path="/student/tests" element={<Tests />} />
            <Route path="/student/payments" element={<Payments />} />
            <Route path="/student/profile" element={<Profile />} />
          </Route>
        </Route>

        {/* Admin Protected Routes */}
        <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
          <Route element={<AdminLayout />}>
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/students" element={<ManageStudents />} />
            <Route path="/admin/courses" element={<ManageCourses />} />
            <Route path="/admin/batches" element={<ManageBatches />} />
            <Route path="/admin/lectures" element={<ManageLectures />} />
            <Route path="/admin/notes" element={<ManageNotes />} />
            <Route path="/admin/tests" element={<ManageTests />} />
            <Route path="/admin/payments" element={<ManagePayments />} />
            <Route path="/admin/messages" element={<ManageMessages />} />
            <Route path="/admin/live-classes" element={<ManageLiveClasses />} />
            <Route path="/admin/advertisements" element={<ManageAdvertisements />} />
            <Route path="/admin/reports" element={<Placeholder name="Reports" />} />
          </Route>
        </Route>

        {/* Catch All */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
};

export default AppRoutes;
