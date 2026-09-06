import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, BookOpen } from 'lucide-react';
import { useCreateQuiz } from '../hooks/useQuizData';
import { ROUTES } from '../constants';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';

const schema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters'),
  description: z.string().min(5, 'Description must be at least 5 characters'),
  category: z.string().min(2, 'Category must be at least 2 characters'),
  difficulty: z.enum(['Easy', 'Medium', 'Hard']),
  duration: z.coerce.number().int().min(1, 'Duration must be at least 1 minute').max(300, 'Max 300 minutes'),
});

export default function CreateQuizPage() {
  const navigate = useNavigate();
  const createMutation = useCreateQuiz();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      category: 'General',
      difficulty: 'Medium',
      duration: 30,
    },
  });

  const onSubmit = async (data) => {
    const quiz = await createMutation.mutateAsync(data);
    if (quiz?.id) {
      navigate(ROUTES.QUIZ_DETAIL.replace(':id', quiz.id), { replace: true });
    } else {
      navigate(ROUTES.QUIZZES, { replace: true });
    }
  };

  return (
    <div className="max-w-xl mx-auto space-y-6">
      <Link to={ROUTES.QUIZZES} className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Quizzes
      </Link>

      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <Card>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-indigo-500" />
            </div>
            <div>
              <h1 className="font-bold text-lg">Create New Quiz</h1>
              <p className="text-xs text-slate-400">Fill in the details below</p>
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

            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Category"
                placeholder="e.g. Java, Science"
                error={errors.category?.message}
                {...register('category')}
              />

              <div className="space-y-1.5">
                <label className="label">Difficulty</label>
                <select className="input" {...register('difficulty')}>
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                </select>
                {errors.difficulty && <p className="text-xs text-red-500">{errors.difficulty.message}</p>}
              </div>
            </div>

            <Input
              label="Duration (minutes)"
              type="number"
              min={1}
              max={300}
              placeholder="30"
              error={errors.duration?.message}
              {...register('duration')}
            />

            <Button type="submit" loading={isSubmitting || createMutation.isPending} className="w-full" size="lg">
              Create Quiz
            </Button>
          </form>
        </Card>
      </motion.div>
    </div>
  );
}
