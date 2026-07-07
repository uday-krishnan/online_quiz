import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, Clock, HelpCircle, Play, Plus, ArrowLeft, CheckCircle, Pencil, Trash2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useQuizzes, useQuestions, useDeleteQuiz, useDeleteQuestion } from '../hooks/useQuizData';
import { ROUTES } from '../constants';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import Modal from '../components/ui/Modal';
import { SkeletonCard } from '../components/ui/Skeleton';
import { formatDuration } from '../utils';

export default function QuizDetailPage() {
  const { id } = useParams();
  const { isAdmin } = useAuth();
  const navigate = useNavigate();
  const { data: quizzes = [] } = useQuizzes();
  const { data: questions = [], isLoading } = useQuestions(id);
  const deleteQuizMutation = useDeleteQuiz();
  const deleteQuestionMutation = useDeleteQuestion();

  const [deleteQuizOpen, setDeleteQuizOpen] = useState(false);
  const [deleteQuestionId, setDeleteQuestionId] = useState(null);

  const quiz = quizzes.find((q) => String(q.id) === String(id));

  const handleDeleteQuiz = async () => {
    await deleteQuizMutation.mutateAsync(Number(id));
    navigate(ROUTES.QUIZZES);
  };

  const handleDeleteQuestion = async () => {
    await deleteQuestionMutation.mutateAsync({ id: deleteQuestionId, quizId: Number(id) });
    setDeleteQuestionId(null);
  };

  if (!quiz && quizzes.length > 0) {
    return <div className="text-center py-20 text-slate-400">Quiz not found.</div>;
  }

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <button onClick={() => navigate(ROUTES.QUIZZES)} className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Quizzes
      </button>

      {/* Quiz header */}
      <Card className="bg-gradient-to-br from-indigo-600 to-purple-600 text-white border-0 shadow-xl shadow-indigo-500/20">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <BookOpen className="w-5 h-5 opacity-80" />
              <span className="text-sm opacity-80">Quiz</span>
            </div>
            <h1 className="text-2xl font-bold">{quiz?.title || '...'}</h1>
            <p className="mt-1 opacity-80 text-sm">{quiz?.description}</p>
          </div>
          <div className="flex flex-col gap-2 text-sm shrink-0">
            <span className="flex items-center gap-1.5 bg-white/20 rounded-lg px-3 py-1.5">
              <Clock className="w-4 h-4" /> {formatDuration(quiz?.duration)}
            </span>
            <span className="flex items-center gap-1.5 bg-white/20 rounded-lg px-3 py-1.5">
              <HelpCircle className="w-4 h-4" /> {questions.length} questions
            </span>
          </div>
        </div>

        <div className="mt-6 flex gap-3 flex-wrap">
          <Link to={ROUTES.QUIZ_TAKE.replace(':id', id)}>
            <Button className="bg-indigo-900 text-white hover:bg-indigo-950 shadow-md">
              <Play className="w-4 h-4" /> Start Quiz
            </Button>
          </Link>
          {isAdmin && (
            <>
              <Link to={ROUTES.ADD_QUESTION.replace(':id', id)}>
                <Button className="bg-white/20 hover:bg-white/30 text-white border border-white/30">
                  <Plus className="w-4 h-4" /> Add Question
                </Button>
              </Link>
              <Link to={ROUTES.EDIT_QUIZ.replace(':id', id)}>
                <Button className="bg-white/20 hover:bg-white/30 text-white border border-white/30">
                  <Pencil className="w-4 h-4" /> Edit Quiz
                </Button>
              </Link>
              <Button
                className="bg-red-600/70 hover:bg-red-600/90 text-white border-0"
                onClick={() => setDeleteQuizOpen(true)}
              >
                <Trash2 className="w-4 h-4" /> Delete Quiz
              </Button>
            </>
          )}
        </div>
      </Card>

      {/* Questions */}
      <div>
        <h2 className="font-bold mb-4">Questions ({questions.length})</h2>
        {isLoading
          ? [1, 2, 3].map((i) => <SkeletonCard key={i} />)
          : questions.length === 0
          ? (
            <Card className="text-center py-10 text-slate-400">
              <HelpCircle className="w-8 h-8 mx-auto mb-2 opacity-40" />
              <p className="text-sm">No questions yet.{isAdmin ? ' Add some!' : ''}</p>
            </Card>
          )
          : (
            <div className="space-y-3">
              {questions.map((q, idx) => (
                <motion.div
                  key={q.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <Card>
                    <div className="flex gap-3">
                      <span className="w-7 h-7 rounded-lg bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center text-xs font-bold text-indigo-600 shrink-0">
                        {idx + 1}
                      </span>
                      <div className="flex-1">
                        <div className="flex items-start justify-between gap-2 mb-3">
                          <p className="font-medium text-sm">{q.questionText}</p>
                          {isAdmin && (
                            <div className="flex gap-1.5 shrink-0">
                              <Link to={ROUTES.EDIT_QUESTION.replace(':id', id).replace(':qid', q.id)}>
                                <button className="w-7 h-7 rounded-lg bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-500 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition-colors">
                                  <Pencil className="w-3.5 h-3.5" />
                                </button>
                              </Link>
                              <button
                                onClick={() => setDeleteQuestionId(q.id)}
                                className="w-7 h-7 rounded-lg bg-red-50 dark:bg-red-900/20 flex items-center justify-center text-red-500 hover:bg-red-100 dark:hover:bg-red-900/40 transition-colors"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          )}
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          {['A', 'B', 'C', 'D'].map((opt) => (
                            <div
                              key={opt}
                              className={`flex items-center gap-2 text-xs px-3 py-2 rounded-lg border ${
                                q.correctAnswer === opt && isAdmin
                                  ? 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-700 text-emerald-700 dark:text-emerald-400'
                                  : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700'
                              }`}
                            >
                              <span className="font-bold w-4">{opt}.</span>
                              <span className="flex-1">{q[`option${opt}`]}</span>
                              {q.correctAnswer === opt && isAdmin && <CheckCircle className="w-3.5 h-3.5 shrink-0" />}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
      </div>

      {/* Delete Quiz Modal */}
      <Modal
        open={deleteQuizOpen}
        onClose={() => setDeleteQuizOpen(false)}
        title="Delete Quiz?"
        description={`"${quiz?.title}" and all its questions will be permanently deleted.`}
        confirmLabel="Delete"
        onConfirm={handleDeleteQuiz}
        loading={deleteQuizMutation.isPending}
      />

      {/* Delete Question Modal */}
      <Modal
        open={!!deleteQuestionId}
        onClose={() => setDeleteQuestionId(null)}
        title="Delete Question?"
        description="This question will be permanently deleted."
        confirmLabel="Delete"
        onConfirm={handleDeleteQuestion}
        loading={deleteQuestionMutation.isPending}
      />
    </div>
  );
}
