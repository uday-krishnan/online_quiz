import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, HelpCircle, CheckCircle } from 'lucide-react';
import { useUpdateQuestion, useQuestions } from '../hooks/useQuizData';
import { ROUTES } from '../constants';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';

const schema = z.object({
  questionText: z.string().min(5, 'Question must be at least 5 characters'),
  optionA: z.string().min(1, 'Required'),
  optionB: z.string().min(1, 'Required'),
  optionC: z.string().min(1, 'Required'),
  optionD: z.string().min(1, 'Required'),
  correctAnswer: z.enum(['A', 'B', 'C', 'D'], { errorMap: () => ({ message: 'Select the correct answer' }) }),
});

export default function EditQuestionPage() {
  const { id, qid } = useParams();
  const navigate = useNavigate();
  const { data: questions = [] } = useQuestions(id);
  const question = questions.find((q) => String(q.id) === String(qid));
  const updateMutation = useUpdateQuestion();

  const { register, handleSubmit, watch, setValue, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(schema),
    values: question ? {
      questionText: question.questionText,
      optionA: question.optionA,
      optionB: question.optionB,
      optionC: question.optionC,
      optionD: question.optionD,
      correctAnswer: question.correctAnswer,
    } : undefined,
  });

  const selected = watch('correctAnswer');

  const onSubmit = async (data) => {
    await updateMutation.mutateAsync({ id: Number(qid), quizId: Number(id), ...data });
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
              <HelpCircle className="w-5 h-5 text-indigo-500" />
            </div>
            <div>
              <h1 className="font-bold text-lg">Edit Question</h1>
              <p className="text-xs text-slate-400">Quiz #{id}</p>
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div className="space-y-1.5">
              <label className="label">Question</label>
              <textarea
                className="input resize-none"
                rows={3}
                placeholder="Type your question here..."
                {...register('questionText')}
              />
              {errors.questionText && <p className="text-xs text-red-500">{errors.questionText.message}</p>}
            </div>

            <div className="space-y-3">
              <label className="label">Options (click to set correct answer)</label>
              {['A', 'B', 'C', 'D'].map((opt) => (
                <div key={opt} className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setValue('correctAnswer', opt, { shouldValidate: true })}
                    className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-all border-2 font-bold text-sm
                      ${selected === opt
                        ? 'bg-indigo-600 border-indigo-600 text-white'
                        : 'border-slate-200 dark:border-slate-700 text-slate-400 hover:border-indigo-400'}`}
                  >
                    {selected === opt ? <CheckCircle className="w-4 h-4" /> : opt}
                  </button>
                  <div className="flex-1">
                    <Input
                      placeholder={`Option ${opt}`}
                      error={errors[`option${opt}`]?.message}
                      {...register(`option${opt}`)}
                    />
                  </div>
                </div>
              ))}
              {errors.correctAnswer && <p className="text-xs text-red-500">{errors.correctAnswer.message}</p>}
            </div>

            <Button type="submit" loading={isSubmitting || updateMutation.isPending} className="w-full" size="lg">
              Save Changes
            </Button>
          </form>
        </Card>
      </motion.div>
    </div>
  );
}
