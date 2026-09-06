import { Routes, Route, Navigate } from 'react-router-dom';
import { ROUTES } from '../constants';
import { useAuth } from '../context/AuthContext';
import AuthLayout from '../layouts/AuthLayout';
import AppLayout from '../layouts/AppLayout';
import ProtectedRoute from './ProtectedRoute';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
import DashboardPage from '../pages/DashboardPage';
import QuizzesPage from '../pages/QuizzesPage';
import QuizDetailPage from '../pages/QuizDetailPage';
import TakeQuizPage from '../pages/TakeQuizPage';
import QuizResultPage from '../pages/QuizResultPage';
import CreateQuizPage from '../pages/CreateQuizPage';
import EditQuizPage from '../pages/EditQuizPage';
import AddQuestionPage from '../pages/AddQuestionPage';
import EditQuestionPage from '../pages/EditQuestionPage';
import HistoryPage from '../pages/HistoryPage';
import LeaderboardPage from '../pages/LeaderboardPage';
import ProfilePage from '../pages/ProfilePage';

function GuestRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return null;
  return user ? <Navigate to={ROUTES.DASHBOARD} replace /> : children;
}

export default function AppRouter() {
  return (
    <Routes>
      {/* Public / Auth */}
      <Route element={<AuthLayout />}>
        <Route path={ROUTES.LOGIN} element={<GuestRoute><LoginPage /></GuestRoute>} />
        <Route path={ROUTES.REGISTER} element={<GuestRoute><RegisterPage /></GuestRoute>} />
      </Route>

      {/* Protected Application */}
      <Route element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
        <Route index element={<Navigate to={ROUTES.DASHBOARD} replace />} />
        <Route path={ROUTES.DASHBOARD} element={<DashboardPage />} />
        <Route path={ROUTES.QUIZZES} element={<QuizzesPage />} />
        <Route path="/quiz/:id" element={<Navigate to="/quizzes/:id" replace />} />
        <Route path={ROUTES.QUIZ_DETAIL} element={<QuizDetailPage />} />
        <Route path={ROUTES.QUIZ_TAKE} element={<TakeQuizPage />} />
        <Route path={ROUTES.QUIZ_RESULT} element={<QuizResultPage />} />
        <Route path="/quiz/:id/result" element={<Navigate to="/quizzes/:id/result" replace />} />
        <Route path={ROUTES.HISTORY} element={<HistoryPage />} />
        <Route path={ROUTES.LEADERBOARD} element={<LeaderboardPage />} />
        <Route path={ROUTES.PROFILE} element={<ProfilePage />} />

        {/* Admin Protected Routes */}
        <Route path={ROUTES.ADMIN} element={<ProtectedRoute adminOnly><Navigate to={ROUTES.ADMIN_QUIZZES} replace /></ProtectedRoute>} />
        <Route path={ROUTES.ADMIN_QUIZZES} element={<ProtectedRoute adminOnly><QuizzesPage /></ProtectedRoute>} />
        <Route path={ROUTES.ADMIN_CREATE_QUIZ} element={<ProtectedRoute adminOnly><CreateQuizPage /></ProtectedRoute>} />
        <Route path={ROUTES.ADMIN_EDIT_QUIZ} element={<ProtectedRoute adminOnly><EditQuizPage /></ProtectedRoute>} />
        <Route path={ROUTES.ADMIN_QUESTIONS} element={<ProtectedRoute adminOnly><QuizDetailPage /></ProtectedRoute>} />
        <Route path={ROUTES.CREATE_QUIZ} element={<ProtectedRoute adminOnly><CreateQuizPage /></ProtectedRoute>} />
        <Route path={ROUTES.EDIT_QUIZ} element={<ProtectedRoute adminOnly><EditQuizPage /></ProtectedRoute>} />
        <Route path={ROUTES.ADD_QUESTION} element={<ProtectedRoute adminOnly><AddQuestionPage /></ProtectedRoute>} />
        <Route path={ROUTES.EDIT_QUESTION} element={<ProtectedRoute adminOnly><EditQuestionPage /></ProtectedRoute>} />
      </Route>

      {/* Catch all */}
      <Route path="*" element={<Navigate to={ROUTES.LOGIN} replace />} />
    </Routes>
  );
}
