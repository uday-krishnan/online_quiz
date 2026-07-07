import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, BookOpen } from 'lucide-react';
import { useUpdateQuiz, useQuizzes } from '../hooks/useQuizData';
import { ROUTES } from '../constants';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';

const schema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters'),
  description: z.string().min(5, 'Description must be at least 5 characters'),
  duration: z.coerce.number().int().min(1, 'Min 1 minute').max(300, 'Max 300 minutes'),
});

export default function EditQuizPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: quizzes = [] } = useQuizzes();
  const quiz = quizzes.find((q) => String(q.id) === String(id));
  const updateMutation = useUpdateQuiz();

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(schema),
    values: quiz ? { title: quiz.title, description: quiz.description, duration: quiz.duration } : undefined,
  });

  const onSubmit = async (data) => {
    await updateMutation.mutateAsync({ id: Number(id), ...data });
    navigate(ROUTES.QUIZ_DETAIL.replace(':id', id), { replace: true });
  };

  return (
    <div className="max-w-xl mx-auto space-y-6">
      <button
        onClick={() => navigate(ROUTES.QUIZ_DETAIL.replace(':id', id))}
        className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Quiz
      </button>

      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <Card>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-indigo-500" />
            </div>
            <div>
              <h1 className="font-bold text-lg">Edit Quiz</h1>
              <p className="text-xs text-slate-400">Update quiz details</p>
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <Input
              label="Quiz Title"
              placeholder="e.g. Java Fundamentals"
              error={errors.title?.message}
              {...register('title')}
            />
            <div className="space-y-1.5">
              <label className="label">Description</label>
              <textarea
                className="input resize-none"
                rows={3}
                placeholder="Briefly describe what this quiz covers..."
                {...register('description')}
              />
              {errors.description && <p className="text-xs text-red-500">{errors.description.message}</p>}
            </div>
            <Input
              label="Duration (minutes)"
              type="number"
              min={1}
              max={300}
              error={errors.duration?.message}
              {...register('duration')}
            />
            <Button type="submit" loading={isSubmitting || updateMutation.isPending} className="w-full" size="lg">
              Save Changes
            </Button>
          </form>
        </Card>
      </motion.div>
    </div>
  );
}
