import { api } from './api';

export const batchService = {
  getAll: () => api.get('/batches'),
  getById: (id) => api.get(`/batches/${id}`),
  getByCourseId: (courseId) => api.get(`/batches/course/${courseId}`),
};
