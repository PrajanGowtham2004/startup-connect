import { createContext, useContext, useEffect, useState } from 'react';
import { getItem, setItem, uid } from '../utils/storage';
import { seedUsers } from '../data/seed';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(() => getItem('users', seedUsers));
  const [currentUser, setCurrentUser] = useState(() => {
  const saved = sessionStorage.getItem('sc_currentUser');
  return saved ? JSON.parse(saved) : null;
});
  const [loading, setLoading] = useState(true);

  useEffect(() => { setItem('users', users); }, [users]);
  useEffect(() => {
  if (currentUser) {
    sessionStorage.setItem('sc_currentUser', JSON.stringify(currentUser));
  } else {
    sessionStorage.removeItem('sc_currentUser');
  }
}, [currentUser]);
  useEffect(() => { setLoading(false); }, []);

  const login = (email, password) => {
    const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (!user) return { ok: false, error: 'Invalid email or password.' };
    setCurrentUser(user);
    return { ok: true, user };
  };

  const signup = ({ name, email, password, role }) => {
    if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      return { ok: false, error: 'An account with this email already exists.' };
    }
    const newUser = {
      id: uid('u'), name, email, password, role,
      avatar: '', bio: '', location: '', website: '', linkedin: '',
      experience: '', skills: [], badges: [], status: role === 'entrepreneur' ? 'Looking for Investors' : 'Looking to Invest',
      ...(role === 'investor' ? { company: '', investmentRange: '', interestedIndustries: [] } : {}),
    };
    setUsers((u) => [...u, newUser]);
    setCurrentUser(newUser);
    return { ok: true, user: newUser };
  };

  const logout = () => setCurrentUser(null);

  const updateProfile = (updates) => {
    setCurrentUser((prev) => {
      const updated = { ...prev, ...updates };
      setUsers((all) => all.map((u) => (u.id === updated.id ? updated : u)));
      return updated;
    });
  };

  return (
    <AuthContext.Provider value={{ users, currentUser, loading, login, signup, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
