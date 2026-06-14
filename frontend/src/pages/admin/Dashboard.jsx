import React, { useEffect, useState } from 'react';
import {
  Users, BookOpen, Layers, Video, FileText,
  ClipboardList, CreditCard, MessageSquare, TrendingUp, Loader2, AlertCircle
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { adminService } from '../../services/adminService';

const StatCard = ({ icon: Icon, label, value, color, to }) => {
  const colors = {
    blue: 'bg-blue-50 text-blue-600',
    green: 'bg-emerald-50 text-emerald-600',
    purple: 'bg-purple-50 text-purple-600',
    amber: 'bg-amber-50 text-amber-600',
    red: 'bg-red-50 text-red-600',
    indigo: 'bg-indigo-50 text-indigo-600',
    teal: 'bg-teal-50 text-teal-600',
    orange: 'bg-orange-50 text-orange-600',
  };
  const CardContent = (
    <div className={`bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex items-center gap-4 transition-all hover:shadow-md ${to ? 'hover:-translate-y-1 cursor-pointer ring-1 ring-transparent hover:ring-brand-blue/20' : ''}`}>
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${colors[color] || colors.blue}`}>
        <Icon className="w-6 h-6" />
      </div>
      <div>
        <p className="text-2xl font-extrabold text-gray-900">{value ?? '—'}</p>
        <p className="text-xs text-gray-500 font-medium">{label}</p>
      </div>
    </div>
  );

  if (to) {
    return <Link to={to} className="block">{CardContent}</Link>;
  }
  return CardContent;
};

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    adminService.getStats()
      .then(data => setStats(data))
      .catch(err => setError(err.message || 'Failed to load statistics.'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-10 h-10 animate-spin text-brand-blue" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center gap-2 text-red-600 bg-red-50 rounded-xl px-4 py-3 border border-red-100">
        <AlertCircle className="w-5 h-5 flex-shrink-0" />
        {error}
      </div>
    );
  }

  const statCards = [
    { icon: Users, label: 'Total Students', value: stats?.totalStudents, color: 'blue', to: '/admin/students' },
    { icon: BookOpen, label: 'Total Courses', value: stats?.totalCourses, color: 'green', to: '/admin/courses' },
    { icon: Layers, label: 'Total Batches', value: stats?.totalBatches, color: 'purple', to: '/admin/batches' },
    { icon: Video, label: 'Total Lectures', value: stats?.totalLectures, color: 'indigo', to: '/admin/lectures' },
    { icon: FileText, label: 'Total Notes', value: stats?.totalNotes, color: 'amber', to: '/admin/notes' },
    { icon: ClipboardList, label: 'Total Tests', value: stats?.totalTests, color: 'teal', to: '/admin/tests' },
    { icon: CreditCard, label: 'Total Payments', value: stats?.totalPayments, color: 'orange', to: '/admin/payments' },
    { icon: MessageSquare, label: 'Contact Messages', value: stats?.totalContactMessages, color: 'red', to: '/admin/messages' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-blue to-blue-700 flex items-center justify-center">
          <TrendingUp className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900">Admin Dashboard</h1>
          <p className="text-sm text-gray-500">Overview of Dnyansetu Academy platform</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card, i) => (
          <StatCard key={i} {...card} />
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-gradient-to-r from-brand-blue to-blue-700 rounded-2xl p-6 text-white">
        <h2 className="text-lg font-bold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: 'Add Student', href: '/admin/students' },
            { label: 'Add Course', href: '/admin/courses' },
            { label: 'Manage Payments', href: '/admin/payments' },
            { label: 'View Messages', href: '/admin/messages' },
          ].map((action, i) => (
            <Link
              key={i}
              to={action.href}
              className="bg-white/15 hover:bg-white/25 backdrop-blur-sm rounded-xl px-4 py-3 text-sm font-semibold text-center transition-all border border-white/10"
            >
              {action.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
