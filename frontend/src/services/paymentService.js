import { api } from './api';

export const paymentService = {
  uploadScreenshot: (courseId, amount, paymentMethod, utrNumber, file) => {
    const formData = new FormData();
    formData.append('courseId', courseId);
    formData.append('amount', amount);
    formData.append('paymentMethod', paymentMethod);
    formData.append('utrNumber', utrNumber);
    formData.append('file', file);
    return api.upload('/payments/upload', formData);
  },
  getStatus: () => api.get('/payments/status'),
};
