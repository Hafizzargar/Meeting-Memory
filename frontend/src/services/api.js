import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000/api'
});

// For MVP, we will mock the auth token handling since backend has auth mocking fallback
api.interceptors.request.use(config => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const meetingsService = {
  getMeetings: async () => {
    const res = await api.get('/meetings');
    return res.data;
  },
  getMeeting: async (id) => {
    const res = await api.get(`/meetings/${id}`);
    return res.data;
  },
  queryMemory: async (question) => {
    const res = await api.post('/query', { question });
    return res.data;
  },
  updateActionItem: async (meetingId, actionIndex, completed) => {
    const res = await api.patch(`/meetings/${meetingId}/actions/${actionIndex}`, { completed });
    return res.data;
  }
};
