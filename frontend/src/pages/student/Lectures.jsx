import React, { useEffect, useState } from 'react';
import {
  Video, Layers, Clock, CheckCircle, Play, AlertCircle, Loader2, RefreshCw, X
} from 'lucide-react';
import { studentService } from '../../services/studentService';

const Lectures = () => {
  const [batches, setBatches] = useState([]);
  const [selectedBatchId, setSelectedBatchId] = useState('');
  const [lectures, setLectures] = useState([]);
  const [loadingBatches, setLoadingBatches] = useState(true);
  const [loadingLectures, setLoadingLectures] = useState(false);
  const [error, setError] = useState('');
  const [watchingId, setWatchingId] = useState(null);
  
  // Video Player Modal State
  const [playerVideo, setPlayerVideo] = useState(null);

  const getEmbedUrl = (url) => {
    if (!url) return '';
    if (url.includes('youtube.com/watch?v=')) {
      return url.replace('watch?v=', 'embed/');
    }
    if (url.includes('youtu.be/')) {
      return url.replace('youtu.be/', 'youtube.com/embed/');
    }
    return url.startsWith('http') ? url : `http://localhost:8080${url}`;
  };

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
    const fetchLectures = async () => {
      try {
        setLoadingLectures(true);
        setError('');
        const data = await studentService.getLecturesByBatch(selectedBatchId);
        setLectures(data);
      } catch (err) {
        setError(err.message || 'Failed to load lectures.');
      } finally {
        setLoadingLectures(false);
      }
    };
    fetchLectures();
  }, [selectedBatchId]);

  const handleMarkWatched = async (lectureId) => {
    try {
      setWatchingId(lectureId);
      await studentService.markLectureWatched(lectureId);
      // Refresh lectures list
      const data = await studentService.getLecturesByBatch(selectedBatchId);
      setLectures(data);
    } catch (err) {
      alert(err.message || 'Failed to mark lecture as watched.');
    } finally {
      setWatchingId(null);
    }
  };

  if (loadingBatches) {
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
            <Video className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-gray-900">Lectures</h1>
            <p className="text-sm text-gray-500">Watch video lectures for your batch</p>
          </div>
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-2 text-red-600 bg-red-50 rounded-xl px-4 py-3 border border-red-100 text-sm">
          <AlertCircle className="w-5 h-5 flex-shrink-0" /> {error}
        </div>
      )}

      {/* Batch Selector */}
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
          <p className="text-sm text-gray-400">Contact your admin to get enrolled.</p>
        </div>
      )}

      {/* Lectures List */}
      {batches.length > 0 && (
        loadingLectures ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-brand-blue" />
          </div>
        ) : lectures.length === 0 ? (
          <div className="py-16 text-center bg-white rounded-2xl border border-gray-100 shadow-sm">
            <Video className="w-12 h-12 text-gray-200 mx-auto mb-3" />
            <p className="font-bold text-gray-600">No lectures for this batch yet.</p>
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-gray-50 text-gray-500 font-bold">
                  <tr>
                    <th className="px-6 py-4">#</th>
                    <th className="px-6 py-4">Title</th>
                    <th className="px-6 py-4">Duration</th>
                    <th className="px-6 py-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {lectures.map((lecture) => (
                    <tr key={lecture.lectureId} className="hover:bg-gray-50/50 transition-colors group">
                      <td className="px-6 py-4 text-gray-400 font-bold">{lecture.lectureOrder || '-'}</td>
                      <td className="px-6 py-4">
                        <p className="font-bold text-gray-900">{lecture.lectureTitle}</p>
                      </td>
                      <td className="px-6 py-4">
                        <span className="flex items-center gap-1 text-gray-500">
                          <Clock className="w-3.5 h-3.5 text-gray-400" />
                          {lecture.duration || '-'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                          {lecture.videoUrl && (
                            <button
                              onClick={() => setPlayerVideo(lecture)}
                              className="flex items-center gap-1.5 px-3 py-1.5 bg-brand-blue hover:bg-brand-blue/90 text-white text-xs font-bold rounded-lg transition-colors"
                            >
                              <Play className="w-3.5 h-3.5" /> Play
                            </button>
                          )}
                          <button
                            onClick={() => handleMarkWatched(lecture.lectureId)}
                            disabled={watchingId === lecture.lectureId}
                            className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-bold rounded-lg transition-colors disabled:opacity-50"
                          >
                            {watchingId === lecture.lectureId
                              ? <Loader2 className="w-3.5 h-3.5 animate-spin" />
                              : <CheckCircle className="w-3.5 h-3.5" />}
                            Done
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )
      )}

      {/* Video Player Modal */}
      {playerVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 sm:p-6">
          <div className="w-full max-w-5xl bg-black rounded-2xl overflow-hidden shadow-2xl relative flex flex-col">
            <div className="flex items-center justify-between p-4 bg-gradient-to-b from-black/80 to-transparent absolute top-0 w-full z-10">
              <h3 className="text-white font-bold truncate pr-8">{playerVideo.lectureTitle}</h3>
              <button 
                onClick={() => setPlayerVideo(null)}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-black/50 text-white hover:bg-white/20 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="w-full aspect-video bg-black mt-12 sm:mt-0">
              {playerVideo.videoUrl.includes('youtube') || playerVideo.videoUrl.includes('youtu.be') ? (
                <iframe
                  className="w-full h-full"
                  src={getEmbedUrl(playerVideo.videoUrl)}
                  title={playerVideo.lectureTitle}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              ) : (
                <video 
                  className="w-full h-full" 
                  controls 
                  autoPlay 
                  controlsList="nodownload"
                  src={getEmbedUrl(playerVideo.videoUrl)}
                >
                  Your browser does not support the video tag.
                </video>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Lectures;
