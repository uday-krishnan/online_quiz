import { useLocation, useNavigate, useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Trophy, CheckCircle, XCircle, RotateCcw, LayoutDashboard, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { useQuestions } from '../hooks/useQuizData';
import { ROUTES } from '../constants';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import ProgressBar from '../components/ui/ProgressBar';
import { getScoreColor, getScoreBg, calcPct } from '../utils';

export default function QuizResultPage() {
  const { id } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const { data: questions = [] } = useQuestions(id);
  const [reviewOpen, setReviewOpen] = useState(false);

  const result = state?.result;
  const userAnswers = state?.answers || {};
  const quiz = state?.quiz;

  if (!result) {
    navigate(ROUTES.QUIZZES, { replace: true });
    return null;
  }

  const { score, totalQuestions } = result;
  const pct = calcPct(score, totalQuestions);
  const grade = pct >= 80 ? '🏆 Excellent!' : pct >= 60 ? '👍 Good Job!' : pct >= 40 ? '📚 Keep Practicing' : '💪 Try Again';

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Score card */}
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: 'spring', bounce: 0.4 }}>
        <Card className="text-center py-10">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', bounce: 0.5 }}
            className="w-24 h-24 rounded-full border-4 border-indigo-200 dark:border-indigo-700 flex items-center justify-center mx-auto mb-4"
          >
            <Trophy className={`w-10 h-10 ${getScoreColor(score, totalQuestions)}`} />
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
            <p className="text-5xl font-black mb-1">
              <span className={getScoreColor(score, totalQuestions)}>{pct}%</span>
            </p>
            <p className="text-slate-500 dark:text-slate-400 mb-1">{pct} / 100</p>
            <p className="text-lg font-semibold">{grade}</p>
          </motion.div>

          <div className="mt-6 max-w-xs mx-auto">
            <ProgressBar value={pct} max={100} className="h-3" colorClass={getScoreBg(score, totalQuestions)} />
          </div>

          <div className="flex gap-3 justify-center mt-8 flex-wrap">
            <Button variant="secondary" onClick={() => navigate(ROUTES.QUIZZES)}>
              <RotateCcw className="w-4 h-4" /> Try Another
            </Button>
            <Link to={ROUTES.DASHBOARD}><Button><LayoutDashboard className="w-4 h-4" /> Dashboard</Button></Link>
          </div>
        </Card>
      </motion.div>

      {/* Answer review */}
      {questions.length > 0 && (
        <Card>
          <button
            onClick={() => setReviewOpen((o) => !o)}
            className="w-full flex items-center justify-between font-bold"
          >
            <span>Review Answers</span>
            {reviewOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>

          {reviewOpen && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-5 space-y-4">
              {questions.map((q, idx) => {
                const selected = userAnswers[q.id];
                const correct = q.correctAnswer;
                const isCorrect = selected === correct;
                return (
                  <div key={q.id} className={`p-4 rounded-xl border-2 ${isCorrect ? 'border-emerald-200 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-900/20' : 'border-red-200 dark:border-red-700 bg-red-50 dark:bg-red-900/20'}`}>
                    <div className="flex items-start gap-2 mb-3">
                      {isCorrect
                        ? <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        : <XCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />}
                      <p className="text-sm font-medium">{idx + 1}. {q.questionText}</p>
                    </div>
                    <div className="ml-6 text-xs space-y-1">
                      <p className="text-slate-500">
                        Your answer: <span className={`font-bold ${isCorrect ? 'text-emerald-600' : 'text-red-500'}`}>
                          {selected ? `${selected}. ${q[`option${selected}`]}` : 'Not answered'}
                        </span>
                      </p>
                      {!isCorrect && (
                        <p className="text-slate-500">
                          Correct: <span className="font-bold text-emerald-600">{correct}. {q[`option${correct}`]}</span>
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
