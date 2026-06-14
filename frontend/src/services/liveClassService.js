import { api } from './api';

export const liveClassService = {
  getOngoingLiveClasses: async (batchId) => {
    return await api.get(`/student/live-classes/ongoing/${batchId}`);
  }
};
