import api from './axiosInstance';

// ── Auth ──────────────────────────────────────────────────────────
export const authApi = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
};

// ── Quizzes ───────────────────────────────────────────────────────
export const quizApi = {
  getAll: () => api.get('/quizzes'),
  create: (data) => api.post('/quizzes', data),
  update: (id, data) => api.put(`/quizzes/${id}`, data),
  delete: (id) => api.delete(`/quizzes/${id}`),
};

// ── Questions ─────────────────────────────────────────────────────
export const questionApi = {
  getByQuiz: (quizId) => api.get(`/questions/${quizId}`),
  add: (data) => api.post('/questions', data),
  update: (id, data) => api.put(`/questions/${id}`, data),
  delete: (id) => api.delete(`/questions/${id}`),
};

// ── Attempts ──────────────────────────────────────────────────────
export const attemptApi = {
  submit: (data) => api.post('/attempts/submit', data),
  getByUser: (userId) => api.get(`/attempts/user/${userId}`),
  getLeaderboard: () => api.get('/attempts/leaderboard'),
};
