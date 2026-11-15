import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { authApi } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = sessionStorage.getItem('sc_currentUser');
    return saved ? JSON.parse(saved) : null;
  });
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = useCallback(async () => {
    try {
      const allUsers = await authApi.getAllUsers();
      setUsers(allUsers);
    } catch {
      // User may not be logged in or server not ready
    }
  }, []);

  // Restore session from token
  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem('sc_token');
      if (token) {
        try {
          const res = await authApi.getMe();
          if (res?.user) {
            setCurrentUser(res.user);
            sessionStorage.setItem('sc_currentUser', JSON.stringify(res.user));
            fetchUsers();
          }
        } catch {
          localStorage.removeItem('sc_token');
          sessionStorage.removeItem('sc_currentUser');
          setCurrentUser(null);
        }
      }
      setLoading(false);
    };

    initAuth();
  }, [fetchUsers]);

  // Keep sessionStorage in sync with currentUser
  useEffect(() => {
    if (currentUser) {
      sessionStorage.setItem('sc_currentUser', JSON.stringify(currentUser));
    } else {
      sessionStorage.removeItem('sc_currentUser');
    }
  }, [currentUser]);

  const login = async (email, password) => {
    try {
      const res = await authApi.login(email, password);
      localStorage.setItem('sc_token', res.token);
      setCurrentUser(res.user);
      sessionStorage.setItem('sc_currentUser', JSON.stringify(res.user));
      fetchUsers();
      return { ok: true, user: res.user };
    } catch (err) {
      return { ok: false, error: err.message || 'Login failed.' };
    }
  };

  const signup = async ({ name, email, password, role }) => {
    try {
      const res = await authApi.signup({ name, email, password, role });
      localStorage.setItem('sc_token', res.token);
      setCurrentUser(res.user);
      sessionStorage.setItem('sc_currentUser', JSON.stringify(res.user));
      fetchUsers();
      return { ok: true, user: res.user };
    } catch (err) {
      return { ok: false, error: err.message || 'Registration failed.' };
    }
  };

  const logout = () => {
    localStorage.removeItem('sc_token');
    sessionStorage.removeItem('sc_currentUser');
    setCurrentUser(null);
  };

  const updateProfile = async (updates) => {
    try {
      const res = await authApi.updateProfile(updates);
      setCurrentUser(res.user);
      setUsers((prev) => prev.map((u) => (u.id === res.user.id ? res.user : u)));
      return { ok: true, user: res.user };
    } catch (err) {
      return { ok: false, error: err.message || 'Update failed.' };
    }
  };

  return (
    <AuthContext.Provider value={{ users, currentUser, loading, login, signup, logout, updateProfile, fetchUsers }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
