import { motion } from 'framer-motion';
import { Trophy, Medal, TrendingUp, BookOpen, Star } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLeaderboard } from '../hooks/useQuizData';
import Card from '../components/ui/Card';
import { SkeletonCard } from '../components/ui/Skeleton';
import EmptyState from '../components/ui/EmptyState';

const container = { hidden: {}, show: { transition: { staggerChildren: 0.05 } } };
const item = { hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } };

const RANK_STYLES = {
  1: { card: 'border-2 border-amber-300/60 bg-amber-50/60 dark:bg-amber-900/10', icon: '🥇' },
  2: { card: 'border-2 border-slate-300/60 bg-slate-50/60 dark:bg-slate-800/30', icon: '🥈' },
  3: { card: 'border-2 border-orange-300/60 bg-orange-50/60 dark:bg-orange-900/10', icon: '🥉' },
};

export default function LeaderboardPage() {
  const { user } = useAuth();
  const { data: leaderboard = [], isLoading } = useLeaderboard();

  // Valid entries with attempts
  const validLeaderboard = leaderboard.filter(
    (e) => e.name && e.name !== 'Unknown' && e.attemptCount > 0
  );

  const top3 = validLeaderboard.slice(0, 3);

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <div className="text-center">
          <div className="w-16 h-16 rounded-2xl bg-amber-50 dark:bg-amber-900/30 flex items-center justify-center mx-auto mb-3">
            <Trophy className="w-8 h-8 text-amber-500" />
          </div>
          <h1 className="text-2xl font-bold">Platform Leaderboard</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Top performers ranked by total score and quiz attempts</p>
        </div>
      </motion.div>

      {isLoading ? (
        <div className="space-y-3">{[1, 2, 3, 4, 5].map(i => <SkeletonCard key={i} />)}</div>
      ) : validLeaderboard.length === 0 ? (
        <EmptyState icon={Trophy} title="No rankings yet" description="Complete a quiz to appear on the platform leaderboard." />
      ) : (
        <>
          {/* Top 3 Podium (if at least 2 users) */}
          {top3.length >= 2 && (
            <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-3 gap-3">
              {[top3[1], top3[0], top3[2]].map((entry, i) => {
                if (!entry) return <div key={i} />;
                const rank = i === 1 ? 1 : i === 0 ? 2 : 3;
                const style = RANK_STYLES[rank] || RANK_STYLES[3];
                const isCurrentUser = String(entry.userId) === String(user?.id);
                return (
                  <motion.div key={entry.userId} variants={item} className={`card p-4 text-center ${style.card} ${rank === 1 ? 'scale-105' : ''} ${isCurrentUser ? 'ring-2 ring-indigo-500' : ''}`}>
                    <div className="text-2xl mb-1">{style.icon}</div>
                    <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-black mx-auto mb-2">
                      {entry.name?.[0]?.toUpperCase()}
                    </div>
                    <p className="font-bold text-sm truncate">{entry.name}{isCurrentUser && ' (You)'}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{entry.attemptCount} attempts</p>
                    <div className="mt-2 pt-2 border-t border-[rgb(var(--color-border))]">
                      <p className="text-lg font-black text-indigo-600 dark:text-indigo-400">{entry.totalScore}</p>
                      <p className="text-xs text-slate-400">total pts</p>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          )}

          {/* Full Rankings */}
          <div>
            <h2 className="font-bold mb-4 flex items-center gap-2">
              <Medal className="w-4 h-4 text-indigo-500" /> Complete Rankings
            </h2>
            <motion.div variants={container} initial="hidden" animate="show" className="space-y-2">
              {validLeaderboard.map((entry, idx) => {
                const rank = entry.rank || idx + 1;
                const isCurrentUser = String(entry.userId) === String(user?.id);
                return (
                  <motion.div key={entry.userId} variants={item}>
                    <Card className={`flex items-center gap-4 py-3 px-4 ${isCurrentUser ? 'border-indigo-400 dark:border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20' : ''}`}>
                      {/* Rank */}
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-black shrink-0 ${
                        rank === 1 ? 'bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300' :
                        rank === 2 ? 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300' :
                        rank === 3 ? 'bg-orange-100 dark:bg-orange-900/40 text-orange-700 dark:text-orange-300' :
                        'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                      }`}>
                        {rank}
                      </div>

                      {/* Avatar */}
                      <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
                        {entry.name?.[0]?.toUpperCase()}
                      </div>

                      {/* Name & Details */}
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-sm truncate">
                          {entry.name} {isCurrentUser && <span className="text-indigo-500 text-xs font-bold">(You)</span>}
                        </p>
                        <p className="text-xs text-slate-400 flex items-center gap-3 flex-wrap">
                          <span className="flex items-center gap-1">
                            <BookOpen className="w-3 h-3" /> {entry.attemptCount} attempts
                          </span>
                          <span className="flex items-center gap-1">
                            <TrendingUp className="w-3 h-3" /> {entry.avgScore} avg
                          </span>
                          {entry.bestScore != null && (
                            <span className="flex items-center gap-1">
                              <Star className="w-3 h-3 text-amber-400" /> Best: {entry.bestScore}
                            </span>
                          )}
                        </p>
                      </div>

                      {/* Score */}
                      <div className="text-right shrink-0">
                        <p className="font-black text-lg text-indigo-600 dark:text-indigo-400">{entry.totalScore}</p>
                        <p className="text-xs text-slate-400">points</p>
                      </div>
                    </Card>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </>
      )}
    </div>
  );
}
