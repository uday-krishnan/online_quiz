import { jwtDecode } from 'jwt-decode';
import { TOKEN_KEY, USER_KEY } from '../constants';

export const saveToken = (token) => localStorage.setItem(TOKEN_KEY, token);
export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const removeToken = () => localStorage.removeItem(TOKEN_KEY);

export const saveUser = (user) => localStorage.setItem(USER_KEY, JSON.stringify(user));
export const getUser = () => {
  try { return JSON.parse(localStorage.getItem(USER_KEY)); }
  catch { return null; }
};
export const removeUser = () => localStorage.removeItem(USER_KEY);

export const decodeToken = (token) => {
  try { return jwtDecode(token); }
  catch { return null; }
};

export const isTokenExpired = (token) => {
  const decoded = decodeToken(token);
  if (!decoded?.exp) return true;
  return decoded.exp * 1000 < Date.now();
};

export const cn = (...classes) => classes.filter(Boolean).join(' ');

export const formatDate = (dateString) => {
  if (!dateString) return '—';
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric',
  });
};

export const formatDuration = (minutes) => {
  if (!minutes) return '—';
  if (minutes < 60) return `${minutes} min`;
  return `${Math.floor(minutes / 60)}h ${minutes % 60}m`;
};

export const calcPct = (score, total) => Math.min(100, Math.round((score / (total || 1)) * 100));

export const getScoreColor = (score, total) => {
  const pct = calcPct(score, total);
  if (pct >= 80) return 'text-emerald-500';
  if (pct >= 50) return 'text-amber-500';
  return 'text-red-500';
};

export const getScoreBg = (score, total) => {
  const pct = calcPct(score, total);
  if (pct >= 80) return 'bg-emerald-500';
  if (pct >= 50) return 'bg-amber-500';
  return 'bg-red-500';
};
