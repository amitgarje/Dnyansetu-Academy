import React, { useEffect, useState } from 'react';
import { BookOpen, Layers, Calendar, Clock, AlertCircle, Loader2, RefreshCw } from 'lucide-react';
import { studentService } from '../../services/studentService';

const MyCourses = () => {
  const [batches, setBatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadData = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await studentService.getEnrolledCourses();
      setBatches(data);
    } catch (err) {
      setError(err.message || 'Failed to load your courses.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadData(); }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'ONGOING': return 'bg-blue-500 text-white';
      case 'UPCOMING': return 'bg-amber-500 text-white';
      case 'COMPLETED': return 'bg-emerald-500 text-white';
      default: return 'bg-gray-400 text-white';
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
    <div className="p-4 sm:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-blue to-blue-700 flex items-center justify-center text-white">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-gray-900">My Courses</h1>
            <p className="text-sm text-gray-500">Batches you are currently enrolled in</p>
          </div>
        </div>
        <button
          onClick={loadData}
          className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-brand-blue font-semibold border border-gray-100 hover:bg-gray-50 rounded-lg px-3 py-1.5 transition-colors self-start sm:self-auto"
        >
          <RefreshCw className="w-3.5 h-3.5" /> Refresh
        </button>
      </div>

      {error && (
        <div className="flex items-center gap-2 text-red-600 bg-red-50 rounded-xl px-4 py-3 border border-red-100 text-sm">
          <AlertCircle className="w-5 h-5 flex-shrink-0" /> {error}
        </div>
      )}

      {batches.length === 0 ? (
        <div className="py-20 text-center bg-white rounded-2xl border border-gray-100 shadow-sm">
          <BookOpen className="w-12 h-12 text-gray-200 mx-auto mb-3" />
          <h3 className="text-gray-700 font-bold mb-1">No Courses Yet</h3>
          <p className="text-sm text-gray-400">You have not been enrolled in any batch. Contact your admin.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {batches.map((batch) => (
            <div key={batch.batchId} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex flex-col hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
                  <Layers className="w-6 h-6 text-brand-blue" />
                </div>
                <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${getStatusColor(batch.batchStatus)}`}>
                  {batch.batchStatus}
                </span>
              </div>
              <h3 className="text-base font-extrabold text-gray-900 mb-1">{batch.batchName}</h3>
              <p className="text-sm text-gray-500 flex items-center gap-1 mb-4">
                <BookOpen className="w-3.5 h-3.5 flex-shrink-0" />
                {batch.course?.courseName || 'Course'}
              </p>
              <div className="mt-auto grid grid-cols-2 gap-3 pt-3 border-t border-gray-50 text-xs">
                <div>
                  <p className="text-gray-400 uppercase font-bold text-[9px] tracking-wider mb-0.5">Start</p>
                  <p className="font-semibold text-gray-700 flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-gray-400" />
                    {batch.startDate ? new Date(batch.startDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : 'TBD'}
                  </p>
                </div>
                <div>
                  <p className="text-gray-400 uppercase font-bold text-[9px] tracking-wider mb-0.5">End</p>
                  <p className="font-semibold text-gray-700 flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-gray-400" />
                    {batch.endDate ? new Date(batch.endDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : 'TBD'}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyCourses;
