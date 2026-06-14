import React, { useEffect, useState } from 'react';
import { FileText, Layers, Download, AlertCircle, Loader2 } from 'lucide-react';
import { studentService } from '../../services/studentService';

const Notes = () => {
  const [batches, setBatches] = useState([]);
  const [selectedBatchId, setSelectedBatchId] = useState('');
  const [notes, setNotes] = useState([]);
  const [loadingBatches, setLoadingBatches] = useState(true);
  const [loadingNotes, setLoadingNotes] = useState(false);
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
    const fetchNotes = async () => {
      try {
        setLoadingNotes(true);
        setError('');
        const data = await studentService.getNotesByBatch(selectedBatchId);
        setNotes(data);
      } catch (err) {
        setError(err.message || 'Failed to load notes.');
      } finally {
        setLoadingNotes(false);
      }
    };
    fetchNotes();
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
          <FileText className="w-5 h-5" />
        </div>
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900">Notes</h1>
          <p className="text-sm text-gray-500">Download study materials for your batch</p>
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
        loadingNotes ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-brand-blue" />
          </div>
        ) : notes.length === 0 ? (
          <div className="py-16 text-center bg-white rounded-2xl border border-gray-100 shadow-sm">
            <FileText className="w-12 h-12 text-gray-200 mx-auto mb-3" />
            <p className="font-bold text-gray-600">No notes for this batch yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {notes.map((note) => (
              <div key={note.noteId} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex items-center gap-4 hover:shadow-md transition-shadow">
                <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
                  <FileText className="w-6 h-6 text-brand-blue" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-gray-900 truncate">{note.title}</p>
                  <p className="text-xs text-gray-400 mt-0.5">
                    {note.uploadedAt ? new Date(note.uploadedAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : 'No date'}
                  </p>
                </div>
                {note.pdfUrl && (
                  <a
                    href={note.pdfUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-brand-blue hover:bg-brand-blue/90 text-white text-xs font-bold rounded-lg transition-colors flex-shrink-0"
                  >
                    <Download className="w-3.5 h-3.5" /> View
                  </a>
                )}
              </div>
            ))}
          </div>
        )
      )}
    </div>
  );
};

export default Notes;
