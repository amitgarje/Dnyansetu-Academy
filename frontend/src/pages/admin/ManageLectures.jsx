import React, { useEffect, useState } from 'react';
import {
  Video, Plus, Search, Edit2, Trash2, Clock, CheckCircle, AlertCircle, Loader2, RefreshCw, Layers
} from 'lucide-react';
import { adminService } from '../../services/adminService';

const ManageLectures = () => {
  const [lectures, setLectures] = useState([]);
  const [batches, setBatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  // Modals status
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedLecture, setSelectedLecture] = useState(null);

  // Form states
  const [formTitle, setFormTitle] = useState('');
  const [formBatchId, setFormBatchId] = useState('');
  const [formVideoUrl, setFormVideoUrl] = useState('');
  const [formVideoFile, setFormVideoFile] = useState(null);
  const [videoType, setVideoType] = useState('url'); // 'url' | 'file' | 'live'
  const [formLiveUrl, setFormLiveUrl] = useState('');
  const [formDuration, setFormDuration] = useState('');
  const [formOrder, setFormOrder] = useState('');

  const loadData = async () => {
    try {
      setLoading(true);
      setError('');
      const [lecturesData, batchesData] = await Promise.all([
        adminService.getAllLectures(),
        adminService.getAllBatches()
      ]);
      setLectures(lecturesData);
      setBatches(batchesData);
    } catch (err) {
      setError(err.message || 'Failed to load lectures.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const openAddModal = () => {
    setFormTitle('');
    setFormBatchId('');
    setFormVideoUrl('');
    setFormVideoFile(null);
    setVideoType('url');
    setFormLiveUrl('');
    setFormDuration('');
    setFormOrder('');
    setIsAddModalOpen(true);
  };

  const openEditModal = (lecture) => {
    setSelectedLecture(lecture);
    setFormTitle(lecture.lectureTitle || '');
    setFormBatchId(lecture.batch?.batchId || '');
    
    if (lecture.isLive) {
      setVideoType('live');
      setFormLiveUrl(lecture.liveUrl || '');
      setFormVideoUrl('');
    } else if (lecture.videoUrl?.startsWith('/uploads')) {
      setVideoType('file');
      setFormVideoUrl(lecture.videoUrl || '');
      setFormLiveUrl('');
    } else {
      setVideoType('url');
      setFormVideoUrl(lecture.videoUrl || '');
      setFormLiveUrl('');
    }

    setFormVideoFile(null);
    setFormDuration(lecture.duration || '');
    setFormOrder(lecture.lectureOrder || '');
    setIsEditModalOpen(true);
  };

  const handleAddLecture = async (e) => {
    e.preventDefault();
    if (!formTitle || !formBatchId) {
      alert('Lecture Title and Batch are required.');
      return;
    }
    try {
      setError('');
      if (videoType === 'file' && formVideoFile) {
        const fd = new FormData();
        fd.append('lectureTitle', formTitle);
        fd.append('batchId', formBatchId);
        fd.append('duration', formDuration);
        if (formOrder) fd.append('lectureOrder', formOrder);
        fd.append('isLive', 'false');
        fd.append('file', formVideoFile);
        await adminService.createLecture(fd);
      } else {
        const payload = {
          lectureTitle: formTitle,
          batch: { batchId: parseInt(formBatchId) },
          videoUrl: videoType === 'url' ? formVideoUrl : null,
          isLive: videoType === 'live',
          liveUrl: videoType === 'live' ? formLiveUrl : null,
          duration: formDuration,
          lectureOrder: formOrder ? parseInt(formOrder) : null
        };
        await adminService.createLecture(payload);
      }
      setIsAddModalOpen(false);
      loadData();
    } catch (err) {
      alert(err.message || 'Error creating lecture');
    }
  };

  const handleEditLecture = async (e) => {
    e.preventDefault();
    if (!formTitle || !formBatchId) {
      alert('Lecture Title and Batch are required.');
      return;
    }
    try {
      setError('');
      if (videoType === 'file' && formVideoFile) {
        const fd = new FormData();
        fd.append('lectureTitle', formTitle);
        fd.append('batchId', formBatchId);
        fd.append('duration', formDuration);
        if (formOrder) fd.append('lectureOrder', formOrder);
        fd.append('isLive', 'false');
        fd.append('file', formVideoFile);
        await adminService.updateLecture(selectedLecture.lectureId, fd);
      } else {
        const payload = {
          lectureTitle: formTitle,
          batch: { batchId: parseInt(formBatchId) },
          videoUrl: videoType === 'url' ? formVideoUrl : (videoType === 'file' ? selectedLecture.videoUrl : null),
          isLive: videoType === 'live',
          liveUrl: videoType === 'live' ? formLiveUrl : null,
          duration: formDuration,
          lectureOrder: formOrder ? parseInt(formOrder) : null
        };
        await adminService.updateLecture(selectedLecture.lectureId, payload);
      }
      setIsEditModalOpen(false);
      loadData();
    } catch (err) {
      alert(err.message || 'Error updating lecture');
    }
  };

  const handleDeleteLecture = async (id) => {
    if (!window.confirm('Are you sure you want to delete this lecture?')) return;
    try {
      setError('');
      await adminService.deleteLecture(id);
      loadData();
    } catch (err) {
      alert(err.message || 'Error deleting lecture');
    }
  };

  const filteredLectures = lectures.filter(lecture =>
    lecture.lectureTitle?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    lecture.batch?.batchName?.toLowerCase().includes(searchTerm.toLowerCase())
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
            <Video className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-gray-900">Manage Lectures</h1>
            <p className="text-sm text-gray-500">Upload and organize video lectures for batches</p>
          </div>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center justify-center gap-2 bg-[#0A2A5E] hover:bg-[#F4A621] text-white px-5 py-2.5 rounded-xl font-bold transition-all shadow-sm text-sm"
        >
          <Plus className="w-4 h-4" /> Add New Lecture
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
            placeholder="Search lectures or batches..."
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

      {/* Lectures List */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-500 font-bold">
              <tr>
                <th className="px-6 py-4">Lecture Title</th>
                <th className="px-6 py-4">Batch</th>
                <th className="px-6 py-4">Duration</th>
                <th className="px-6 py-4">Order</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredLectures.length === 0 ? (
                <tr>
                  <td colSpan="5" className="px-6 py-12 text-center text-gray-400">
                    No lectures found. Add a lecture to get started!
                  </td>
                </tr>
              ) : (
                filteredLectures.map((lecture) => (
                  <tr key={lecture.lectureId} className="hover:bg-gray-50/50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="font-bold text-gray-900">{lecture.lectureTitle}</div>
                      {lecture.videoUrl && (
                        <a href={lecture.videoUrl} target="_blank" rel="noreferrer" className="text-brand-blue text-xs hover:underline">
                          Watch Video
                        </a>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1.5 text-gray-600">
                        <Layers className="w-3.5 h-3.5 text-gray-400" />
                        {lecture.batch?.batchName || 'Unknown Batch'}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1.5 text-gray-600">
                        <Clock className="w-3.5 h-3.5 text-gray-400" />
                        {lecture.duration || '-'}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-600 font-medium">
                      {lecture.lectureOrder || '-'}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => openEditModal(lecture)}
                          className="p-2 text-gray-400 hover:text-amber-600 hover:bg-amber-50 rounded-xl transition-colors"
                          title="Edit Lecture"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteLecture(lecture.lectureId)}
                          className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                          title="Delete Lecture"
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
                {isAddModalOpen ? 'Add New Lecture' : 'Edit Lecture Details'}
              </h2>
              <button 
                onClick={() => { setIsAddModalOpen(false); setIsEditModalOpen(false); }} 
                className="text-gray-400 hover:text-gray-600 font-bold"
              >✕</button>
            </div>

            <form onSubmit={isAddModalOpen ? handleAddLecture : handleEditLecture} className="space-y-4 text-left">
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500 uppercase">Lecture Title *</label>
                <input
                  type="text"
                  required
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  placeholder="e.g. Introduction to Algebra"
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

              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase block">Lecture Video Source</label>
                <div className="flex gap-2 mb-2">
                  <button
                    type="button"
                    onClick={() => setVideoType('url')}
                    className={`flex-1 py-1.5 text-xs font-bold rounded-lg border transition-colors ${videoType === 'url' ? 'bg-brand-blue text-white border-brand-blue' : 'bg-gray-50 text-gray-600 border-gray-200'}`}
                  >
                    Video URL
                  </button>
                  <button
                    type="button"
                    onClick={() => setVideoType('file')}
                    className={`flex-1 py-1.5 text-xs font-bold rounded-lg border transition-colors ${videoType === 'file' ? 'bg-brand-blue text-white border-brand-blue' : 'bg-gray-50 text-gray-600 border-gray-200'}`}
                  >
                    Upload Video
                  </button>
                  <button
                    type="button"
                    onClick={() => setVideoType('live')}
                    className={`flex-1 py-1.5 text-xs font-bold rounded-lg border transition-colors ${videoType === 'live' ? 'bg-brand-blue text-white border-brand-blue' : 'bg-gray-50 text-gray-600 border-gray-200'}`}
                  >
                    Live Class
                  </button>
                </div>
                {videoType === 'url' && (
                  <input
                    type="text"
                    value={formVideoUrl}
                    onChange={(e) => setFormVideoUrl(e.target.value)}
                    placeholder="https://youtube.com/..."
                    className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-brand-blue"
                  />
                )}
                {videoType === 'file' && (
                  <input
                    type="file"
                    accept="video/*"
                    onChange={(e) => setFormVideoFile(e.target.files[0])}
                    className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-blue-50 file:text-brand-blue hover:file:bg-blue-100"
                  />
                )}
                {videoType === 'live' && (
                  <input
                    type="text"
                    value={formLiveUrl}
                    onChange={(e) => setFormLiveUrl(e.target.value)}
                    placeholder="Live Stream URL (e.g. YouTube Live, Zoom link)"
                    className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-brand-blue"
                  />
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase">Duration</label>
                  <input
                    type="text"
                    value={formDuration}
                    onChange={(e) => setFormDuration(e.target.value)}
                    placeholder="e.g. 45 mins"
                    className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-brand-blue"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase">Order</label>
                  <input
                    type="number"
                    value={formOrder}
                    onChange={(e) => setFormOrder(e.target.value)}
                    placeholder="e.g. 1"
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
                  {isAddModalOpen ? 'Create Lecture' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageLectures;
