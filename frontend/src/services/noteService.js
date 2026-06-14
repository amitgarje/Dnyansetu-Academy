import { api } from './api';

export const noteService = {
  getByBatchId: (batchId) => api.get(`/notes/batch/${batchId}`),
};
