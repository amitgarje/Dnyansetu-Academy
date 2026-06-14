import { api } from './api';

export const studentService = {
  // Profile
  getProfile: () => api.get('/students/profile'),
  updateProfile: (profileData) => api.put('/students/profile', profileData),

  // Enrolled courses (batches)
  getEnrolledCourses: () => api.get('/students/courses'),

  // Progress
  getProgress: () => api.get('/students/progress'),

  // Lectures (by batch)
  getLecturesByBatch: (batchId) => api.get(`/lectures/batch/${batchId}`),
  markLectureWatched: (lectureId) => api.post(`/lectures/${lectureId}/watch`),

  // Notes (by batch)
  getNotesByBatch: (batchId) => api.get(`/notes/batch/${batchId}`),

  // Tests (by batch)
  getTestsByBatch: (batchId) => api.get(`/tests/batch/${batchId}`),

  // Payments
  getPayments: () => api.get('/students/payments'),
  getPaymentStatus: () => api.get('/payments/status'),
  uploadPayment: (formData) => api.upload('/payments/upload', formData),
};
