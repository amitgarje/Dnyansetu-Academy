import React, { useEffect, useState } from 'react';
import {
  Users, Plus, Search, Edit2, Trash2, Eye, Calendar, BookOpen,
  CheckCircle, XCircle, AlertCircle, Loader2, RefreshCw, Layers
} from 'lucide-react';
import { adminService } from '../../services/adminService';

const ManageBatches = () => {
  const [batches, setBatches] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  // Modals status
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedBatch, setSelectedBatch] = useState(null);

  // Form states
  const [formName, setFormName] = useState('');
  const [formCourseId, setFormCourseId] = useState('');
  const [formStartDate, setFormStartDate] = useState('');
  const [formEndDate, setFormEndDate] = useState('');
  const [formStatus, setFormStatus] = useState('UPCOMING');

  const loadData = async () => {
    try {
      setLoading(true);
      setError('');
      const [batchesData, coursesData] = await Promise.all([
        adminService.getAllBatches(),
        adminService.getAllCourses()
      ]);
      setBatches(batchesData);
      setCourses(coursesData);
    } catch (err) {
      setError(err.message || 'Failed to load batches.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const openAddModal = () => {
    setFormName('');
    setFormCourseId('');
    setFormStartDate('');
    setFormEndDate('');
    setFormStatus('UPCOMING');
    setIsAddModalOpen(true);
  };

  const openEditModal = (batch) => {
    setSelectedBatch(batch);
    setFormName(batch.batchName || '');
    setFormCourseId(batch.course?.courseId || '');
    setFormStartDate(batch.startDate || '');
    setFormEndDate(batch.endDate || '');
    setFormStatus(batch.batchStatus || 'UPCOMING');
    setIsEditModalOpen(true);
  };

  const handleAddBatch = async (e) => {
    e.preventDefault();
    if (!formName || !formCourseId) {
      alert('Batch Name and Course are required.');
      return;
    }
    try {
      setError('');
      const batchPayload = {
        batchName: formName,
        course: { courseId: parseInt(formCourseId) },
        startDate: formStartDate || null,
        endDate: formEndDate || null,
        batchStatus: formStatus
      };

      await adminService.createBatch(batchPayload);
      setIsAddModalOpen(false);
      loadData();
    } catch (err) {
      alert(err.message || 'Error creating batch');
    }
  };

  const handleEditBatch = async (e) => {
    e.preventDefault();
    if (!formName || !formCourseId) {
      alert('Batch Name and Course are required.');
      return;
    }
    try {
      setError('');
      const batchPayload = {
        batchName: formName,
        course: { courseId: parseInt(formCourseId) },
        startDate: formStartDate || null,
        endDate: formEndDate || null,
        batchStatus: formStatus
      };

      await adminService.updateBatch(selectedBatch.batchId, batchPayload);
      setIsEditModalOpen(false);
      loadData();
    } catch (err) {
      alert(err.message || 'Error updating batch');
    }
  };

  const handleDeleteBatch = async (id) => {
    if (!window.confirm('Are you sure you want to delete this batch?')) return;
    try {
      setError('');
      await adminService.deleteBatch(id);
      loadData();
    } catch (err) {
      alert(err.message || 'Error deleting batch');
    }
  };

  const filteredBatches = batches.filter(batch =>
    batch.batchName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    batch.course?.courseName?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status) => {
    switch (status) {
      case 'ONGOING': return 'bg-blue-500 text-white';
      case 'UPCOMING': return 'bg-amber-500 text-white';
      case 'COMPLETED': return 'bg-emerald-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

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
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-gray-900">Manage Batches</h1>
            <p className="text-sm text-gray-500">Create, edit, and manage student batches</p>
          </div>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center justify-center gap-2 bg-[#0A2A5E] hover:bg-[#F4A621] text-white px-5 py-2.5 rounded-xl font-bold transition-all shadow-sm text-sm"
        >
          <Plus className="w-4 h-4" /> Add New Batch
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
            placeholder="Search batches..."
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

      {/* Batches List Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredBatches.length === 0 ? (
          <div className="col-span-full py-16 text-center text-gray-400 bg-white rounded-2xl border border-gray-150">
            No batches found. Add a batch to get started!
          </div>
        ) : (
          filteredBatches.map((batch) => (
            <div key={batch.batchId} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col group hover:shadow-md transition-shadow">
              <div className="p-5 flex-1 flex flex-col space-y-4">
                <div className="flex justify-between items-start">
                    <div className="space-y-1 pr-2">
                        <h3 className="text-lg font-extrabold text-gray-900 line-clamp-1">{batch.batchName}</h3>
                        <p className="text-xs text-gray-500 flex items-center gap-1">
                            <BookOpen className="w-3.5 h-3.5" />
                            {batch.course?.courseName || 'Unknown Course'}
                        </p>
                    </div>
                    <span className={`inline-flex px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider shadow-sm ${getStatusColor(batch.batchStatus)}`}>
                        {batch.batchStatus}
                    </span>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2 text-xs border-t border-gray-50">
                  <div className="space-y-0.5">
                    <span className="text-gray-400 font-semibold uppercase text-[9px] tracking-wide block">Start Date</span>
                    <span className="font-bold text-gray-700 flex items-center gap-0.5">
                      <Calendar className="w-3.5 h-3.5 text-gray-400" />
                      {batch.startDate ? new Date(batch.startDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : 'TBD'}
                    </span>
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-gray-400 font-semibold uppercase text-[9px] tracking-wide block">End Date</span>
                    <span className="font-bold text-gray-700 flex items-center gap-0.5">
                      <Calendar className="w-3.5 h-3.5 text-gray-400" />
                      {batch.endDate ? new Date(batch.endDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : 'TBD'}
                    </span>
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-end gap-2 mt-auto">
                  <button
                    onClick={() => openEditModal(batch)}
                    className="flex-1 flex items-center justify-center gap-1 py-2 rounded-xl bg-gray-50 hover:bg-amber-50 text-gray-700 hover:text-amber-700 font-bold border border-gray-100 hover:border-amber-200 transition-colors text-xs"
                  >
                    <Edit2 className="w-3.5 h-3.5" /> Edit
                  </button>
                  <button
                    onClick={() => handleDeleteBatch(batch.batchId)}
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

      {/* ═══════ ADD/EDIT BATCH MODAL ═══════ */}
      {(isAddModalOpen || isEditModalOpen) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-100 p-6 space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-gray-100">
              <h2 className="text-lg font-bold text-gray-900">
                {isAddModalOpen ? 'Add New Batch' : 'Edit Batch Details'}
              </h2>
              <button 
                onClick={() => { setIsAddModalOpen(false); setIsEditModalOpen(false); }} 
                className="text-gray-400 hover:text-gray-600 font-bold"
              >✕</button>
            </div>

            <form onSubmit={isAddModalOpen ? handleAddBatch : handleEditBatch} className="space-y-4 text-left">
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500 uppercase">Batch Name *</label>
                <input
                  type="text"
                  required
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="e.g. Summer Morning Batch 2024"
                  className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-brand-blue"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500 uppercase">Course *</label>
                <select
                  required
                  value={formCourseId}
                  onChange={(e) => setFormCourseId(e.target.value)}
                  className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-brand-blue bg-white"
                >
                  <option value="" disabled>Select a course</option>
                  {courses.map(course => (
                    <option key={course.courseId} value={course.courseId}>
                      {course.courseName}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase">Start Date</label>
                  <input
                    type="date"
                    value={formStartDate}
                    onChange={(e) => setFormStartDate(e.target.value)}
                    className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-brand-blue"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase">End Date</label>
                  <input
                    type="date"
                    value={formEndDate}
                    onChange={(e) => setFormEndDate(e.target.value)}
                    className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-brand-blue"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500 uppercase">Status</label>
                <select
                  value={formStatus}
                  onChange={(e) => setFormStatus(e.target.value)}
                  className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-brand-blue bg-white"
                >
                  <option value="UPCOMING">UPCOMING</option>
                  <option value="ONGOING">ONGOING</option>
                  <option value="COMPLETED">COMPLETED</option>
                </select>
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => { setIsAddModalOpen(false); setIsEditModalOpen(false); }}
                  className="px-4 py-2 border border-gray-200 rounded-xl text-sm text-gray-500 font-bold hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#0A2A5E] hover:bg-[#F4A621] text-white rounded-xl text-sm font-bold shadow-sm"
                >
                  {isAddModalOpen ? 'Create Batch' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageBatches;
