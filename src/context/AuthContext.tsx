import React, { createContext, useContext, useState } from 'react';
import { type User } from '../types';

type AuthContextType = {
  user: User | null;
  login: (id: string, name: string, role: User['role']) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  function login(id: string, name: string, role: User['role']) {
    setUser({ id, name, role });
  }
  function logout() { setUser(null); }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be inside AuthProvider');
  return ctx;
}