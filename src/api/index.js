import api from './axiosInstance';

// ── Auth ──────────────────────────────────────────────────────────
export const authApi = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
};

// ── Quizzes ───────────────────────────────────────────────────────
export const quizApi = {
  getAll: () => api.get('/quizzes'),
  getById: (id) => api.get(`/quizzes/${id}`),
  create: (data) => api.post('/quizzes', data),
  update: (id, data) => api.put(`/quizzes/${id}`, data),
  delete: (id) => api.delete(`/quizzes/${id}`),
  getLeaderboard: (quizId) => api.get(`/quizzes/${quizId}/leaderboard`),
};

// ── Questions ─────────────────────────────────────────────────────
export const questionApi = {
  getByQuiz: (quizId) => api.get(`/questions/${quizId}`),
  add: (data) => api.post('/questions', data),
  update: (id, data) => api.put(`/questions/${id}`, data),
  delete: (id) => api.delete(`/questions/${id}`),
};

// ── Attempts & History ────────────────────────────────────────────
export const attemptApi = {
  submit: (data) => api.post('/attempts/submit', data),
  getMyHistory: () => api.get('/attempts/my-history'),
  getByUser: () => api.get('/attempts/my-history'), // Safely use authenticated history
  getLeaderboard: () => api.get('/leaderboard'),
};

// ── Users ─────────────────────────────────────────────────────────
export const userApi = {
  getProfile: () => api.get('/users/me'),
};
