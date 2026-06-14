import React, { useEffect, useState, useCallback } from 'react';
import {
  Radio, Plus, Edit2, Trash2, Play, Square, Calendar, Clock,
  Loader2, AlertCircle, RefreshCw, CheckCircle, XCircle, Layers,
  Users, TrendingUp, Video, Filter
} from 'lucide-react';
import { adminService } from '../../services/adminService';

const STATUS_COLORS = {
  SCHEDULED: 'bg-blue-100 text-blue-700 border-blue-200',
  ONGOING:   'bg-green-100 text-green-700 border-green-200 animate-pulse',
  COMPLETED: 'bg-gray-100 text-gray-600 border-gray-200',
  CANCELLED: 'bg-red-100 text-red-600 border-red-200',
};

const STATUS_LABELS = {
  SCHEDULED: 'Scheduled',
  ONGOING:   'Ongoing',
  COMPLETED: 'Completed',
  CANCELLED: 'Cancelled',
};

const emptyForm = {
  title: '', description: '', batchId: '', classDate: '', classTime: '', duration: '', liveUrl: ''
};

export default function ManageLiveClasses() {
  const [classes, setClasses] = useState([]);
  const [batches, setBatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [filterBatch, setFilterBatch] = useState('ALL');

  // Modal
  const [modalOpen, setModalOpen] = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const [classData, batchData] = await Promise.all([
        adminService.getAllLiveClasses(),
        adminService.getAllBatches(),
      ]);
      setClasses(classData);
      setBatches(batchData);
    } catch (e) {
      setError(e.message || 'Failed to load live classes');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadData(); }, [loadData]);

  const openAdd = () => { setEditTarget(null); setForm(emptyForm); setModalOpen(true); };
  const openEdit = (cls) => {
    setEditTarget(cls);
    const d = cls.classDate ? new Date(cls.classDate).toISOString().slice(0, 10) : '';
    const t = cls.classTime || '';
    setForm({
      title: cls.title || '',
      description: cls.description || '',
      batchId: cls.batch?.batchId || '',
      classDate: d,
      classTime: t,
      duration: cls.duration || '',
      liveUrl: cls.liveUrl || '',
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.title || !form.batchId || !form.classDate || !form.classTime) {
      alert('Title, Batch, Date, and Time are required.');
      return;
    }
    try {
      setSaving(true);
      const payload = {
        title: form.title,
        description: form.description,
        classDate: form.classDate,
        classTime: form.classTime,
        duration: form.duration,
        liveUrl: form.liveUrl,
      };
      if (editTarget) {
        await adminService.updateLiveClass(editTarget.liveClassId, form.batchId, payload);
      } else {
        await adminService.createLiveClass(form.batchId, payload);
      }
      setModalOpen(false);
      loadData();
    } catch (e) {
      alert(e.message || 'Error saving live class');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this live class?')) return;
    try {
      await adminService.deleteLiveClass(id);
      loadData();
    } catch (e) {
      alert(e.message || 'Error deleting');
    }
  };

  const handleStatus = async (id, status) => {
    try {
      await adminService.updateLiveClassStatus(id, status);
      loadData();
    } catch (e) {
      alert(e.message || 'Error updating status');
    }
  };

  // Stats
  const total     = classes.length;
  const upcoming  = classes.filter(c => c.status === 'SCHEDULED').length;
  const ongoing   = classes.filter(c => c.status === 'ONGOING').length;
  const completed = classes.filter(c => c.status === 'COMPLETED').length;

  // Filter
  const filtered = classes.filter(c => {
    if (filterStatus !== 'ALL' && c.status !== filterStatus) return false;
    if (filterBatch !== 'ALL' && String(c.batch?.batchId) !== filterBatch) return false;
    return true;
  });

  const stats = [
    { label: 'Total Classes',    value: total,     icon: Video,       color: 'from-blue-500 to-blue-600' },
    { label: 'Upcoming',         value: upcoming,  icon: Calendar,    color: 'from-purple-500 to-purple-600' },
    { label: 'Ongoing',          value: ongoing,   icon: Radio,       color: 'from-green-500 to-green-600' },
    { label: 'Completed',        value: completed, icon: CheckCircle, color: 'from-gray-500 to-gray-600' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500 to-rose-600 flex items-center justify-center text-white">
            <Radio className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-gray-900">Live Classes</h1>
            <p className="text-sm text-gray-500">Schedule, manage, and stream live sessions</p>
          </div>
        </div>
        <button
          onClick={openAdd}
          className="flex items-center justify-center gap-2 bg-[#0A2A5E] hover:bg-red-600 text-white px-5 py-2.5 rounded-xl font-bold transition-all shadow-sm text-sm"
        >
          <Plus className="w-4 h-4" /> Schedule Live Class
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => {
          const Icon = s.icon;
          return (
            <div key={i} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex items-center gap-4">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center text-white`}>
                <Icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-2xl font-extrabold text-gray-900">{s.value}</p>
                <p className="text-xs text-gray-500 font-medium">{s.label}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex flex-wrap gap-3 items-center">
        <Filter className="w-4 h-4 text-gray-400" />
        <select
          value={filterStatus}
          onChange={e => setFilterStatus(e.target.value)}
          className="px-3 py-1.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-400 bg-white"
        >
          <option value="ALL">All Statuses</option>
          <option value="SCHEDULED">Scheduled</option>
          <option value="ONGOING">Ongoing</option>
          <option value="COMPLETED">Completed</option>
          <option value="CANCELLED">Cancelled</option>
        </select>
        <select
          value={filterBatch}
          onChange={e => setFilterBatch(e.target.value)}
          className="px-3 py-1.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-400 bg-white"
        >
          <option value="ALL">All Batches</option>
          {batches.map(b => (
            <option key={b.batchId} value={b.batchId}>{b.batchName}</option>
          ))}
        </select>
        <button onClick={loadData} className="ml-auto flex items-center gap-1.5 text-xs text-gray-500 hover:text-blue-600 font-semibold border border-gray-100 hover:bg-gray-50 rounded-lg px-3 py-1.5 transition-colors">
          <RefreshCw className="w-3.5 h-3.5" /> Refresh
        </button>
      </div>

      {error && (
        <div className="flex items-center gap-2 text-red-600 bg-red-50 rounded-xl px-4 py-3 border border-red-100 text-sm">
          <AlertCircle className="w-5 h-5" /> {error}
        </div>
      )}

      {/* Class List */}
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="w-10 h-10 animate-spin text-blue-600" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="py-20 text-center bg-white rounded-2xl border border-gray-100">
          <Radio className="w-12 h-12 text-gray-200 mx-auto mb-3" />
          <p className="font-bold text-gray-600">No live classes found.</p>
          <p className="text-sm text-gray-400 mt-1">Schedule one to get started!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filtered.map(cls => (
            <div key={cls.liveClassId} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex-1">
                  <h3 className="font-extrabold text-gray-900 text-base">{cls.title}</h3>
                  {cls.description && <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">{cls.description}</p>}
                </div>
                <span className={`text-[10px] font-bold px-2 py-1 rounded-md border uppercase tracking-wide flex-shrink-0 ${STATUS_COLORS[cls.status]}`}>
                  {STATUS_LABELS[cls.status]}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs text-gray-500 mb-4">
                <span className="flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-gray-400" />
                  {cls.batch?.batchName || 'Unknown Batch'}
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-gray-400" />
                  {cls.classDate ? new Date(cls.classDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : '—'}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-gray-400" />
                  {cls.classTime || '—'}
                </span>
                <span className="flex items-center gap-1.5">
                  <Video className="w-3.5 h-3.5 text-gray-400" />
                  {cls.duration || 'Duration not set'}
                </span>
              </div>

              {cls.liveUrl && (
                <div className="mb-3">
                  <a href={cls.liveUrl} target="_blank" rel="noreferrer" className="text-xs text-blue-600 hover:underline truncate block">
                    🔗 {cls.liveUrl}
                  </a>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-2 pt-3 border-t border-gray-50">
                {cls.status === 'SCHEDULED' && (
                  <button
                    onClick={() => handleStatus(cls.liveClassId, 'ONGOING')}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-green-600 hover:bg-green-700 text-white text-xs font-bold rounded-lg transition-colors"
                  >
                    <Play className="w-3.5 h-3.5" /> Start Live
                  </button>
                )}
                {cls.status === 'ONGOING' && (
                  <button
                    onClick={() => handleStatus(cls.liveClassId, 'COMPLETED')}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-700 hover:bg-gray-800 text-white text-xs font-bold rounded-lg transition-colors"
                  >
                    <Square className="w-3.5 h-3.5" /> End Class
                  </button>
                )}
                {cls.status === 'SCHEDULED' && (
                  <button
                    onClick={() => handleStatus(cls.liveClassId, 'CANCELLED')}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-red-50 hover:bg-red-100 text-red-600 text-xs font-bold rounded-lg border border-red-100 transition-colors"
                  >
                    <XCircle className="w-3.5 h-3.5" /> Cancel
                  </button>
                )}
                <button
                  onClick={() => openEdit(cls)}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-700 text-xs font-bold rounded-lg border border-amber-100 transition-colors ml-auto"
                >
                  <Edit2 className="w-3.5 h-3.5" /> Edit
                </button>
                <button
                  onClick={() => handleDelete(cls.liveClassId)}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-red-50 hover:bg-red-100 text-red-600 text-xs font-bold rounded-lg border border-red-100 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-100 p-6">
            <div className="flex justify-between items-center pb-3 border-b border-gray-100 mb-4">
              <h2 className="text-lg font-bold text-gray-900">
                {editTarget ? 'Edit Live Class' : 'Schedule Live Class'}
              </h2>
              <button onClick={() => setModalOpen(false)} className="text-gray-400 hover:text-gray-600 font-bold text-xl">✕</button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase block mb-1">Title *</label>
                <input type="text" required value={form.title} onChange={e => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g. Chapter 5 – Algebra Live"
                  className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-400" />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase block mb-1">Description</label>
                <textarea rows="2" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })}
                  placeholder="Brief description of what will be covered…"
                  className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-400" />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase block mb-1">Batch *</label>
                <select required value={form.batchId} onChange={e => setForm({ ...form, batchId: e.target.value })}
                  className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-400 bg-white">
                  <option value="" disabled>Select a batch</option>
                  {batches.map(b => (
                    <option key={b.batchId} value={b.batchId}>{b.batchName} ({b.course?.courseName})</option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase block mb-1">Date *</label>
                  <input type="date" required value={form.classDate} onChange={e => setForm({ ...form, classDate: e.target.value })}
                    className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-400" />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase block mb-1">Time *</label>
                  <input type="time" required value={form.classTime} onChange={e => setForm({ ...form, classTime: e.target.value })}
                    className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-400" />
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase block mb-1">Duration</label>
                <input type="text" value={form.duration} onChange={e => setForm({ ...form, duration: e.target.value })}
                  placeholder="e.g. 90 minutes"
                  className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-400" />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase block mb-1">Live Stream URL</label>
                <input type="text" value={form.liveUrl} onChange={e => setForm({ ...form, liveUrl: e.target.value })}
                  placeholder="https://youtube.com/live/... or Zoom link"
                  className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-400" />
              </div>
              <div className="flex justify-end gap-3 pt-3 border-t border-gray-100">
                <button type="button" onClick={() => setModalOpen(false)}
                  className="px-4 py-2 border border-gray-200 rounded-xl text-sm text-gray-500 font-bold hover:bg-gray-50">Cancel</button>
                <button type="submit" disabled={saving}
                  className="px-4 py-2 bg-[#0A2A5E] hover:bg-red-600 text-white rounded-xl text-sm font-bold shadow-sm disabled:opacity-60 flex items-center gap-2">
                  {saving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  {editTarget ? 'Save Changes' : 'Schedule Class'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
