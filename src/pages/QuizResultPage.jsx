import { useLocation, useNavigate, useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Trophy, CheckCircle, XCircle, RotateCcw, LayoutDashboard, ChevronDown, ChevronUp, Calendar, Target } from 'lucide-react';
import { useState } from 'react';
import { ROUTES } from '../constants';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import ProgressBar from '../components/ui/ProgressBar';
import Badge from '../components/ui/Badge';
import { getScoreColor, getScoreBg, calcPct, formatDate } from '../utils';

export default function QuizResultPage() {
  const { id } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const [reviewOpen, setReviewOpen] = useState(true);

  const result = state?.result;
  const quiz = state?.quiz;

  if (!result) {
    navigate(ROUTES.QUIZZES, { replace: true });
    return null;
  }

  const {
    score = 0,
    totalQuestions = 0,
    totalMarks = totalQuestions,
    percentage = calcPct(score, totalMarks),
    correctCount = score,
    incorrectCount = totalQuestions - score,
    submittedAt,
    questionReviews = [],
  } = result;

  const quizTitle = result.quizTitle || quiz?.title || `Quiz #${id}`;
  const grade = percentage >= 80 ? '🏆 Excellent!' : percentage >= 60 ? '👍 Good Job!' : percentage >= 40 ? '📚 Keep Practicing' : '💪 Try Again';

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Score card */}
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: 'spring', bounce: 0.4 }}>
        <Card className="text-center py-8">
          <h2 className="text-xl font-bold text-slate-700 dark:text-slate-300 mb-1">{quizTitle}</h2>
          <p className="text-xs text-slate-400 flex items-center justify-center gap-1.5 mb-6">
            <Calendar className="w-3.5 h-3.5" />
            Submitted: {submittedAt ? new Date(submittedAt).toLocaleString() : formatDate(new Date())}
          </p>

          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', bounce: 0.5 }}
            className="w-24 h-24 rounded-full border-4 border-indigo-200 dark:border-indigo-700 flex items-center justify-center mx-auto mb-4"
          >
            <Trophy className={`w-10 h-10 ${getScoreColor(score, totalMarks)}`} />
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
            <p className="text-5xl font-black mb-1">
              <span className={getScoreColor(score, totalMarks)}>{percentage}%</span>
            </p>
            <p className="text-slate-500 dark:text-slate-400 mb-1 font-medium">
              Score: {score} / {totalMarks} marks
            </p>
            <p className="text-lg font-semibold">{grade}</p>
          </motion.div>

          <div className="mt-6 max-w-xs mx-auto">
            <ProgressBar value={percentage} max={100} className="h-3" colorClass={getScoreBg(score, totalMarks)} />
          </div>

          {/* Detailed Statistics */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-md mx-auto mt-6 pt-6 border-t border-[rgb(var(--color-border))]">
            <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/40">
              <p className="text-xs text-slate-400">Total Questions</p>
              <p className="text-lg font-bold">{totalQuestions}</p>
            </div>
            <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400">
              <p className="text-xs">Correct</p>
              <p className="text-lg font-bold">{correctCount}</p>
            </div>
            <div className="p-2.5 rounded-xl bg-red-50 dark:bg-red-950/20 text-red-700 dark:text-red-400 col-span-2 sm:col-span-1">
              <p className="text-xs">Incorrect</p>
              <p className="text-lg font-bold">{incorrectCount}</p>
            </div>
          </div>

          <div className="flex gap-3 justify-center mt-8 flex-wrap">
            <Button variant="secondary" onClick={() => navigate(ROUTES.QUIZZES)}>
              <RotateCcw className="w-4 h-4" /> Try Another
            </Button>
            <Link to={ROUTES.HISTORY}>
              <Button variant="secondary"><Target className="w-4 h-4" /> View History</Button>
            </Link>
            <Link to={ROUTES.DASHBOARD}>
              <Button><LayoutDashboard className="w-4 h-4" /> Dashboard</Button>
            </Link>
          </div>
        </Card>
      </motion.div>

      {/* Answer review */}
      {questionReviews.length > 0 && (
        <Card>
          <button
            onClick={() => setReviewOpen((o) => !o)}
            className="w-full flex items-center justify-between font-bold"
          >
            <span className="flex items-center gap-2">
              Question Review ({questionReviews.length})
            </span>
            {reviewOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>

          {reviewOpen && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-5 space-y-4">
              {questionReviews.map((q, idx) => {
                const isCorrect = q.isCorrect;
                return (
                  <div
                    key={q.questionId || idx}
                    className={`p-4 rounded-xl border-2 ${
                      isCorrect
                        ? 'border-emerald-200 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-900/20'
                        : 'border-red-200 dark:border-red-700 bg-red-50 dark:bg-red-900/20'
                    }`}
                  >
                    <div className="flex items-start gap-2 mb-3">
                      {isCorrect ? (
                        <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      ) : (
                        <XCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                      )}
                      <p className="text-sm font-medium">{idx + 1}. {q.questionText}</p>
                    </div>
                    <div className="ml-6 text-xs space-y-1.5">
                      <p className="text-slate-500">
                        Your answer:{' '}
                        <span className={`font-bold ${isCorrect ? 'text-emerald-600' : 'text-red-500'}`}>
                          {q.selectedAnswer ? `${q.selectedAnswer}. ${q[`option${q.selectedAnswer}`] || ''}` : 'Not answered'}
                        </span>
                      </p>
                      {!isCorrect && q.correctAnswer && (
                        <p className="text-slate-500">
                          Correct answer:{' '}
                          <span className="font-bold text-emerald-600">
                            {q.correctAnswer}. {q[`option${q.correctAnswer}`] || ''}
                          </span>
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </motion.div>
          )}
        </Card>
      )}
    </div>
  );
}
