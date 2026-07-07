import { cn } from '../../utils';

export default function ProgressBar({ value, max, className, colorClass = 'bg-indigo-500' }) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <div className={cn('w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden', className)}>
      <div
        className={cn('h-full rounded-full transition-all duration-500', colorClass)}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
