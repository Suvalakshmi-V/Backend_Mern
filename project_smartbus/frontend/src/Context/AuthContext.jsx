import { useState, useEffect, useCallback } from 'react';
import AuthContext from './AuthContextObject';
import { apiRequest } from '../Services/apiClient';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const saved = window.localStorage.getItem('smartbus_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');

  useEffect(() => {
    const token = window.localStorage.getItem('smartbus_token');
    if (!token) return;

    apiRequest('/auth/me')
      .then((res) => {
        if (res.user) {
          setUser(res.user);
          window.localStorage.setItem('smartbus_user', JSON.stringify(res.user));
        }
      })
      .catch((err) => {
        // Clear session if token is invalid or expired (401); keep if backend is offline
        if (err?.status === 401) {
          window.localStorage.removeItem('smartbus_token');
          window.localStorage.removeItem('smartbus_user');
          setUser(null);
        }
      });
  }, []);

  const login = useCallback(async (email, password) => {
    setAuthLoading(true);
    setAuthError('');
    try {
      const res = await apiRequest('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
      window.localStorage.setItem('smartbus_token', res.token);
      window.localStorage.setItem('smartbus_user', JSON.stringify(res.user));
      setUser(res.user);
      return res.user;
    } catch (err) {
      setAuthError(err.message);
      throw err;
    } finally {
      setAuthLoading(false);
    }
  }, []);

  const register = useCallback(async (name, email, password) => {
    setAuthLoading(true);
    setAuthError('');
    try {
      const res = await apiRequest('/auth/register', {
        method: 'POST',
        body: JSON.stringify({ name, email, password }),
      });
      window.localStorage.setItem('smartbus_token', res.token);
      window.localStorage.setItem('smartbus_user', JSON.stringify(res.user));
      setUser(res.user);
      return res.user;
    } catch (err) {
      setAuthError(err.message);
      throw err;
    } finally {
      setAuthLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    window.localStorage.removeItem('smartbus_token');
    window.localStorage.removeItem('smartbus_user');
    setUser(null);
    setAuthError('');
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        authLoading,
        authError,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
