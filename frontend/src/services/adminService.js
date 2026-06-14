import { api } from './api';

export const adminService = {
  getStats: () => api.get('/admin/stats'),

  // Students CRUD
  getAllStudents: () => api.get('/admin/students'),
  getStudentById: (id) => api.get(`/admin/students/${id}`),
  createStudent: (student) => api.post('/admin/students', student),
  updateStudent: (id, student) => api.put(`/admin/students/${id}`, student),
  deleteStudent: (id) => api.delete(`/admin/students/${id}`),
  enrollStudent: (studentId, batchId) => api.post(`/admin/enroll?studentId=${studentId}&batchId=${batchId}`),

  // Courses CRUD
  getAllCourses: () => api.get('/admin/courses'),
  createCourse: (course) => {
    if (course instanceof FormData) {
      return api.upload('/admin/courses/upload', course);
    }
    return api.post('/admin/courses', course);
  },
  updateCourse: (id, course) => {
    if (course instanceof FormData) {
      return api.upload(`/admin/courses/${id}/upload`, course);
    }
    return api.put(`/admin/courses/${id}`, course);
  },
  deleteCourse: (id) => api.delete(`/admin/courses/${id}`),

  // Batches CRUD
  getAllBatches: () => api.get('/admin/batches'),
  createBatch: (batch) => api.post('/admin/batches', batch),
  updateBatch: (id, batch) => api.put(`/admin/batches/${id}`, batch),
  deleteBatch: (id) => api.delete(`/admin/batches/${id}`),

  // Lectures CRUD
  getAllLectures: () => api.get('/admin/lectures'),
  createLecture: (lecture) => {
    if (lecture instanceof FormData) {
      return api.upload('/admin/lectures/upload', lecture);
    }
    return api.post('/admin/lectures', lecture);
  },
  updateLecture: (id, lecture) => {
    if (lecture instanceof FormData) {
      return api.upload(`/admin/lectures/${id}/upload`, lecture);
    }
    return api.put(`/admin/lectures/${id}`, lecture);
  },
  deleteLecture: (id) => api.delete(`/admin/lectures/${id}`),

  // Notes CRUD
  getAllNotes: () => api.get('/admin/notes'),
  createNote: (note) => api.post('/admin/notes', note),
  updateNote: (id, note) => api.put(`/admin/notes/${id}`, note),
  deleteNote: (id) => api.delete(`/admin/notes/${id}`),

  // Tests CRUD
  getAllTests: () => api.get('/admin/tests'),
  createTest: (test) => api.post('/admin/tests', test),
  updateTest: (id, test) => api.put(`/admin/tests/${id}`, test),
  deleteTest: (id) => api.delete(`/admin/tests/${id}`),

  // Questions CRUD
  createQuestion: (question) => api.post('/admin/questions', question),
  updateQuestion: (id, question) => api.put(`/admin/questions/${id}`, question),
  deleteQuestion: (id) => api.delete(`/admin/questions/${id}`),

  // Payments CRUD
  getAllPayments: () => api.get('/admin/payments'),
  approvePayment: (paymentId) => api.post(`/admin/payments/${paymentId}/approve`),
  rejectPayment: (paymentId) => api.post(`/admin/payments/${paymentId}/reject`),

  // Contact Messages
  getContactMessages: () => api.get('/admin/contact-messages'),

  // Advertisements
  getAllAdvertisements: () => api.get('/admin/advertisements'),
  createAdvertisement: (adData) => api.upload('/admin/advertisements', adData),
  updateAdvertisement: (id, adData) => api.upload(`/admin/advertisements/${id}`, adData, 'PUT'),
  deleteAdvertisement: (id) => api.delete(`/admin/advertisements/${id}`),

  // Live Classes
  getAllLiveClasses: () => api.get('/admin/live-classes'),
  getLiveClassesByBatch: (batchId) => api.get(`/admin/live-classes/batch/${batchId}`),
  createLiveClass: (batchId, data) => api.post(`/admin/live-classes?batchId=${batchId}`, data),
  updateLiveClass: (id, batchId, data) => api.put(`/admin/live-classes/${id}?batchId=${batchId}`, data),
  updateLiveClassStatus: (id, status) => api.patch(`/admin/live-classes/${id}/status`, { status }),
  deleteLiveClass: (id) => api.delete(`/admin/live-classes/${id}`),
};
