import { api } from './api';

export const lectureService = {
  getByBatchId: (batchId) => api.get(`/lectures/batch/${batchId}`),
  markAsWatched: (lectureId) => api.post(`/lectures/${lectureId}/watch`),
};
