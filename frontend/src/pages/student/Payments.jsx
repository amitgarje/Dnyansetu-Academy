import React, { useEffect, useState } from 'react';
import {
  CreditCard, Plus, AlertCircle, Loader2, CheckCircle, XCircle, Clock, Image as ImageIcon, Upload, QrCode, Phone, ShieldCheck
} from 'lucide-react';
import { studentService } from '../../services/studentService';
import { courseService } from '../../services/courseService';

const statusColors = {
  PENDING: 'bg-amber-100 text-amber-700',
  APPROVED: 'bg-emerald-100 text-emerald-700',
  REJECTED: 'bg-red-100 text-red-700',
};

const StatusIcon = ({ status }) => {
  if (status === 'APPROVED') return <CheckCircle className="w-4 h-4 text-emerald-500" />;
  if (status === 'REJECTED') return <XCircle className="w-4 h-4 text-red-500" />;
  return <Clock className="w-4 h-4 text-amber-500" />;
};

const Payments = () => {
  const [payments, setPayments] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  // Form state
  const [formCourseId, setFormCourseId] = useState('');
  const [formAmount, setFormAmount] = useState('');
  const [formMethod, setFormMethod] = useState('UPI');
  const [formUtr, setFormUtr] = useState('');
  const [formFile, setFormFile] = useState(null);

  const loadData = async () => {
    try {
      setLoading(true);
      setError('');
      const [payData, courseData] = await Promise.all([
        studentService.getPaymentStatus(),
        courseService.getAll(),
      ]);
      setPayments(payData);
      setCourses(courseData.filter(c => c.status === 'ACTIVE'));
    } catch (err) {
      setError(err.message || 'Failed to load payments.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadData(); }, []);

  const openModal = () => {
    setFormCourseId('');
    setFormAmount('');
    setFormMethod('UPI');
    setFormUtr('');
    setFormFile(null);
    setFormError('');
    setIsModalOpen(true);
  };

  const handleCourseChange = (courseId) => {
    setFormCourseId(courseId);
    const selected = courses.find(c => String(c.courseId) === String(courseId));
    if (selected && selected.fees) {
      setFormAmount(String(selected.fees));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formCourseId || !formAmount || !formUtr || !formFile) {
      setFormError('All fields including screenshot are required.');
      return;
    }
    try {
      setSubmitting(true);
      setFormError('');
      const fd = new FormData();
      fd.append('courseId', formCourseId);
      fd.append('amount', formAmount);
      fd.append('paymentMethod', formMethod);
      fd.append('utrNumber', formUtr);
      fd.append('file', formFile);
      await studentService.uploadPayment(fd);
      setIsModalOpen(false);
      loadData();
    } catch (err) {
      setFormError(err.message || 'Payment submission failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-10 h-10 animate-spin text-brand-blue" />
      </div>
    );
  }

  // Find if there is any pending payment approval
  const hasPendingPayment = payments.some(p => p.paymentStatus === 'PENDING');

  return (
    <div className="p-4 sm:p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-blue to-blue-700 flex items-center justify-center text-white">
            <CreditCard className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-gray-900">Payments & Enrollment</h1>
            <p className="text-sm text-gray-500">Scan QR, submit transaction details and track approvals</p>
          </div>
        </div>
        <button
          onClick={openModal}
          className="flex items-center justify-center gap-2 bg-[#0A2A5E] hover:bg-[#F4A621] text-white px-5 py-2.5 rounded-xl font-bold transition-all shadow-sm text-sm self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" /> Enroll & Pay
        </button>
      </div>

      {error && (
        <div className="flex items-center gap-2 text-red-600 bg-red-50 rounded-xl px-4 py-3 border border-red-100 text-sm">
          <AlertCircle className="w-5 h-5 flex-shrink-0" /> {error}
        </div>
      )}

      {/* ─── PENDING STATUS / WAITING FOR APPROVAL SCREEN ─── */}
      {hasPendingPayment && (
        <div className="bg-gradient-to-r from-amber-500/10 via-amber-600/5 to-transparent border border-amber-200/80 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center gap-6 shadow-sm">
          <div className="w-16 h-16 rounded-2xl bg-amber-100 flex items-center justify-center text-amber-600 flex-shrink-0 animate-pulse">
            <Clock className="w-8 h-8" />
          </div>
          <div className="space-y-2 text-center md:text-left flex-1">
            <h3 className="text-lg font-bold text-amber-950">Waiting for Admin Approval</h3>
            <p className="text-sm text-amber-800 max-w-2xl leading-relaxed">
              We have received your payment details. The admin is verifying your UTR and payment screenshot. This usually takes 1 to 2 hours. Once approved, your enrolled courses will be activated.
            </p>
            <div className="flex flex-wrap gap-4 pt-2 justify-center md:justify-start">
              <a href="tel:+919876543210" className="inline-flex items-center gap-2 text-xs font-bold text-amber-900 bg-amber-200/50 hover:bg-amber-200 px-4 py-2 rounded-xl border border-amber-300/40 transition-colors">
                <Phone className="w-3.5 h-3.5" /> Call Admin: +91 9876543210
              </a>
              <span className="inline-flex items-center gap-1.5 text-xs text-amber-600 font-semibold px-2 py-1">
                <Loader2 className="w-3 h-3 animate-spin text-amber-600" /> Verifying details...
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Main Grid: Info QR & Payment List */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* UPI QR Code card (Prompt to pay) */}
        <div className="lg:col-span-1 bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex flex-col items-center text-center space-y-4">
          <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-brand-blue">
            <QrCode className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-extrabold text-gray-900">Direct QR Payment</h3>
            <p className="text-xs text-gray-400 mt-1">Scan using any UPI App (GPay, PhonePe, Paytm)</p>
          </div>

          {/* Dummy QR Code Image */}
          <div className="p-3 bg-gray-50 border border-gray-100 rounded-xl relative group">
            <img 
              src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=dnyansetu@ybl%26pn=Dnyansetu%20Academy%26cu=INR" 
              alt="Payment QR Code" 
              className="w-44 h-44 object-contain rounded"
            />
            <div className="absolute inset-0 bg-white/95 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded duration-300 p-2">
              <ShieldCheck className="w-8 h-8 text-emerald-500 mb-1" />
              <p className="text-[10px] font-bold text-gray-800">Dnyansetu Academy</p>
              <p className="text-[9px] text-gray-400 font-mono">dnyansetu@ybl</p>
            </div>
          </div>

          <div className="w-full text-left space-y-2 bg-gray-50 p-4 rounded-xl text-xs border border-gray-100">
            <p className="font-bold text-gray-700">How to enroll:</p>
            <ol className="list-decimal pl-4 space-y-1 text-gray-500 font-medium">
              <li>Choose a course you want to buy</li>
              <li>Scan the QR code and pay the course fee</li>
              <li>Note down the UTR/Transaction Reference number</li>
              <li>Click <strong className="text-brand-blue">"Enroll & Pay"</strong> button, fill the details & upload screenshot</li>
            </ol>
          </div>
        </div>

        {/* Payments table list */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wide">My Payment History</h3>
          
          {payments.length === 0 ? (
            <div className="py-20 text-center bg-white rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center justify-center">
              <CreditCard className="w-12 h-12 text-gray-200 mb-3" />
              <h4 className="text-gray-700 font-bold mb-1">No Payments Found</h4>
              <p className="text-xs text-gray-400 max-w-sm">You haven't submitted any enrollment payments yet. Pay using the QR code and click "Enroll & Pay" to submit.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {payments.map((p) => (
                <div key={p.paymentId} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex flex-col hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-extrabold text-brand-blue">₹{p.amount}</h3>
                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider ${statusColors[p.paymentStatus] || 'bg-gray-100 text-gray-600'}`}>
                      <StatusIcon status={p.paymentStatus} />
                      {p.paymentStatus}
                    </span>
                  </div>
                  <div className="space-y-2 text-xs flex-1">
                    <div className="flex justify-between">
                      <span className="text-gray-400 font-semibold">Course</span>
                      <span className="font-bold text-gray-700 text-right">{p.course?.courseName || 'N/A'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400 font-semibold">Method</span>
                      <span className="font-bold text-gray-700">{p.paymentMethod}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400 font-semibold">UTR / Transaction Ref</span>
                      <span className="font-mono font-bold text-gray-700">{p.utrNumber || 'N/A'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400 font-semibold">Date Submitted</span>
                      <span className="font-bold text-gray-700">
                        {p.paymentDate ? new Date(p.paymentDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : '-'}
                      </span>
                    </div>
                  </div>
                  {p.screenshotUrl && (
                    <a 
                      href={p.screenshotUrl.startsWith('http') ? p.screenshotUrl : `http://localhost:8080${p.screenshotUrl}`} 
                      target="_blank" 
                      rel="noreferrer"
                      className="mt-4 flex items-center justify-center gap-1.5 py-2 bg-gray-50 hover:bg-gray-100 rounded-xl text-xs font-bold text-gray-600 border border-gray-100 transition-colors"
                    >
                      <ImageIcon className="w-4 h-4" /> View Screenshot
                    </a>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

      {/* ─── ENROLL & PAY MODAL ─── */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-100 p-6 space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-gray-100">
              <h2 className="text-lg font-bold text-gray-900">Submit Verification Details</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600 font-bold">✕</button>
            </div>

            {formError && (
              <div className="flex items-center gap-2 text-red-600 bg-red-50 rounded-xl px-4 py-3 border border-red-100 text-sm">
                <AlertCircle className="w-4 h-4 flex-shrink-0" /> {formError}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500 uppercase">Select Course to Enroll *</label>
                <select required value={formCourseId} onChange={e => handleCourseChange(e.target.value)}
                  className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-brand-blue bg-white">
                  <option value="" disabled>Select course</option>
                  {courses.map(c => <option key={c.courseId} value={c.courseId}>{c.courseName} — ₹{c.fees}</option>)}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase">Amount (₹) *</label>
                  <input type="number" required value={formAmount} onChange={e => setFormAmount(e.target.value)}
                    placeholder="e.g. 5000"
                    className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-brand-blue" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase">Payment Method *</label>
                  <select value={formMethod} onChange={e => setFormMethod(e.target.value)}
                    className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-brand-blue bg-white">
                    <option>UPI</option>
                    <option>NEFT</option>
                    <option>IMPS</option>
                    <option>Cash</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500 uppercase">UTR / UPI Transaction ID *</label>
                <input type="text" required value={formUtr} onChange={e => setFormUtr(e.target.value)}
                  placeholder="e.g. 12-digit UTR number"
                  className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-brand-blue" />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500 uppercase">Payment Receipt Screenshot *</label>
                <label className="flex flex-col items-center justify-center gap-2 py-6 border-2 border-dashed border-gray-200 rounded-xl cursor-pointer hover:bg-gray-50 hover:border-brand-blue transition-colors">
                  {formFile ? (
                    <p className="text-sm font-bold text-brand-blue">{formFile.name}</p>
                  ) : (
                    <>
                      <Upload className="w-6 h-6 text-gray-400" />
                      <p className="text-sm text-gray-500">Click to upload screenshot</p>
                      <p className="text-xs text-gray-400">PNG, JPG up to 5MB</p>
                    </>
                  )}
                  <input type="file" accept="image/*" className="hidden" onChange={e => setFormFile(e.target.files[0])} />
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-gray-100">
                <button type="button" onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 border border-gray-200 rounded-xl text-sm text-gray-500 font-bold hover:bg-gray-50">
                  Cancel
                </button>
                <button type="submit" disabled={submitting}
                  className="flex items-center gap-2 px-4 py-2 bg-[#0A2A5E] hover:bg-[#F4A621] text-white rounded-xl text-sm font-bold shadow-sm disabled:opacity-60">
                  {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                  Submit Payment Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Payments;
