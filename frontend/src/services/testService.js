import { api } from './api';

export const testService = {
  getByBatchId: (batchId) => api.get(`/tests/batch/${batchId}`),
  getQuestions: (testId) => api.get(`/tests/${testId}/questions`),
  submit: (testId, answers) => api.post(`/tests/${testId}/submit`, { answers }),
  getHistory: () => api.get('/tests/history'),
};
