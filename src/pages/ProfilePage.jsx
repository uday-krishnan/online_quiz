import { motion } from 'framer-motion';
import { User, Mail, Shield, Trophy, TrendingUp, CheckCircle, Calendar } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useUserAttempts } from '../hooks/useQuizData';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import ProgressBar from '../components/ui/ProgressBar';
import { getScoreBg, calcPct, formatDate } from '../utils';

export default function ProfilePage() {
  const { user } = useAuth();
  const { data: attempts = [] } = useUserAttempts();

  const avgScore = attempts.length
    ? Math.round(attempts.reduce((s, a) => s + (a.percentage ?? calcPct(a.score, a.totalQuestions)), 0) / attempts.length)
    : 0;

  const best = attempts.length
    ? Math.max(...attempts.map((a) => a.percentage ?? calcPct(a.score, a.totalQuestions)))
    : 0;

  const passRate = attempts.length
    ? Math.round((attempts.filter((a) => (a.percentage ?? calcPct(a.score, a.totalQuestions)) >= 50).length / attempts.length) * 100)
    : 0;

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">My Account</h1>

      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <Card className="flex items-center gap-5 flex-wrap">
          <div className="w-16 h-16 rounded-2xl bg-indigo-600 flex items-center justify-center text-white text-2xl font-black shrink-0">
            {user?.name?.[0]?.toUpperCase() || 'U'}
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="text-xl font-bold truncate">{user?.name}</h2>
            <p className="text-sm text-slate-400 flex items-center gap-1.5 mt-0.5 truncate">
              <Mail className="w-3.5 h-3.5 shrink-0" /> {user?.email}
            </p>
            <div className="mt-2 flex items-center gap-2">
              <Badge color={user?.role === 'ADMIN' ? 'indigo' : 'slate'}>
                <Shield className="w-3 h-3" /> {user?.role || 'USER'}
              </Badge>
              {user?.role === 'ADMIN' && (
                <span className="text-xs text-indigo-500 font-semibold bg-indigo-50 dark:bg-indigo-950 px-2 py-0.5 rounded">
                  Platform Administrator
                </span>
              )}
            </div>
          </div>
        </Card>
      </motion.div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Attempts', value: attempts.length, icon: Trophy, color: 'text-indigo-500' },
          { label: 'Avg Score', value: `${avgScore}%`, icon: TrendingUp, color: 'text-emerald-500' },
          { label: 'Best Score', value: `${Math.round(best)}%`, icon: Trophy, color: 'text-amber-500' },
          { label: 'Pass Rate', value: `${passRate}%`, icon: CheckCircle, color: 'text-purple-500' },
        ].map(({ label, value, icon: Icon, color }) => (
          <Card key={label} className="text-center py-5">
            <Icon className={`w-5 h-5 mx-auto mb-2 ${color}`} />
            <p className="text-xl font-bold">{value}</p>
            <p className="text-xs text-slate-400 mt-0.5">{label}</p>
          </Card>
        ))}
      </div>

      {/* Recent Attempts Progress */}
      {attempts.length > 0 && (
        <Card>
          <h3 className="font-semibold mb-4 text-base">Recent Quiz Performance</h3>
          <div className="space-y-3">
            {attempts.slice(0, 5).map((a) => {
              const pct = a.percentage != null ? Math.round(a.percentage) : calcPct(a.score, a.totalQuestions);
              return (
                <div key={a.attemptId || a.id} className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="truncate max-w-[70%] font-medium">{a.quizTitle || `Quiz #${a.quizId}`}</span>
                    <span className="font-bold text-slate-600 dark:text-slate-300">{pct}% ({a.score}/{a.totalMarks || a.totalQuestions} marks)</span>
                  </div>
                  <ProgressBar value={pct} max={100} colorClass={getScoreBg(a.score, a.totalMarks || a.totalQuestions || 1)} />
                </div>
              );
            })}
          </div>
        </Card>
      )}
    </div>
  );
}
