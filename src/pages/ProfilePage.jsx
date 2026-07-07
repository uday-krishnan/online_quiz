import { motion } from 'framer-motion';
import { User, Mail, Shield, Trophy, TrendingUp } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useUserAttempts, useQuizzes } from '../hooks/useQuizData';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import ProgressBar from '../components/ui/ProgressBar';
import { getScoreBg, calcPct } from '../utils';

export default function ProfilePage() {
  const { user } = useAuth();
  const { data: attempts = [] } = useUserAttempts(user?.id);
  const { data: quizzes = [] } = useQuizzes();

  const avgScore = attempts.length
    ? Math.round(attempts.reduce((s, a) => s + calcPct(a.score, a.totalQuestions), 0) / attempts.length)
    : 0;
  const best = attempts.length
    ? Math.max(...attempts.map((a) => calcPct(a.score, a.totalQuestions)))
    : 0;

  const passRate = attempts.length
    ? Math.round((attempts.filter((a) => calcPct(a.score, a.totalQuestions) >= 50).length / attempts.length) * 100)
    : 0;

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">Profile</h1>

      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <Card className="flex items-center gap-5 flex-wrap">
          <div className="w-16 h-16 rounded-2xl bg-indigo-600 flex items-center justify-center text-white text-2xl font-black shrink-0">
            {user?.name?.[0]?.toUpperCase()}
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold">{user?.name}</h2>
            <p className="text-sm text-slate-400 flex items-center gap-1.5 mt-0.5"><Mail className="w-3.5 h-3.5" />{user?.email}</p>
            <div className="mt-2">
              <Badge color={user?.role === 'ADMIN' ? 'indigo' : 'slate'}>
                <Shield className="w-3 h-3" /> {user?.role || 'USER'}
              </Badge>
            </div>
          </div>
        </Card>
      </motion.div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Attempts', value: attempts.length, icon: Trophy, color: 'text-indigo-500' },
          { label: 'Avg Score', value: `${avgScore}%`, icon: TrendingUp, color: 'text-emerald-500' },
          { label: 'Best Score', value: `${best}%`, icon: Trophy, color: 'text-amber-500' },
          { label: 'Pass Rate', value: `${passRate}%`, icon: User, color: 'text-purple-500' },
        ].map(({ label, value, icon: Icon, color }) => (
          <Card key={label} className="text-center py-5">
            <Icon className={`w-5 h-5 mx-auto mb-2 ${color}`} />
            <p className="text-xl font-bold">{value}</p>
            <p className="text-xs text-slate-400 mt-0.5">{label}</p>
          </Card>
        ))}
      </div>

      {/* Score progress */}
      {attempts.length > 0 && (
        <Card>
          <h3 className="font-semibold mb-4">Score Overview</h3>
          <div className="space-y-3">
            {attempts.slice(0, 5).map((a) => {
              const quiz = quizzes.find((q) => q.id === a.quizId);
              const pct = calcPct(a.score, a.totalQuestions);
              return (
                <div key={a.id} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="truncate max-w-[70%]">{quiz?.title || `Quiz #${a.quizId}`}</span>
                    <span className="font-semibold">{pct}/100</span>
                  </div>
                  <ProgressBar value={pct} max={100} colorClass={getScoreBg(a.score, a.totalQuestions || 1)} />
                </div>
              );
            })}
          </div>
        </Card>
      )}
    </div>
  );
}
