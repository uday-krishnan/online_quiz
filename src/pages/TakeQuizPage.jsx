import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, ChevronLeft, ChevronRight, Send, AlertTriangle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useQuizzes, useQuestions, useSubmitQuiz } from '../hooks/useQuizData';
import { useTimer } from '../hooks/useTimer';
import { ROUTES } from '../constants';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import ProgressBar from '../components/ui/ProgressBar';
import Modal from '../components/ui/Modal';
import { SkeletonCard } from '../components/ui/Skeleton';
import toast from 'react-hot-toast';

export default function TakeQuizPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { data: quizzes = [] } = useQuizzes();
  const { data: questions = [], isLoading } = useQuestions(id);
  const submitMutation = useSubmitQuiz();

  const quiz = quizzes.find((q) => String(q.id) === String(id));
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleTimerExpire = () => {
    if (!submitted) {
      toast('⏰ Time is up! Submitting...');
      handleSubmit();
    }
  };

  const timer = useTimer(quiz?.duration || 30, handleTimerExpire);

  const select = (questionId, option) => {
    setAnswers((prev) => ({ ...prev, [questionId]: option }));
  };

  const handleSubmit = async () => {
    setSubmitted(true);
    setConfirmOpen(false);
    const payload = {
      quizId: Number(id),
      answers: questions.map((q) => ({
        questionId: q.id,
        selectedAnswer: answers[q.id] || '',
      })),
    };
    try {
      const result = await submitMutation.mutateAsync(payload);
      navigate(ROUTES.QUIZ_RESULT.replace(':id', id), { state: { result, quiz, answers } });
    } catch {
      setSubmitted(false);
    }
  };

  const answered = Object.keys(answers).length;
  const question = questions[current];

  if (isLoading) return <div className="max-w-2xl mx-auto space-y-4">{[1, 2].map(i => <SkeletonCard key={i} />)}</div>;
  if (!questions.length) return <div className="text-center py-20 text-slate-400">No questions in this quiz.</div>;

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      {/* Header bar */}
      <Card className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="font-bold">{quiz?.title}</h2>
          <p className="text-xs text-slate-400">{answered}/{questions.length} answered</p>
        </div>
        <div className={`flex items-center gap-2 font-mono text-lg font-bold px-4 py-2 rounded-xl ${timer.isWarning ? 'bg-red-50 dark:bg-red-900/30 text-red-500' : 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600'}`}>
          <Clock className="w-4 h-4" /> {timer.display}
        </div>
      </Card>

      <ProgressBar value={answered} max={questions.length} />

      {/* Question */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
        >
          <Card>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-8 h-8 rounded-xl bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center text-sm font-bold text-indigo-600">
                {current + 1}
              </span>
              <span className="text-xs text-slate-400">of {questions.length}</span>
            </div>
            <p className="text-base font-semibold mb-5">{question?.questionText}</p>

            <div className="space-y-3">
              {['A', 'B', 'C', 'D'].map((opt) => {
                const selected = answers[question?.id] === opt;
                return (
                  <motion.button
                    key={opt}
                    whileTap={{ scale: 0.99 }}
                    onClick={() => select(question.id, opt)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border-2 text-left text-sm transition-all duration-150
                      ${selected
                        ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300'
                        : 'border-slate-200 dark:border-slate-700 hover:border-indigo-300 dark:hover:border-indigo-600 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
                  >
                    <span className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0
                      ${selected ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'}`}>
                      {opt}
                    </span>
                    {question?.[`option${opt}`]}
                  </motion.button>
                );
              })}
            </div>
          </Card>
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <div className="flex items-center justify-between gap-3">
        <Button variant="secondary" disabled={current === 0} onClick={() => setCurrent((c) => c - 1)}>
          <ChevronLeft className="w-4 h-4" /> Prev
        </Button>

        <div className="flex gap-1.5 flex-wrap justify-center flex-1">
          {questions.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`w-7 h-7 rounded-lg text-xs font-bold transition-all
                ${i === current
                  ? 'bg-indigo-600 text-white'
                  : answers[questions[i]?.id]
                  ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-400'}`}
            >
              {i + 1}
            </button>
          ))}
        </div>

        {current < questions.length - 1 ? (
          <Button onClick={() => setCurrent((c) => c + 1)}>
            Next <ChevronRight className="w-4 h-4" />
          </Button>
        ) : (
          <Button variant="primary" onClick={() => setConfirmOpen(true)} loading={submitMutation.isPending}>
            <Send className="w-4 h-4" /> Submit
          </Button>
        )}
      </div>

      {/* Unanswered warning */}
      {answered < questions.length && (
        <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400 text-xs bg-amber-50 dark:bg-amber-900/20 rounded-xl px-4 py-2.5">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          {questions.length - answered} question(s) unanswered — you can still submit.
        </div>
      )}

      <Modal
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        title="Submit Quiz?"
        description={`You've answered ${answered} of ${questions.length} questions. Once submitted, your score will be calculated by the server.`}
        confirmLabel="Submit"
        onConfirm={handleSubmit}
        loading={submitMutation.isPending}
      />
    </div>
  );
}
