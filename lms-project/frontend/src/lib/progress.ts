import { apiClient } from './apiClient';

export const progressApi = {
  getVideoProgress: async (videoId: string) => {
    const response = await apiClient.get(`/progress/videos/${videoId}`);
    return response.data;
  },
  updateVideoProgress: async (
    videoId: string,
    data: { is_completed?: boolean; last_position_seconds: number }
  ) => {
    const response = await apiClient.post(`/progress/videos/${videoId}`, data);
    return response.data;
  },
  getSubjectProgress: async (subjectId: string) => {
    const response = await apiClient.get(`/progress/subjects/${subjectId}`);
    return response.data;
  }
};
