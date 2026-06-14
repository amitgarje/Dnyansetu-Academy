import React, { useEffect, useState } from 'react';
import {
  HelpCircle, Plus, Search, Edit2, Trash2, Calendar, Hash, CheckCircle, AlertCircle, Loader2, RefreshCw, Layers
} from 'lucide-react';
import { adminService } from '../../services/adminService';

const ManageTests = () => {
  const [tests, setTests] = useState([]);
  const [batches, setBatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  // Modals status
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedTest, setSelectedTest] = useState(null);

  // Form states
  const [formName, setFormName] = useState('');
  const [formBatchId, setFormBatchId] = useState('');
  const [formTotalMarks, setFormTotalMarks] = useState('');
  const [formTestDate, setFormTestDate] = useState('');

  const loadData = async () => {
    try {
      setLoading(true);
      setError('');
      const [testsData, batchesData] = await Promise.all([
        adminService.getAllTests(),
        adminService.getAllBatches()
      ]);
      setTests(testsData);
      setBatches(batchesData);
    } catch (err) {
      setError(err.message || 'Failed to load tests.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const openAddModal = () => {
    setFormName('');
    setFormBatchId('');
    setFormTotalMarks('');
    setFormTestDate('');
    setIsAddModalOpen(true);
  };

  const openEditModal = (test) => {
    setSelectedTest(test);
    setFormName(test.testName || '');
    setFormBatchId(test.batch?.batchId || '');
    setFormTotalMarks(test.totalMarks || '');
    setFormTestDate(test.testDate || '');
    setIsEditModalOpen(true);
  };

  const handleAddTest = async (e) => {
    e.preventDefault();
    if (!formName || !formBatchId) {
      alert('Test Name and Batch are required.');
      return;
    }
    try {
      setError('');
      const payload = {
        testName: formName,
        batch: { batchId: parseInt(formBatchId) },
        totalMarks: formTotalMarks ? parseInt(formTotalMarks) : null,
        testDate: formTestDate || null
      };

      await adminService.createTest(payload);
      setIsAddModalOpen(false);
      loadData();
    } catch (err) {
      alert(err.message || 'Error creating test');
    }
  };

  const handleEditTest = async (e) => {
    e.preventDefault();
    if (!formName || !formBatchId) {
      alert('Test Name and Batch are required.');
      return;
    }
    try {
      setError('');
      const payload = {
        testName: formName,
        batch: { batchId: parseInt(formBatchId) },
        totalMarks: formTotalMarks ? parseInt(formTotalMarks) : null,
        testDate: formTestDate || null
      };

      await adminService.updateTest(selectedTest.testId, payload);
      setIsEditModalOpen(false);
      loadData();
    } catch (err) {
      alert(err.message || 'Error updating test');
    }
  };

  const handleDeleteTest = async (id) => {
    if (!window.confirm('Are you sure you want to delete this test?')) return;
    try {
      setError('');
      await adminService.deleteTest(id);
      loadData();
    } catch (err) {
      alert(err.message || 'Error deleting test');
    }
  };

  const filteredTests = tests.filter(test =>
    test.testName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    test.batch?.batchName?.toLowerCase().includes(searchTerm.toLowerCase())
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
            <HelpCircle className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-gray-900">Manage Tests</h1>
            <p className="text-sm text-gray-500">Create and manage online assessments for batches</p>
          </div>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center justify-center gap-2 bg-[#0A2A5E] hover:bg-[#F4A621] text-white px-5 py-2.5 rounded-xl font-bold transition-all shadow-sm text-sm"
        >
          <Plus className="w-4 h-4" /> Add New Test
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
            placeholder="Search tests or batches..."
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

      {/* Tests List */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-500 font-bold">
              <tr>
                <th className="px-6 py-4">Test Name</th>
                <th className="px-6 py-4">Batch</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Marks</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredTests.length === 0 ? (
                <tr>
                  <td colSpan="5" className="px-6 py-12 text-center text-gray-400">
                    No tests found. Add a test to get started!
                  </td>
                </tr>
              ) : (
                filteredTests.map((test) => (
                  <tr key={test.testId} className="hover:bg-gray-50/50 transition-colors group">
                    <td className="px-6 py-4 font-bold text-gray-900">
                      {test.testName}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1.5 text-gray-600">
                        <Layers className="w-3.5 h-3.5 text-gray-400" />
                        {test.batch?.batchName || 'Unknown Batch'}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1.5 text-gray-600">
                        <Calendar className="w-3.5 h-3.5 text-gray-400" />
                        {test.testDate ? new Date(test.testDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : '-'}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1.5 text-gray-600">
                        <Hash className="w-3.5 h-3.5 text-gray-400" />
                        {test.totalMarks || '-'}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => openEditModal(test)}
                          className="p-2 text-gray-400 hover:text-amber-600 hover:bg-amber-50 rounded-xl transition-colors"
                          title="Edit Test"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteTest(test.testId)}
                          className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                          title="Delete Test"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ═══════ ADD/EDIT MODAL ═══════ */}
      {(isAddModalOpen || isEditModalOpen) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-100 p-6 space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-gray-100">
              <h2 className="text-lg font-bold text-gray-900">
                {isAddModalOpen ? 'Add New Test' : 'Edit Test Details'}
              </h2>
              <button 
                onClick={() => { setIsAddModalOpen(false); setIsEditModalOpen(false); }} 
                className="text-gray-400 hover:text-gray-600 font-bold"
              >✕</button>
            </div>

            <form onSubmit={isAddModalOpen ? handleAddTest : handleEditTest} className="space-y-4 text-left">
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500 uppercase">Test Name *</label>
                <input
                  type="text"
                  required
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="e.g. Midterm Assessment"
                  className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-brand-blue"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500 uppercase">Batch *</label>
                <select
                  required
                  value={formBatchId}
                  onChange={(e) => setFormBatchId(e.target.value)}
                  className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-brand-blue bg-white"
                >
                  <option value="" disabled>Select a batch</option>
                  {batches.map(batch => (
                    <option key={batch.batchId} value={batch.batchId}>
                      {batch.batchName} ({batch.course?.courseName})
                    </option>
                  ))}
                </select>
                {batches.length === 0 && (
                   <p className="text-xs text-amber-600 mt-1">No batches available. Please create a batch first.</p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase">Test Date</label>
                  <input
                    type="date"
                    value={formTestDate}
                    onChange={(e) => setFormTestDate(e.target.value)}
                    className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-brand-blue"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase">Total Marks</label>
                  <input
                    type="number"
                    value={formTotalMarks}
                    onChange={(e) => setFormTotalMarks(e.target.value)}
                    placeholder="e.g. 100"
                    className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-brand-blue"
                  />
                </div>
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
                  {isAddModalOpen ? 'Create Test' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageTests;
