import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, BookOpen, Clock, Plus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useQuizzes } from '../hooks/useQuizData';
import { ROUTES } from '../constants';
import Card from '../components/ui/Card';
import { SkeletonCard } from '../components/ui/Skeleton';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import EmptyState from '../components/ui/EmptyState';
import { formatDuration } from '../utils';

const container = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } };
const item = { hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } };

export default function QuizzesPage() {
  const { isAdmin } = useAuth();
  const { data: quizzes = [], isLoading } = useQuizzes();
  const [search, setSearch] = useState('');

  const filtered = quizzes.filter((q) =>
    q.title.toLowerCase().includes(search.toLowerCase()) ||
    q.description?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold">Quizzes</h1>
          <p className="text-sm text-slate-500 mt-1">{quizzes.length} quizzes available</p>
        </div>
        {isAdmin && (
          <Link to={ROUTES.CREATE_QUIZ}>
            <Button><Plus className="w-4 h-4" /> Create Quiz</Button>
          </Link>
        )}
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
        <input
          className="input"
          style={{ paddingLeft: '2.5rem' }}
          placeholder="Search quizzes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {isLoading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[1, 2, 3, 4, 5, 6].map((i) => <SkeletonCard key={i} />)}
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={BookOpen}
          title="No quizzes found"
          description={search ? 'Try a different search term.' : 'No quizzes have been created yet.'}
          action={isAdmin && <Link to={ROUTES.CREATE_QUIZ}><Button><Plus className="w-4 h-4" /> Create one</Button></Link>}
        />
      ) : (
        <motion.div variants={container} initial="hidden" animate="show" className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((quiz) => (
            <motion.div key={quiz.id} variants={item}>
              <Link to={ROUTES.QUIZ_DETAIL.replace(':id', quiz.id)}>
                <Card hover className="h-full flex flex-col">
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center shrink-0">
                        <BookOpen className="w-5 h-5 text-indigo-500" />
                      </div>
                      <Badge color="indigo">
                        <Clock className="w-3 h-3" /> {formatDuration(quiz.duration)}
                      </Badge>
                    </div>
                    <h3 className="font-bold text-base mb-1 line-clamp-2">{quiz.title}</h3>
                    <p className="text-sm text-slate-400 line-clamp-2">{quiz.description || 'No description'}</p>
                  </div>
                  <div className="mt-4 pt-4 border-t border-[rgb(var(--color-border))]">
                    <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">
                      Start Quiz →
                    </span>
                  </div>
                </Card>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
}
