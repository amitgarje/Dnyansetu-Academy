import React, { useEffect, useState } from 'react';
import {
  DollarSign, Search, CheckCircle, XCircle, AlertCircle, Loader2, RefreshCw, Image as ImageIcon, User
} from 'lucide-react';
import { adminService } from '../../services/adminService';

const ManagePayments = () => {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const loadData = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await adminService.getAllPayments();
      setPayments(data);
    } catch (err) {
      setError(err.message || 'Failed to load payments.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleApprove = async (id) => {
    if (!window.confirm('Are you sure you want to approve this payment?')) return;
    try {
      setError('');
      await adminService.approvePayment(id);
      loadData();
    } catch (err) {
      alert(err.message || 'Error approving payment');
    }
  };

  const handleReject = async (id) => {
    if (!window.confirm('Are you sure you want to reject this payment?')) return;
    try {
      setError('');
      await adminService.rejectPayment(id);
      loadData();
    } catch (err) {
      alert(err.message || 'Error rejecting payment');
    }
  };

  const filteredPayments = payments.filter(payment =>
    payment.student?.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    payment.utrNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    payment.course?.courseName?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status) => {
    switch (status) {
      case 'PENDING': return 'bg-amber-100 text-amber-700';
      case 'APPROVED': return 'bg-emerald-100 text-emerald-700';
      case 'REJECTED': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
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
            <DollarSign className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-gray-900">Manage Payments</h1>
            <p className="text-sm text-gray-500">Review and verify student payment submissions</p>
          </div>
        </div>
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
            placeholder="Search student, UTR, course..."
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

      {/* Payments List Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPayments.length === 0 ? (
          <div className="col-span-full py-16 text-center text-gray-400 bg-white rounded-2xl border border-gray-150">
            No payments found.
          </div>
        ) : (
          filteredPayments.map((payment) => (
            <div key={payment.paymentId} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col group hover:shadow-md transition-shadow">
              <div className="p-5 flex-1 flex flex-col space-y-4">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <span className={`inline-flex px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider ${getStatusColor(payment.paymentStatus)}`}>
                      {payment.paymentStatus}
                    </span>
                    <h3 className="text-lg font-extrabold text-brand-blue">₹{payment.amount}</h3>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-500 font-semibold">{payment.paymentDate ? new Date(payment.paymentDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : '-'}</p>
                    <p className="text-xs font-bold text-gray-700 mt-0.5">{payment.paymentMethod}</p>
                  </div>
                </div>

                <div className="space-y-2 pt-3 border-t border-gray-50 text-sm">
                  <div className="flex items-start gap-2">
                    <User className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-bold text-gray-900">{payment.student?.fullName || 'Unknown Student'}</p>
                      <p className="text-xs text-gray-500">{payment.student?.email}</p>
                      <p className="text-xs text-gray-500">{payment.student?.mobileNumber}</p>
                    </div>
                  </div>
                  <div className="pt-2">
                    <p className="text-[10px] font-bold text-gray-400 uppercase">Course</p>
                    <p className="font-semibold text-gray-700 text-xs">{payment.course?.courseName || 'N/A'}</p>
                  </div>
                  <div className="pt-1">
                    <p className="text-[10px] font-bold text-gray-400 uppercase">UTR / Reference No</p>
                    <p className="font-semibold text-gray-700 text-xs font-mono">{payment.utrNumber || 'N/A'}</p>
                  </div>
                </div>

                {payment.screenshotUrl && (
                  <div className="pt-2">
                    <a 
                      href={payment.screenshotUrl.startsWith('http') ? payment.screenshotUrl : `http://localhost:8080${payment.screenshotUrl.startsWith('/') ? '' : '/'}${payment.screenshotUrl}`} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="flex items-center justify-center gap-1.5 w-full py-2 bg-gray-50 hover:bg-gray-100 rounded-xl text-xs font-bold text-gray-600 transition-colors border border-gray-100"
                    >
                      <ImageIcon className="w-4 h-4" /> View Screenshot
                    </a>
                  </div>
                )}

                {payment.paymentStatus === 'PENDING' && (
                  <div className="grid grid-cols-2 gap-2 pt-4 mt-auto border-t border-gray-50">
                    <button
                      onClick={() => handleReject(payment.paymentId)}
                      className="flex items-center justify-center gap-1.5 py-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl text-xs font-bold transition-colors"
                    >
                      <XCircle className="w-4 h-4" /> Reject
                    </button>
                    <button
                      onClick={() => handleApprove(payment.paymentId)}
                      className="flex items-center justify-center gap-1.5 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-600 rounded-xl text-xs font-bold transition-colors"
                    >
                      <CheckCircle className="w-4 h-4" /> Approve
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ManagePayments;
