import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { authApi } from '../api';
import {
  saveToken, saveUser, getToken, getUser,
  removeToken, removeUser, decodeToken, isTokenExpired,
} from '../utils';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Rehydrate from localStorage on mount
  useEffect(() => {
    const token = getToken();
    const storedUser = getUser();
    if (token && storedUser && !isTokenExpired(token)) {
      setUser(storedUser);
    } else {
      removeToken();
      removeUser();
    }
    setLoading(false);
  }, []);

  const login = useCallback(async (credentials) => {
    const { data } = await authApi.login(credentials);
    const { token, user: backendUser } = data;
    if (!token) throw new Error(data.message || 'Login failed');
    const decoded = decodeToken(token);

    const userData = {
      id: backendUser?.id ?? decoded?.id ?? null,
      name: backendUser?.name || decoded?.name || credentials.email.split('@')[0],
      email: backendUser?.email || decoded?.sub || credentials.email,
      role: backendUser?.role || decoded?.role || 'USER',
      token,
    };

    saveToken(token);
    saveUser(userData);
    setUser(userData);
    return userData;
  }, []);

  const register = useCallback(async (payload) => {
    const { data } = await authApi.register(payload);
    return data;
  }, []);

  const logout = useCallback(() => {
    removeToken();
    removeUser();
    setUser(null);
  }, []);

  const isAdmin = user?.role === 'ADMIN';

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading, isAdmin }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
};
