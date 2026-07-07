import { useState, useEffect, useRef } from 'react';

export function useTimer(durationMinutes, onExpire) {
  const totalSeconds = durationMinutes * 60;
  const [remaining, setRemaining] = useState(totalSeconds);
  const callbackRef = useRef(onExpire);
  callbackRef.current = onExpire;

  useEffect(() => {
    if (remaining <= 0) { callbackRef.current?.(); return; }
    const id = setInterval(() => setRemaining((s) => s - 1), 1000);
    return () => clearInterval(id);
  }, [remaining]);

  const minutes = Math.floor(remaining / 60);
  const seconds = remaining % 60;
  const isWarning = remaining <= 60;
  const pct = (remaining / totalSeconds) * 100;

  return {
    display: `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`,
    remaining,
    total: totalSeconds,
    pct,
    isWarning,
  };
}
