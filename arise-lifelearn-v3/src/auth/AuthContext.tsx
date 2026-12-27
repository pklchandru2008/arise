// MOCK AUTH. Stores a fake session in localStorage only.
// Replace the bodies of login/signup/logout with Supabase calls later; the interface stays the same.
import { createContext, useContext, useState, type ReactNode } from 'react';
import type { User } from '../types';

const STORAGE_KEY = 'lifelearn-mock-user';

interface AuthContextValue {
  user: User | null;
  login: (email: string, password: string) => { ok: boolean; error?: string };
  signup: (name: string, email: string, password: string) => { ok: boolean; error?: string };
  logout: () => void;
  updateProfile: (name: string, email: string) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function readStoredUser(): User | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as User) : null;
  } catch {
    return null;
  }
}

function saveUser(user: User | null) {
  if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  else localStorage.removeItem(STORAGE_KEY);
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(readStoredUser);

  const login: AuthContextValue['login'] = (email, password) => {
    if (!email.includes('@')) return { ok: false, error: 'Enter a valid email address.' };
    if (password.length < 6) return { ok: false, error: 'Password must be at least 6 characters.' };
    const next: User = { id: 'mock-' + email, name: email.split('@')[0], email };
    saveUser(next);
    setUser(next);
    return { ok: true };
  };

  const signup: AuthContextValue['signup'] = (name, email, password) => {
    if (!name.trim()) return { ok: false, error: 'Enter your name.' };
    if (!email.includes('@')) return { ok: false, error: 'Enter a valid email address.' };
    if (password.length < 6) return { ok: false, error: 'Password must be at least 6 characters.' };
    const next: User = { id: 'mock-' + email, name: name.trim(), email };
    saveUser(next);
    setUser(next);
    return { ok: true };
  };

  const logout = () => {
    saveUser(null);
    setUser(null);
  };

  const updateProfile = (name: string, email: string) => {
    if (!user) return;
    const next: User = { ...user, name, email };
    saveUser(next);
    setUser(next);
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
