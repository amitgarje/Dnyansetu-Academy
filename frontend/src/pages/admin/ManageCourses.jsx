import React, { useEffect, useState } from 'react';
import {
  BookOpen, Plus, Search, Edit2, Trash2, Eye, Calendar, DollarSign,
  Clock, CheckCircle, XCircle, AlertCircle, Loader2, RefreshCw
} from 'lucide-react';
import { adminService } from '../../services/adminService';

const ManageCourses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  // Modals status
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);

  // Form states
  const [formName, setFormName] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [formDuration, setFormDuration] = useState('');
  const [formFees, setFormFees] = useState('');
  const [formThumbnail, setFormThumbnail] = useState('');
  const [formThumbnailFile, setFormThumbnailFile] = useState(null);
  const [thumbnailType, setThumbnailType] = useState('url'); // 'url' | 'file'
  const [formStatus, setFormStatus] = useState('ACTIVE');
  const [formDeadline, setFormDeadline] = useState('');

  const loadCourses = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await adminService.getAllCourses();
      setCourses(data);
    } catch (err) {
      setError(err.message || 'Failed to load courses.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCourses();
  }, []);

  const openAddModal = () => {
    setFormName('');
    setFormDescription('');
    setFormDuration('');
    setFormFees('');
    setFormThumbnail('');
    setFormThumbnailFile(null);
    setThumbnailType('url');
    setFormStatus('ACTIVE');
    setFormDeadline('');
    setIsAddModalOpen(true);
  };

  const openEditModal = (course) => {
    setSelectedCourse(course);
    setFormName(course.courseName || '');
    setFormDescription(course.description || '');
    setFormDuration(course.duration || '');
    setFormFees(course.fees || '');
    setFormThumbnail(course.thumbnail || '');
    setFormThumbnailFile(null);
    setThumbnailType(course.thumbnail?.startsWith('/uploads') ? 'file' : 'url');
    setFormStatus(course.status || 'ACTIVE');
    setFormDeadline(course.deadline || '');
    setIsEditModalOpen(true);
  };

  const handleAddCourse = async (e) => {
    e.preventDefault();
    if (!formName || !formFees) {
      alert('Course Name and Fees are required.');
      return;
    }
    try {
      setError('');
      if (thumbnailType === 'file' && formThumbnailFile) {
        const fd = new FormData();
        fd.append('courseName', formName);
        fd.append('description', formDescription);
        fd.append('duration', formDuration);
        fd.append('fees', formFees);
        fd.append('status', formStatus);
        if (formDeadline) fd.append('deadline', formDeadline);
        fd.append('file', formThumbnailFile);
        await adminService.createCourse(fd);
      } else {
        const coursePayload = {
          courseName: formName,
          description: formDescription,
          duration: formDuration,
          fees: parseFloat(formFees),
          thumbnail: formThumbnail || 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&q=80&w=400',
          status: formStatus,
          deadline: formDeadline || null
        };
        await adminService.createCourse(coursePayload);
      }
      setIsAddModalOpen(false);
      loadCourses();
    } catch (err) {
      alert(err.message || 'Error creating course');
    }
  };

  const handleEditCourse = async (e) => {
    e.preventDefault();
    if (!formName || !formFees) {
      alert('Course Name and Fees are required.');
      return;
    }
    try {
      setError('');
      if (thumbnailType === 'file' && formThumbnailFile) {
        const fd = new FormData();
        fd.append('courseName', formName);
        fd.append('description', formDescription);
        fd.append('duration', formDuration);
        fd.append('fees', formFees);
        fd.append('status', formStatus);
        if (formDeadline) fd.append('deadline', formDeadline);
        fd.append('file', formThumbnailFile);
        await adminService.updateCourse(selectedCourse.courseId, fd);
      } else {
        const coursePayload = {
          courseName: formName,
          description: formDescription,
          duration: formDuration,
          fees: parseFloat(formFees),
          thumbnail: formThumbnail,
          status: formStatus,
          deadline: formDeadline || null
        };
        await adminService.updateCourse(selectedCourse.courseId, coursePayload);
      }
      setIsEditModalOpen(false);
      loadCourses();
    } catch (err) {
      alert(err.message || 'Error updating course');
    }
  };

  const handleDeleteCourse = async (id) => {
    if (!window.confirm('Are you sure you want to delete this course? All associated batches will remain, but the course listing will be deleted.')) return;
    try {
      setError('');
      await adminService.deleteCourse(id);
      loadCourses();
    } catch (err) {
      alert(err.message || 'Error deleting course');
    }
  };

  const filteredCourses = courses.filter(course =>
    course.courseName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.description?.toLowerCase().includes(searchTerm.toLowerCase())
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
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-gray-900">Manage Courses</h1>
            <p className="text-sm text-gray-500">Create, edit, and select deadlines for Dnyansetu courses</p>
          </div>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center justify-center gap-2 bg-[#0A2A5E] hover:bg-[#F4A621] text-white px-5 py-2.5 rounded-xl font-bold transition-all shadow-sm text-sm"
        >
          <Plus className="w-4 h-4" /> Add New Course
        </button>
      </div>

      {error && (
        <div className="flex items-center gap-2 text-red-600 bg-red-50 rounded-xl px-4 py-3 border border-red-100 text-sm">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          {error}
        </div>
      )}

      {/* Search & Actions */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search courses..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-brand-blue transition-colors"
          />
        </div>

        <button
          onClick={loadCourses}
          className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-brand-blue font-semibold border border-gray-100 hover:bg-gray-50 rounded-lg px-3 py-1.5 transition-colors"
        >
          <RefreshCw className="w-3.5 h-3.5" /> Refresh List
        </button>
      </div>

      {/* Courses List Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.length === 0 ? (
          <div className="col-span-full py-16 text-center text-gray-400 bg-white rounded-2xl border border-gray-150">
            No courses found. Add a course to get started!
          </div>
        ) : (
          filteredCourses.map((course) => (
            <div key={course.courseId} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col group hover:shadow-md transition-shadow">
              {/* Thumbnail */}
              <div className="relative aspect-video bg-gray-100 overflow-hidden">
                <img
                  src={
                    course.thumbnail
                      ? (course.thumbnail.startsWith('http') ? course.thumbnail : `http://localhost:8080${course.thumbnail}`)
                      : 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&q=80&w=400'
                  }
                  alt={course.courseName}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className={`absolute top-3 right-3 inline-flex px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider ${
                  course.status === 'ACTIVE' ? 'bg-emerald-500 text-white shadow-sm' : 'bg-red-500 text-white shadow-sm'
                }`}>
                  {course.status}
                </span>
              </div>

              {/* Content */}
              <div className="p-5 flex-1 flex flex-col space-y-4">
                <div className="space-y-1">
                  <h3 className="text-lg font-extrabold text-gray-900 line-clamp-1">{course.courseName}</h3>
                  <p className="text-xs text-gray-500 line-clamp-2">{course.description || 'No description provided.'}</p>
                </div>

                <div className="grid grid-cols-3 gap-2 pt-2 text-xs border-t border-gray-50">
                  <div className="space-y-0.5">
                    <span className="text-gray-400 font-semibold uppercase text-[9px] tracking-wide block">Fees</span>
                    <span className="font-extrabold text-brand-blue flex items-center gap-0.5 text-sm">
                      ₹{course.fees ?? '0'}
                    </span>
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-gray-400 font-semibold uppercase text-[9px] tracking-wide block">Duration</span>
                    <span className="font-bold text-gray-700 flex items-center gap-0.5">
                      <Clock className="w-3.5 h-3.5 text-gray-400" /> {course.duration || 'N/A'}
                    </span>
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-gray-400 font-semibold uppercase text-[9px] tracking-wide block">Deadline</span>
                    <span className="font-bold text-gray-700 flex items-center gap-0.5">
                      <Calendar className="w-3.5 h-3.5 text-gray-400" />
                      {course.deadline ? new Date(course.deadline).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }) : 'None'}
                    </span>
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-end gap-2 mt-auto">
                  <button
                    onClick={() => openEditModal(course)}
                    className="flex-1 flex items-center justify-center gap-1 py-2 rounded-xl bg-gray-50 hover:bg-amber-50 text-gray-700 hover:text-amber-700 font-bold border border-gray-100 hover:border-amber-200 transition-colors text-xs"
                  >
                    <Edit2 className="w-3.5 h-3.5" /> Edit
                  </button>
                  <button
                    onClick={() => handleDeleteCourse(course.courseId)}
                    className="p-2 rounded-xl bg-gray-50 hover:bg-red-50 text-gray-400 hover:text-red-600 border border-gray-100 hover:border-red-200 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* ═══════ ADD COURSE MODAL ═══════ */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-100 p-6 space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-gray-100">
              <h2 className="text-lg font-bold text-gray-900">Add New Course</h2>
              <button onClick={() => setIsAddModalOpen(false)} className="text-gray-400 hover:text-gray-600 font-bold">✕</button>
            </div>

            <form onSubmit={handleAddCourse} className="space-y-4 text-left">
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500 uppercase">Course Name *</label>
                <input
                  type="text"
                  required
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="e.g. Maharashtra Board Class 10 Mathematics"
                  className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-brand-blue"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500 uppercase">Description</label>
                <textarea
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  placeholder="Describe the course syllabus, timing, and outline..."
                  rows="3"
                  className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-brand-blue"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase">Fees (₹) *</label>
                  <input
                    type="number"
                    required
                    value={formFees}
                    onChange={(e) => setFormFees(e.target.value)}
                    placeholder="fees amount"
                    className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-brand-blue"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase">Duration</label>
                  <input
                    type="text"
                    value={formDuration}
                    onChange={(e) => setFormDuration(e.target.value)}
                    placeholder="e.g. 6 Months"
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
                  <label className="text-xs font-bold text-gray-500 uppercase">Course Deadline / Validity</label>
                  <input
                    type="date"
                    value={formDeadline}
                    onChange={(e) => setFormDeadline(e.target.value)}
                    className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-brand-blue"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase block">Course Thumbnail</label>
                <div className="flex gap-2 mb-2">
                  <button
                    type="button"
                    onClick={() => setThumbnailType('url')}
                    className={`flex-1 py-1.5 text-xs font-bold rounded-lg border transition-colors ${thumbnailType === 'url' ? 'bg-brand-blue text-white border-brand-blue' : 'bg-gray-50 text-gray-600 border-gray-200'}`}
                  >
                    Image URL
                  </button>
                  <button
                    type="button"
                    onClick={() => setThumbnailType('file')}
                    className={`flex-1 py-1.5 text-xs font-bold rounded-lg border transition-colors ${thumbnailType === 'file' ? 'bg-brand-blue text-white border-brand-blue' : 'bg-gray-50 text-gray-600 border-gray-200'}`}
                  >
                    Upload from Device
                  </button>
                </div>
                {thumbnailType === 'url' ? (
                  <input
                    type="text"
                    value={formThumbnail}
                    onChange={(e) => setFormThumbnail(e.target.value)}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-brand-blue"
                  />
                ) : (
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setFormThumbnailFile(e.target.files[0])}
                    className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-blue-50 file:text-brand-blue hover:file:bg-blue-100"
                  />
                )}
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
                  Create Course
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ═══════ EDIT COURSE MODAL ═══════ */}
      {isEditModalOpen && selectedCourse && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-100 p-6 space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-gray-100">
              <h2 className="text-lg font-bold text-gray-900">Edit Course Details</h2>
              <button onClick={() => setIsEditModalOpen(false)} className="text-gray-400 hover:text-gray-600 font-bold">✕</button>
            </div>

            <form onSubmit={handleEditCourse} className="space-y-4 text-left">
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500 uppercase">Course Name *</label>
                <input
                  type="text"
                  required
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-brand-blue"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500 uppercase">Description</label>
                <textarea
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  rows="3"
                  className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-brand-blue"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase">Fees (₹) *</label>
                  <input
                    type="number"
                    required
                    value={formFees}
                    onChange={(e) => setFormFees(e.target.value)}
                    className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-brand-blue"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase">Duration</label>
                  <input
                    type="text"
                    value={formDuration}
                    onChange={(e) => setFormDuration(e.target.value)}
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
                  <label className="text-xs font-bold text-gray-500 uppercase">Course Deadline / Validity</label>
                  <input
                    type="date"
                    value={formDeadline}
                    onChange={(e) => setFormDeadline(e.target.value)}
                    className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-brand-blue"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase block">Course Thumbnail</label>
                <div className="flex gap-2 mb-2">
                  <button
                    type="button"
                    onClick={() => setThumbnailType('url')}
                    className={`flex-1 py-1.5 text-xs font-bold rounded-lg border transition-colors ${thumbnailType === 'url' ? 'bg-brand-blue text-white border-brand-blue' : 'bg-gray-50 text-gray-600 border-gray-200'}`}
                  >
                    Image URL
                  </button>
                  <button
                    type="button"
                    onClick={() => setThumbnailType('file')}
                    className={`flex-1 py-1.5 text-xs font-bold rounded-lg border transition-colors ${thumbnailType === 'file' ? 'bg-brand-blue text-white border-brand-blue' : 'bg-gray-50 text-gray-600 border-gray-200'}`}
                  >
                    Upload from Device
                  </button>
                </div>
                {thumbnailType === 'url' ? (
                  <input
                    type="text"
                    value={formThumbnail}
                    onChange={(e) => setFormThumbnail(e.target.value)}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-brand-blue"
                  />
                ) : (
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setFormThumbnailFile(e.target.files[0])}
                    className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-blue-50 file:text-brand-blue hover:file:bg-blue-100"
                  />
                )}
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
    </div>
  );
};

export default ManageCourses;
