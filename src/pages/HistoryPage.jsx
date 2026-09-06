import { useState } from 'react';
import { motion } from 'framer-motion';
import { History, ChevronLeft, ChevronRight, Calendar } from 'lucide-react';
import { useUserAttempts } from '../hooks/useQuizData';
import Card from '../components/ui/Card';
import { SkeletonCard } from '../components/ui/Skeleton';
import EmptyState from '../components/ui/EmptyState';
import ProgressBar from '../components/ui/ProgressBar';
import Badge from '../components/ui/Badge';
import { getScoreColor, getScoreBg, calcPct, formatDate } from '../utils';
import Button from '../components/ui/Button';

const PAGE_SIZE = 8;

export default function HistoryPage() {
  const { data: attempts = [], isLoading } = useUserAttempts();
  const [page, setPage] = useState(1);

  const totalPages = Math.ceil(attempts.length / PAGE_SIZE);
  const paged = attempts.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const avgScore = attempts.length
    ? Math.round(attempts.reduce((s, a) => s + (a.percentage ?? calcPct(a.score, a.totalQuestions)), 0) / attempts.length)
    : 0;

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold">My Quiz History</h1>
        <p className="text-sm text-slate-500 mt-1">
          {attempts.length} total attempts · Avg score: <span className="font-semibold text-indigo-600 dark:text-indigo-400">{avgScore}%</span>
        </p>
      </div>

      {isLoading ? (
        <div className="space-y-3">{[1, 2, 3, 4].map(i => <SkeletonCard key={i} />)}</div>
      ) : attempts.length === 0 ? (
        <EmptyState
          icon={History}
          title="No attempts yet"
          description="Take an active quiz to track your performance history here."
        />
      ) : (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
            {paged.map((attempt, i) => {
              const pct = attempt.percentage != null
                ? Math.round(attempt.percentage)
                : calcPct(attempt.score, attempt.totalQuestions);
              const color = pct >= 80 ? 'emerald' : pct >= 50 ? 'amber' : 'red';
              const formattedDate = attempt.submittedAt
                ? new Date(attempt.submittedAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })
                : '—';

              return (
                <motion.div
                  key={attempt.attemptId || attempt.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <Card className="flex items-center gap-4 flex-wrap sm:flex-nowrap justify-between">
                    <div className="flex items-center gap-4 min-w-0 flex-1">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-sm font-black shrink-0
                        ${pct >= 80 ? 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600' : pct >= 50 ? 'bg-amber-50 dark:bg-amber-900/30 text-amber-600' : 'bg-red-50 dark:bg-red-900/30 text-red-600'}`}>
                        {pct}%
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold truncate">{attempt.quizTitle || `Quiz #${attempt.quizId}`}</p>
                        <p className="text-xs text-slate-400 flex items-center gap-1.5 mt-0.5">
                          <Calendar className="w-3.5 h-3.5" /> {formattedDate}
                        </p>
                        <ProgressBar value={pct} max={100} className="mt-2" colorClass={getScoreBg(attempt.score, attempt.totalQuestions || 1)} />
                      </div>
                    </div>

                    <div className="shrink-0 text-right sm:pl-4">
                      <div className="font-bold text-sm">
                        {attempt.score} / {attempt.totalMarks || attempt.totalQuestions} marks
                      </div>
                      <Badge color={color} className="mt-1">{pct}%</Badge>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>

          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-3 pt-4">
              <Button variant="secondary" size="sm" disabled={page === 1} onClick={() => setPage(p => p - 1)}>
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <span className="text-sm text-slate-500">Page {page} of {totalPages}</span>
              <Button variant="secondary" size="sm" disabled={page === totalPages} onClick={() => setPage(p => p + 1)}>
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
