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
};

export const TOKEN_KEY = 'quiz_token';
export const USER_KEY = 'quiz_user';
