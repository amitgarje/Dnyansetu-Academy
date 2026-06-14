import React, { useEffect, useState } from 'react';
import { ClipboardList, Layers, Calendar, Hash, AlertCircle, Loader2 } from 'lucide-react';
import { studentService } from '../../services/studentService';

const Tests = () => {
  const [batches, setBatches] = useState([]);
  const [selectedBatchId, setSelectedBatchId] = useState('');
  const [tests, setTests] = useState([]);
  const [loadingBatches, setLoadingBatches] = useState(true);
  const [loadingTests, setLoadingTests] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchBatches = async () => {
      try {
        setLoadingBatches(true);
        const data = await studentService.getEnrolledCourses();
        setBatches(data);
        if (data.length > 0) setSelectedBatchId(String(data[0].batchId));
      } catch (err) {
        setError(err.message || 'Failed to load batches.');
      } finally {
        setLoadingBatches(false);
      }
    };
    fetchBatches();
  }, []);

  useEffect(() => {
    if (!selectedBatchId) return;
    const fetchTests = async () => {
      try {
        setLoadingTests(true);
        setError('');
        const data = await studentService.getTestsByBatch(selectedBatchId);
        setTests(data);
      } catch (err) {
        setError(err.message || 'Failed to load tests.');
      } finally {
        setLoadingTests(false);
      }
    };
    fetchTests();
  }, [selectedBatchId]);

  if (loadingBatches) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-10 h-10 animate-spin text-brand-blue" />
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-blue to-blue-700 flex items-center justify-center text-white">
          <ClipboardList className="w-5 h-5" />
        </div>
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900">Tests</h1>
          <p className="text-sm text-gray-500">Assessments scheduled for your batch</p>
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-2 text-red-600 bg-red-50 rounded-xl px-4 py-3 border border-red-100 text-sm">
          <AlertCircle className="w-5 h-5 flex-shrink-0" /> {error}
        </div>
      )}

      {batches.length > 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex flex-col sm:flex-row gap-3 items-start sm:items-center">
          <label className="text-xs font-bold text-gray-500 uppercase whitespace-nowrap">Select Batch</label>
          <select
            value={selectedBatchId}
            onChange={(e) => setSelectedBatchId(e.target.value)}
            className="flex-1 px-3.5 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-brand-blue bg-white"
          >
            {batches.map(b => (
              <option key={b.batchId} value={b.batchId}>{b.batchName} — {b.course?.courseName}</option>
            ))}
          </select>
        </div>
      ) : (
        <div className="py-16 text-center bg-white rounded-2xl border border-gray-100 shadow-sm">
          <Layers className="w-12 h-12 text-gray-200 mx-auto mb-3" />
          <p className="font-bold text-gray-600">Not enrolled in any batch yet.</p>
        </div>
      )}

      {batches.length > 0 && (
        loadingTests ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-brand-blue" />
          </div>
        ) : tests.length === 0 ? (
          <div className="py-16 text-center bg-white rounded-2xl border border-gray-100 shadow-sm">
            <ClipboardList className="w-12 h-12 text-gray-200 mx-auto mb-3" />
            <p className="font-bold text-gray-600">No tests scheduled for this batch yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {tests.map((test) => (
              <div key={test.testId} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex flex-col hover:shadow-md transition-shadow">
                <div className="w-11 h-11 rounded-xl bg-amber-50 flex items-center justify-center mb-3">
                  <ClipboardList className="w-6 h-6 text-amber-500" />
                </div>
                <h3 className="font-extrabold text-gray-900 mb-3">{test.testName}</h3>
                <div className="mt-auto space-y-2 pt-3 border-t border-gray-50 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400 font-semibold flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> Date</span>
                    <span className="font-bold text-gray-700">
                      {test.testDate ? new Date(test.testDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : 'TBD'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400 font-semibold flex items-center gap-1"><Hash className="w-3.5 h-3.5" /> Total Marks</span>
                    <span className="font-bold text-gray-700">{test.totalMarks ?? 'N/A'}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )
      )}
    </div>
  );
};

export default Tests;
