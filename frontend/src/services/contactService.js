import { api } from './api';

export const contactService = {
  saveMessage: (messageData) => api.post('/contact', messageData),
};
