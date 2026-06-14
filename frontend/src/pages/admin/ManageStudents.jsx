import React, { useEffect, useState } from 'react';
import {
  Users, Plus, Search, Edit2, Trash2, Eye, Shield, CheckCircle, XCircle,
  Phone, Mail, Calendar, BookOpen, CreditCard, ChevronRight, Loader2, AlertCircle, RefreshCw
} from 'lucide-react';
import { adminService } from '../../services/adminService';
import { courseService } from '../../services/courseService';

const ManageStudents = () => {
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  // Modals status
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

  // Selected student for edit or details
  const [selectedStudent, setSelectedStudent] = useState(null);

  // Form states
  const [formName, setFormName] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formPassword, setFormPassword] = useState('');
  const [formStatus, setFormStatus] = useState('ACTIVE');
  const [formRegistered, setFormRegistered] = useState(false);
  const [selectedCourseIds, setSelectedCourseIds] = useState([]);

  // Load students and courses
  const loadData = async () => {
    try {
      setLoading(true);
      setError('');
      const [studentData, courseData] = await Promise.all([
        adminService.getAllStudents(),
        adminService.getAllCourses(),
      ]);
      setStudents(studentData);
      setCourses(courseData);
    } catch (err) {
      setError(err.message || 'Failed to load students data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const openAddModal = () => {
    setFormName('');
    setFormPhone('');
    setFormEmail('');
    setFormPassword('');
    setSelectedCourseIds([]);
    setIsAddModalOpen(true);
  };

  const openEditModal = (student) => {
    setSelectedStudent(student);
    setFormName(student.fullName || '');
    setFormPhone(student.phone || '');
    setFormEmail(student.email && !student.email.endsWith('@dnyansetu.temp') ? student.email : '');
    setFormPassword('');
    setFormStatus(student.status || 'ACTIVE');
    setFormRegistered(student.registered || false);
    setSelectedCourseIds(student.visibleCourses ? student.visibleCourses.map(c => c.courseId) : []);
    setIsEditModalOpen(true);
  };

  const openDetailModal = async (student) => {
    try {
      setSelectedStudent(student);
      setIsDetailModalOpen(true);
    } catch (err) {
      alert('Error loading student details');
    }
  };

  const handleCourseToggle = (courseId) => {
    setSelectedCourseIds(prev =>
      prev.includes(courseId) ? prev.filter(id => id !== courseId) : [...prev, courseId]
    );
  };

  const handleAddStudent = async (e) => {
    e.preventDefault();
    if (!formName || !formPhone) {
      alert('Name and Phone Number are required.');
      return;
    }
    try {
      setError('');
      // Build selected courses payload
      const assigned = courses.filter(c => selectedCourseIds.includes(c.courseId));
      
      const newStudentPayload = {
        fullName: formName,
        phone: formPhone,
        email: formEmail || (formPhone + '@dnyansetu.temp'),
        password: formPassword || '123456',
        status: 'ACTIVE',
        registered: false,
        visibleCourses: assigned
      };

      await adminService.createStudent(newStudentPayload);
      setIsAddModalOpen(false);
      loadData();
    } catch (err) {
      alert(err.message || 'Error pre-registering student');
    }
  };

  const handleEditStudent = async (e) => {
    e.preventDefault();
    if (!formName || !formPhone) {
      alert('Name and Phone Number are required.');
      return;
    }
    try {
      setError('');
      const assigned = courses.filter(c => selectedCourseIds.includes(c.courseId));

      const updatedPayload = {
        fullName: formName,
        phone: formPhone,
        email: formEmail || (formPhone + '@dnyansetu.temp'),
        status: formStatus,
        registered: formRegistered,
        visibleCourses: assigned
      };

      if (formPassword) {
        updatedPayload.password = formPassword;
      }

      await adminService.updateStudent(selectedStudent.studentId, updatedPayload);
      setIsEditModalOpen(false);
      loadData();
    } catch (err) {
      alert(err.message || 'Error updating student');
    }
  };

  const handleDeleteStudent = async (id) => {
    if (!window.confirm('Are you sure you want to delete this student?')) return;
    try {
      setError('');
      await adminService.deleteStudent(id);
      loadData();
    } catch (err) {
      alert(err.message || 'Error deleting student');
    }
  };

  const filteredStudents = students.filter(student =>
    student.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.phone?.includes(searchTerm) ||
    student.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-10 h-10 animate-spin text-brand-blue" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-blue to-blue-700 flex items-center justify-center text-white">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-gray-900">Manage Students</h1>
            <p className="text-sm text-gray-500">Pre-register students, assign courses, and view learning history</p>
          </div>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center justify-center gap-2 bg-[#0A2A5E] hover:bg-[#F4A621] text-white px-5 py-2.5 rounded-xl font-bold transition-all shadow-sm text-sm"
        >
          <Plus className="w-4 h-4" /> Pre-Register Student
        </button>
      </div>

      {error && (
        <div className="flex items-center gap-2 text-red-600 bg-red-50 rounded-xl px-4 py-3 border border-red-100 text-sm">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          {error}
        </div>
      )}

      {/* Search & Actions Bar */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search students..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-brand-blue transition-colors"
          />
        </div>

        <button
          onClick={loadData}
          className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-brand-blue font-semibold border border-gray-100 hover:bg-gray-50 rounded-lg px-3 py-1.5 transition-colors"
        >
          <RefreshCw className="w-3.5 h-3.5" /> Refresh List
        </button>
      </div>

      {/* Student List Grid */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/75 border-b border-gray-100 text-xs font-bold text-gray-500 uppercase tracking-wider">
                <th className="py-4 px-6">Name</th>
                <th className="py-4 px-6">Phone</th>
                <th className="py-4 px-6">Email</th>
                <th className="py-4 px-6">Status</th>
                <th className="py-4 px-6">Visibility</th>
                <th className="py-4 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
              {filteredStudents.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-12 text-center text-gray-400">
                    No students found matching your criteria.
                  </td>
                </tr>
              ) : (
                filteredStudents.map((student) => (
                  <tr key={student.studentId} className="hover:bg-gray-50/50 transition-colors">
                    <td className="py-4 px-6 font-semibold text-gray-900">
                      <div className="flex flex-col">
                        <span>{student.fullName}</span>
                        <span className="text-[10px] text-gray-400 font-normal">
                          {student.registered ? (
                            <span className="text-emerald-600 font-semibold flex items-center gap-0.5">
                              <CheckCircle className="w-3 h-3" /> Fully Registered
                            </span>
                          ) : (
                            <span className="text-amber-600 font-semibold flex items-center gap-0.5">
                              <XCircle className="w-3 h-3" /> Pre-Registered (Pending Sign-up)
                            </span>
                          )}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-6 font-medium text-gray-600">
                      <div className="flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5 text-gray-400" />
                        {student.phone || '—'}
                      </div>
                    </td>
                    <td className="py-4 px-6 text-gray-600">
                      <div className="flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5 text-gray-400" />
                        {student.email && !student.email.endsWith('@dnyansetu.temp') ? student.email : '—'}
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold ${
                        student.status === 'ACTIVE' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'
                      }`}>
                        {student.status}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex flex-wrap gap-1 max-w-[200px]">
                        {student.visibleCourses && student.visibleCourses.length > 0 ? (
                          student.visibleCourses.map(course => (
                            <span key={course.courseId} className="bg-blue-50 text-brand-blue text-[10px] font-bold px-2 py-0.5 rounded-md border border-blue-100">
                              {course.courseName}
                            </span>
                          ))
                        ) : (
                          <span className="text-gray-400 text-xs italic">All Active Courses</span>
                        )}
                      </div>
                    </td>
                    <td className="py-4 px-6 text-right space-x-2">
                      <button
                        onClick={() => openDetailModal(student)}
                        className="p-1.5 text-gray-500 hover:text-brand-blue hover:bg-gray-100 rounded-lg transition-colors"
                        title="View Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => openEditModal(student)}
                        className="p-1.5 text-gray-500 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-colors"
                        title="Edit Student"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteStudent(student.studentId)}
                        className="p-1.5 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Delete Student"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ═══════ ADD PRE-REGISTER MODAL ═══════ */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-100 p-6 space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-gray-100">
              <h2 className="text-lg font-bold text-gray-900">Pre-Register New Student</h2>
              <button onClick={() => setIsAddModalOpen(false)} className="text-gray-400 hover:text-gray-600 font-bold">✕</button>
            </div>

            <form onSubmit={handleAddStudent} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="Enter full name"
                    className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-brand-blue"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase">Phone Number *</label>
                  <input
                    type="text"
                    required
                    value={formPhone}
                    onChange={(e) => setFormPhone(e.target.value)}
                    placeholder="e.g. 9876543210"
                    className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-brand-blue"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase">Email (Optional)</label>
                  <input
                    type="email"
                    value={formEmail}
                    onChange={(e) => setFormEmail(e.target.value)}
                    placeholder="student@example.com"
                    className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-brand-blue"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase">Temp Password (Optional)</label>
                  <input
                    type="password"
                    value={formPassword}
                    onChange={(e) => setFormPassword(e.target.value)}
                    placeholder="Default: 123456"
                    className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-brand-blue"
                  />
                </div>
              </div>

              {/* Course Assignment checklist */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase block">Assign Visible Courses</label>
                <p className="text-[11px] text-gray-400">Select which courses are visible to this student. If none selected, the student will see all active courses.</p>
                <div className="border border-gray-150 rounded-xl p-3 grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-40 overflow-y-auto">
                  {courses.map(course => (
                    <label key={course.courseId} className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedCourseIds.includes(course.courseId)}
                        onChange={() => handleCourseToggle(course.courseId)}
                        className="rounded border-gray-300 text-brand-blue focus:ring-brand-blue w-4 h-4"
                      />
                      <span className="font-semibold text-xs text-gray-600">{course.courseName}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 border border-gray-200 rounded-xl text-sm text-gray-500 font-bold hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#0A2A5E] hover:bg-[#F4A621] text-white rounded-xl text-sm font-bold shadow-sm"
                >
                  Save & Pre-Register
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ═══════ EDIT STUDENT MODAL ═══════ */}
      {isEditModalOpen && selectedStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-100 p-6 space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-gray-100">
              <h2 className="text-lg font-bold text-gray-900">Edit Student Details</h2>
              <button onClick={() => setIsEditModalOpen(false)} className="text-gray-400 hover:text-gray-600 font-bold">✕</button>
            </div>

            <form onSubmit={handleEditStudent} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-brand-blue"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase">Phone Number *</label>
                  <input
                    type="text"
                    required
                    value={formPhone}
                    onChange={(e) => setFormPhone(e.target.value)}
                    className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-brand-blue"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase">Email</label>
                  <input
                    type="email"
                    value={formEmail}
                    onChange={(e) => setFormEmail(e.target.value)}
                    placeholder="student@example.com"
                    className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-brand-blue"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase">Reset Password (Optional)</label>
                  <input
                    type="password"
                    value={formPassword}
                    onChange={(e) => setFormPassword(e.target.value)}
                    placeholder="Enter new password to change"
                    className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-brand-blue"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase">Status</label>
                  <select
                    value={formStatus}
                    onChange={(e) => setFormStatus(e.target.value)}
                    className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-brand-blue bg-white"
                  >
                    <option value="ACTIVE">ACTIVE</option>
                    <option value="INACTIVE">INACTIVE</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase block">Registration Status</label>
                  <label className="flex items-center gap-2 pt-2 text-sm text-gray-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formRegistered}
                      onChange={(e) => setFormRegistered(e.target.checked)}
                      className="rounded border-gray-300 text-brand-blue focus:ring-brand-blue w-4 h-4"
                    />
                    <span className="font-semibold text-xs text-gray-600">Mark as Registered</span>
                  </label>
                </div>
              </div>

              {/* Course Assignment checklist */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase block">Assign Visible Courses</label>
                <div className="border border-gray-150 rounded-xl p-3 grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-40 overflow-y-auto">
                  {courses.map(course => (
                    <label key={course.courseId} className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedCourseIds.includes(course.courseId)}
                        onChange={() => handleCourseToggle(course.courseId)}
                        className="rounded border-gray-300 text-brand-blue focus:ring-brand-blue w-4 h-4"
                      />
                      <span className="font-semibold text-xs text-gray-600">{course.courseName}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="px-4 py-2 border border-gray-200 rounded-xl text-sm text-gray-500 font-bold hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#0A2A5E] hover:bg-[#F4A621] text-white rounded-xl text-sm font-bold shadow-sm"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ═══════ STUDENT DETAIL MODAL ═══════ */}
      {isDetailModalOpen && selectedStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-100 p-6 space-y-6">
            <div className="flex justify-between items-center pb-3 border-b border-gray-100">
              <h2 className="text-lg font-bold text-gray-900">Student Profile Summary</h2>
              <button onClick={() => setIsDetailModalOpen(false)} className="text-gray-400 hover:text-gray-600 font-bold">✕</button>
            </div>

            {/* Profile Overview Card */}
            <div className="bg-gray-50/75 rounded-2xl p-5 border border-gray-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <h3 className="text-xl font-extrabold text-gray-900">{selectedStudent.fullName}</h3>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-500">
                  <span className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-gray-400" /> {selectedStudent.phone || 'N/A'}</span>
                  <span className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-gray-400" /> {selectedStudent.email && !selectedStudent.email.endsWith('@dnyansetu.temp') ? selectedStudent.email : 'N/A'}</span>
                </div>
              </div>

              <div className="flex flex-col sm:items-end gap-1.5">
                <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-bold ${
                  selectedStudent.status === 'ACTIVE' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'
                }`}>
                  {selectedStudent.status}
                </span>
                <span className="text-xs font-medium text-gray-400">
                  Joined: {selectedStudent.createdAt ? new Date(selectedStudent.createdAt).toLocaleDateString() : 'N/A'}
                </span>
              </div>
            </div>

            {/* Detailed Visibility & Payments */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Assigned Course Visibility */}
              <div className="space-y-3">
                <h4 className="text-xs font-extrabold uppercase text-gray-400 flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4" /> Allowed Course Visibility
                </h4>
                <div className="bg-white rounded-xl border border-gray-100 p-4 space-y-2">
                  {selectedStudent.visibleCourses && selectedStudent.visibleCourses.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {selectedStudent.visibleCourses.map(course => (
                        <div key={course.courseId} className="bg-blue-50 border border-blue-100 text-brand-blue text-xs font-bold px-3 py-1 rounded-lg">
                          {course.courseName}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-gray-500 italic">This student has no course limits. All active courses are visible to them.</p>
                  )}
                </div>
              </div>

              {/* Status */}
              <div className="space-y-3">
                <h4 className="text-xs font-extrabold uppercase text-gray-400 flex items-center gap-1.5">
                  <Shield className="w-4 h-4" /> Registration & Account Info
                </h4>
                <div className="bg-white rounded-xl border border-gray-100 p-4 space-y-3">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-500 font-semibold">Account Activated</span>
                    <span className={`font-bold ${selectedStudent.registered ? 'text-emerald-600' : 'text-amber-500'}`}>
                      {selectedStudent.registered ? 'Yes (Student Registered)' : 'No (Pre-registered by Admin)'}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-500 font-semibold">Login Identifier</span>
                    <span className="font-bold text-gray-800">{selectedStudent.phone || 'No phone set'}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-3 border-t border-gray-100">
              <button
                type="button"
                onClick={() => setIsDetailModalOpen(false)}
                className="px-5 py-2.5 bg-gray-100 hover:bg-gray-200 rounded-xl text-sm text-gray-700 font-bold transition-all"
              >
                Close Profile
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageStudents;
