import React, { useEffect, useState, useCallback } from 'react';
import {
  Image, Plus, Edit2, Trash2, ToggleLeft, ToggleRight,
  Loader2, AlertCircle, RefreshCw, Link, Calendar, ArrowUp, ArrowDown
} from 'lucide-react';
import { adminService } from '../../services/adminService';

const emptyForm = {
  title: '', redirectUrl: '', displayOrder: 0, startDate: '', endDate: '', active: true, file: null, previewUrl: ''
};

export default function ManageAdvertisements() {
  const [ads, setAds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const loadAds = useCallback(async () => {
    try {
      setLoading(true); setError('');
      const data = await adminService.getAllAdvertisements();
      setAds(data);
    } catch (e) {
      setError(e.message || 'Failed to load ads');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadAds(); }, [loadAds]);

  const openAdd = () => { setEditTarget(null); setForm(emptyForm); setModalOpen(true); };
  const openEdit = (ad) => {
    setEditTarget(ad);
    setForm({
      title: ad.title || '',
      redirectUrl: ad.redirectUrl || '',
      displayOrder: ad.displayOrder ?? 0,
      startDate: ad.startDate ? new Date(ad.startDate).toISOString().slice(0, 10) : '',
      endDate: ad.endDate ? new Date(ad.endDate).toISOString().slice(0, 10) : '',
      active: ad.active ?? true,
      file: null,
      previewUrl: ad.imageUrl || '',
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.title) { alert('Title is required'); return; }
    if (!editTarget && !form.file) { alert('Please upload a banner image'); return; }
    try {
      setSaving(true);
      const fd = new FormData();
      fd.append('title', form.title);
      if (form.redirectUrl) fd.append('redirectUrl', form.redirectUrl);
      fd.append('displayOrder', form.displayOrder);
      fd.append('active', form.active);
      if (form.startDate) fd.append('startDate', form.startDate);
      if (form.endDate) fd.append('endDate', form.endDate);
      if (form.file) fd.append('file', form.file);

      if (editTarget) {
        await adminService.updateAdvertisement(editTarget.id, fd);
      } else {
        await adminService.createAdvertisement(fd);
      }
      setModalOpen(false);
      loadAds();
    } catch (e) {
      alert(e.message || 'Error saving advertisement');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this advertisement?')) return;
    try {
      await adminService.deleteAdvertisement(id);
      loadAds();
    } catch (e) {
      alert(e.message || 'Error deleting');
    }
  };

  const handleToggle = async (ad) => {
    try {
      const fd = new FormData();
      fd.append('title', ad.title);
      fd.append('active', !ad.active);
      fd.append('displayOrder', ad.displayOrder);
      await adminService.updateAdvertisement(ad.id, fd);
      loadAds();
    } catch (e) {
      alert(e.message || 'Error toggling');
    }
  };

  const handleFileChange = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    setForm(prev => ({ ...prev, file: f, previewUrl: URL.createObjectURL(f) }));
  };

  const getImageSrc = (ad) => {
    if (!ad.imageUrl) return null;
    return ad.imageUrl.startsWith('http') ? ad.imageUrl : `http://localhost:8080${ad.imageUrl}`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-white">
            <Image className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-gray-900">Advertisements</h1>
            <p className="text-sm text-gray-500">Manage banner ads displayed on the website</p>
          </div>
        </div>
        <button
          onClick={openAdd}
          className="flex items-center justify-center gap-2 bg-[#0A2A5E] hover:bg-violet-600 text-white px-5 py-2.5 rounded-xl font-bold transition-all shadow-sm text-sm"
        >
          <Plus className="w-4 h-4" /> Add Advertisement
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Total Ads', value: ads.length, color: 'blue' },
          { label: 'Active', value: ads.filter(a => a.active).length, color: 'green' },
          { label: 'Inactive', value: ads.filter(a => !a.active).length, color: 'red' },
        ].map((s, i) => (
          <div key={i} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 text-center">
            <p className={`text-3xl font-extrabold text-${s.color}-600`}>{s.value}</p>
            <p className="text-xs text-gray-500 font-medium mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="flex justify-end">
        <button onClick={loadAds} className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-blue-600 font-semibold border border-gray-100 hover:bg-gray-50 rounded-lg px-3 py-1.5 transition-colors">
          <RefreshCw className="w-3.5 h-3.5" /> Refresh
        </button>
      </div>

      {error && (
        <div className="flex items-center gap-2 text-red-600 bg-red-50 rounded-xl px-4 py-3 border border-red-100 text-sm">
          <AlertCircle className="w-5 h-5" /> {error}
        </div>
      )}

      {/* Ads Grid */}
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="w-10 h-10 animate-spin text-violet-600" />
        </div>
      ) : ads.length === 0 ? (
        <div className="py-20 text-center bg-white rounded-2xl border border-gray-100">
          <Image className="w-12 h-12 text-gray-200 mx-auto mb-3" />
          <p className="font-bold text-gray-600">No advertisements yet.</p>
          <p className="text-sm text-gray-400 mt-1">Add your first banner ad!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {ads.map(ad => (
            <div key={ad.id} className={`bg-white rounded-2xl border shadow-sm overflow-hidden flex flex-col hover:shadow-md transition-shadow ${ad.active ? 'border-gray-100' : 'border-dashed border-gray-200 opacity-60'}`}>
              {/* Banner Preview */}
              <div className="aspect-[3/1] bg-gray-100 overflow-hidden relative">
                {getImageSrc(ad) ? (
                  <img src={getImageSrc(ad)} alt={ad.title} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-300">
                    <Image className="w-8 h-8" />
                  </div>
                )}
                <span className={`absolute top-2 right-2 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide ${ad.active ? 'bg-green-500 text-white' : 'bg-gray-400 text-white'}`}>
                  {ad.active ? 'Active' : 'Inactive'}
                </span>
              </div>

              <div className="p-4 flex flex-col gap-2 flex-1">
                <h3 className="font-extrabold text-gray-900 text-sm line-clamp-1">{ad.title}</h3>
                {ad.redirectUrl && (
                  <a href={ad.redirectUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-xs text-blue-600 hover:underline truncate">
                    <Link className="w-3 h-3 flex-shrink-0" /> {ad.redirectUrl}
                  </a>
                )}
                <div className="flex gap-3 text-xs text-gray-500">
                  <span className="flex items-center gap-1">
                    <ArrowUp className="w-3 h-3" /> Order: {ad.displayOrder}
                  </span>
                  {ad.endDate && (
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" /> Expires: {new Date(ad.endDate).toLocaleDateString('en-IN')}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2 mt-auto pt-3 border-t border-gray-50">
                  <button onClick={() => handleToggle(ad)} title={ad.active ? 'Deactivate' : 'Activate'}
                    className={`p-2 rounded-xl transition-colors ${ad.active ? 'bg-green-50 text-green-600 hover:bg-green-100' : 'bg-gray-50 text-gray-400 hover:bg-gray-100'}`}>
                    {ad.active ? <ToggleRight className="w-5 h-5" /> : <ToggleLeft className="w-5 h-5" />}
                  </button>
                  <button onClick={() => openEdit(ad)}
                    className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-700 font-bold border border-amber-100 transition-colors text-xs">
                    <Edit2 className="w-3.5 h-3.5" /> Edit
                  </button>
                  <button onClick={() => handleDelete(ad.id)}
                    className="p-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 border border-red-100 transition-colors">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6">
            <div className="flex justify-between items-center pb-3 border-b border-gray-100 mb-4">
              <h2 className="text-lg font-bold text-gray-900">{editTarget ? 'Edit Advertisement' : 'Add Advertisement'}</h2>
              <button onClick={() => setModalOpen(false)} className="text-gray-400 hover:text-gray-600 font-bold text-xl">✕</button>
            </div>
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase block mb-1">Title *</label>
                <input type="text" required value={form.title} onChange={e => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g. Summer Course Offer"
                  className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-violet-400" />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase block mb-1">
                  Banner Image {!editTarget && '*'}
                </label>
                <input type="file" accept="image/*" onChange={handleFileChange}
                  className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-violet-50 file:text-violet-700 hover:file:bg-violet-100" />
                {form.previewUrl && (
                  <img src={form.previewUrl} alt="preview" className="mt-2 rounded-xl max-h-24 object-cover w-full" />
                )}
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase block mb-1">Redirect URL</label>
                <input type="text" value={form.redirectUrl} onChange={e => setForm({ ...form, redirectUrl: e.target.value })}
                  placeholder="https://..."
                  className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-violet-400" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase block mb-1">Display Order</label>
                  <input type="number" min="0" value={form.displayOrder} onChange={e => setForm({ ...form, displayOrder: parseInt(e.target.value) || 0 })}
                    className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-violet-400" />
                </div>
                <div className="flex flex-col justify-end">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={form.active} onChange={e => setForm({ ...form, active: e.target.checked })}
                      className="w-4 h-4 accent-violet-600" />
                    <span className="text-sm font-bold text-gray-700">Active</span>
                  </label>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase block mb-1">Start Date</label>
                  <input type="date" value={form.startDate} onChange={e => setForm({ ...form, startDate: e.target.value })}
                    className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-violet-400" />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase block mb-1">End Date</label>
                  <input type="date" value={form.endDate} onChange={e => setForm({ ...form, endDate: e.target.value })}
                    className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-violet-400" />
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-3 border-t border-gray-100">
                <button type="button" onClick={() => setModalOpen(false)}
                  className="px-4 py-2 border border-gray-200 rounded-xl text-sm text-gray-500 font-bold hover:bg-gray-50">Cancel</button>
                <button type="submit" disabled={saving}
                  className="px-4 py-2 bg-[#0A2A5E] hover:bg-violet-600 text-white rounded-xl text-sm font-bold shadow-sm disabled:opacity-60 flex items-center gap-2">
                  {saving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  {editTarget ? 'Save Changes' : 'Create Ad'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
