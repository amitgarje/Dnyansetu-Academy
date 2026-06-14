import React, { useEffect, useState } from 'react';
import { UserCircle, Mail, Phone, Save, AlertCircle, CheckCircle, Loader2 } from 'lucide-react';
import { studentService } from '../../services/studentService';
import { authService } from '../../services/authService';

const Profile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Edit form state
  const [formName, setFormName] = useState('');
  const [formPhone, setFormPhone] = useState('');

  const loadProfile = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await studentService.getProfile();
      setProfile(data);
      setFormName(data.fullName || '');
      setFormPhone(data.phone || '');
    } catch (err) {
      setError(err.message || 'Failed to load profile.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadProfile(); }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    if (!formName.trim()) {
      setError('Full name is required.');
      return;
    }
    try {
      setSaving(true);
      setError('');
      setSuccess('');
      const updated = await studentService.updateProfile({ fullName: formName, phone: formPhone });
      setProfile(updated);
      // Update name in localStorage so header updates
      const user = authService.getCurrentUser();
      if (user) {
        localStorage.setItem('user', JSON.stringify({ ...user, fullName: updated.fullName }));
      }
      setSuccess('Profile updated successfully!');
    } catch (err) {
      setError(err.message || 'Failed to update profile.');
    } finally {
      setSaving(false);
    }
  };

  const initials = formName
    .split(' ')
    .filter(Boolean)
    .map(w => w[0].toUpperCase())
    .join('')
    .slice(0, 2);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-10 h-10 animate-spin text-brand-blue" />
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 space-y-6 max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-blue to-blue-700 flex items-center justify-center text-white">
          <UserCircle className="w-5 h-5" />
        </div>
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900">My Profile</h1>
          <p className="text-sm text-gray-500">View and update your account details</p>
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-2 text-red-600 bg-red-50 rounded-xl px-4 py-3 border border-red-100 text-sm">
          <AlertCircle className="w-5 h-5 flex-shrink-0" /> {error}
        </div>
      )}
      {success && (
        <div className="flex items-center gap-2 text-emerald-600 bg-emerald-50 rounded-xl px-4 py-3 border border-emerald-100 text-sm">
          <CheckCircle className="w-5 h-5 flex-shrink-0" /> {success}
        </div>
      )}

      {/* Avatar card */}
      <div className="bg-gradient-to-br from-brand-blue to-blue-700 rounded-2xl p-6 flex items-center gap-5 text-white">
        <div className="w-16 h-16 rounded-full bg-brand-gold flex items-center justify-center text-2xl font-extrabold flex-shrink-0">
          {initials || '?'}
        </div>
        <div>
          <h2 className="text-xl font-extrabold">{profile?.fullName || 'Student'}</h2>
          <p className="text-blue-200 text-sm">{profile?.email}</p>
          <span className={`inline-block mt-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
            profile?.status === 'ACTIVE' ? 'bg-emerald-500' : 'bg-red-500'
          }`}>
            {profile?.status || 'ACTIVE'}
          </span>
        </div>
      </div>

      {/* Read-only info */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 space-y-4">
        <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wide">Account Info</h3>
        <div className="flex items-center gap-3 text-sm">
          <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0">
            <Mail className="w-4 h-4 text-gray-500" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase">Email</p>
            <p className="font-semibold text-gray-800">{profile?.email}</p>
          </div>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0">
            <Phone className="w-4 h-4 text-gray-500" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase">Phone</p>
            <p className="font-semibold text-gray-800">{profile?.phone || 'Not provided'}</p>
          </div>
        </div>
      </div>

      {/* Edit Form */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wide mb-4">Edit Details</h3>
        <form onSubmit={handleSave} className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-500 uppercase">Full Name *</label>
            <input
              type="text"
              required
              value={formName}
              onChange={e => setFormName(e.target.value)}
              className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-brand-blue transition-colors"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-500 uppercase">Phone Number</label>
            <input
              type="text"
              value={formPhone}
              onChange={e => setFormPhone(e.target.value)}
              placeholder="e.g. 9876543210"
              className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-brand-blue transition-colors"
            />
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={saving}
              className="flex items-center gap-2 px-5 py-2.5 bg-[#0A2A5E] hover:bg-[#F4A621] text-white rounded-xl text-sm font-bold shadow-sm transition-colors disabled:opacity-60"
            >
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Profile;
