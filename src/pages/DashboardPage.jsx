import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, Trophy, Clock, TrendingUp, ArrowRight, Plus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useQuizzes, useUserAttempts } from '../hooks/useQuizData';
import { ROUTES } from '../constants';
import Card from '../components/ui/Card';
import { SkeletonCard } from '../components/ui/Skeleton';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import { formatDuration, getScoreColor, getScoreBg, calcPct } from '../utils';
import ProgressBar from '../components/ui/ProgressBar';

const container = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } };
const item = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } };

export default function DashboardPage() {
  const { user, isAdmin } = useAuth();
  const { data: quizzes = [], isLoading: qLoading } = useQuizzes();
  const { data: attempts = [], isLoading: aLoading } = useUserAttempts();

  const recentQuizzes = [...quizzes].reverse().slice(0, 4);
  const recentAttempts = [...attempts].slice(0, 4);

  const avgScore = attempts.length
    ? Math.round(attempts.reduce((s, a) => s + (a.percentage ?? calcPct(a.score, a.totalQuestions)), 0) / attempts.length)
    : 0;

  const bestScore = attempts.length
    ? Math.max(...attempts.map((a) => a.percentage ?? calcPct(a.score, a.totalQuestions)))
    : null;

  const stats = [
    { label: 'Available Quizzes', value: quizzes.length, icon: BookOpen, color: 'text-indigo-500', bg: 'bg-indigo-50 dark:bg-indigo-900/30' },
    { label: 'Attempts Made', value: attempts.length, icon: Trophy, color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-900/30' },
    { label: 'Avg Score', value: `${avgScore}%`, icon: TrendingUp, color: 'text-amber-500', bg: 'bg-amber-50 dark:bg-amber-900/30' },
    { label: 'Best Score', value: bestScore !== null ? `${Math.round(bestScore)}%` : '—', icon: Clock, color: 'text-purple-500', bg: 'bg-purple-50 dark:bg-purple-900/30' },
  ];

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-8">
      {/* Welcome */}
      <motion.div variants={item} className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold">Welcome back, {user?.name}</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Ready to test your knowledge?</p>
        </div>
        {isAdmin && (
          <Link to={ROUTES.CREATE_QUIZ}>
            <Button><Plus className="w-4 h-4" /> New Quiz</Button>
          </Link>
        )}
      </motion.div>

      {/* Stats */}
      <motion.div variants={item} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(({ label, value, icon: Icon, color, bg }) => (
          <Card key={label} className="flex items-center gap-4">
            <div className={`w-11 h-11 rounded-xl ${bg} flex items-center justify-center shrink-0`}>
              <Icon className={`w-5 h-5 ${color}`} />
            </div>
            <div>
              <p className="text-xl font-bold">{value}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
            </div>
          </Card>
        ))}
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Available Quizzes */}
        <motion.div variants={item}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-lg">Available Quizzes</h2>
            <Link to={ROUTES.QUIZZES} className="text-sm text-indigo-500 font-medium hover:underline flex items-center gap-1">
              View all <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="space-y-3">
            {qLoading
              ? [1, 2, 3].map((i) => <SkeletonCard key={i} />)
              : recentQuizzes.map((quiz) => (
                  <Link key={quiz.id} to={ROUTES.QUIZ_DETAIL.replace(':id', quiz.id)}>
                    <Card hover className="flex items-center justify-between gap-3">
                      <div>
                        <p className="font-semibold">{quiz.title}</p>
                        <p className="text-xs text-slate-400 mt-0.5 line-clamp-1">{quiz.description}</p>
                        <div className="flex items-center gap-2 mt-1.5">
                          {quiz.category && <span className="text-[11px] font-medium text-slate-500 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">{quiz.category}</span>}
                          {quiz.difficulty && <span className="text-[11px] font-medium text-indigo-500 bg-indigo-50 dark:bg-indigo-950 px-2 py-0.5 rounded">{quiz.difficulty}</span>}
                        </div>
                      </div>
                      <Badge color="indigo">{formatDuration(quiz.duration)}</Badge>
                    </Card>
                  </Link>
                ))}
          </div>
        </motion.div>

        {/* Recent Attempts */}
        <motion.div variants={item}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-lg">Recent Attempts</h2>
            <Link to={ROUTES.HISTORY} className="text-sm text-indigo-500 font-medium hover:underline flex items-center gap-1">
              View all <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="space-y-3">
            {aLoading
              ? [1, 2, 3].map((i) => <SkeletonCard key={i} />)
              : recentAttempts.map((attempt) => {
                  const pct = attempt.percentage != null
                    ? Math.round(attempt.percentage)
                    : calcPct(attempt.score, attempt.totalQuestions);
                  return (
                    <Card key={attempt.attemptId || attempt.id} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <p className="font-semibold text-sm truncate">{attempt.quizTitle || `Quiz #${attempt.quizId}`}</p>
                        <span className={`font-bold text-sm ${getScoreColor(attempt.score, attempt.totalMarks || attempt.totalQuestions || 1)}`}>
                          {pct}%
                        </span>
                      </div>
                      <ProgressBar value={pct} max={100} colorClass={getScoreBg(attempt.score, attempt.totalMarks || attempt.totalQuestions || 1)} />
                    </Card>
                  );
                })}
            {!aLoading && attempts.length === 0 && (
              <Card className="text-center py-8">
                <p className="text-slate-400 text-sm">No attempts yet. Take your first quiz!</p>
              </Card>
            )}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
