export const API_BASE_URL = '/api';

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  DASHBOARD: '/dashboard',
  QUIZZES: '/quizzes',
  QUIZ_DETAIL: '/quizzes/:id',
  QUIZ_TAKE: '/quizzes/:id/take',
  QUIZ_RESULT: '/quizzes/:id/result',
  CREATE_QUIZ: '/quizzes/create',
  EDIT_QUIZ: '/quizzes/:id/edit',
  ADD_QUESTION: '/quizzes/:id/questions/add',
  EDIT_QUESTION: '/quizzes/:id/questions/:qid/edit',
  HISTORY: '/history',
  LEADERBOARD: '/leaderboard',
  PROFILE: '/profile',

  // Admin specific aliases
  ADMIN: '/admin',
  ADMIN_QUIZZES: '/admin/quizzes',
  ADMIN_CREATE_QUIZ: '/admin/quizzes/create',
  ADMIN_EDIT_QUIZ: '/admin/quizzes/:id/edit',
  ADMIN_QUESTIONS: '/admin/quizzes/:id/questions',
};

export const TOKEN_KEY = 'quiz_token';
export const USER_KEY = 'quiz_user';
