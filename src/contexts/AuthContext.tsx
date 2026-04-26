import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { getDB } from '../db/database';
import type { User } from '../types';

interface AuthContextValue {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const DEMO_USERS: User[] = [
  { id: 'pessoa_admin', nome: 'Admin Gestor', email: 'admin@gestaoobras.com', perfil: 'ADMIN' },
  { id: 'pessoa_felipe', nome: 'Felipe Model', email: 'felipe@gestaoobras.com', perfil: 'ENGENHEIRO' },
  { id: 'pessoa_cesar', nome: 'Cesar Vargas', email: 'cesar@gestaoobras.com', perfil: 'PROPRIETARIO' },
];

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const db = await getDB();
        const session = await db.get('session', 'current');
        if (session?.user) {
          setUser(session.user);
        }
      } catch { }
      setIsLoading(false);
    })();
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    // Demo: any password works for demo users
    const found = DEMO_USERS.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (found || (email.length > 0 && password.length > 0)) {
      const loggedUser = found ?? { id: 'user_' + Date.now(), nome: email.split('@')[0], email, perfil: 'VIEWER' as const };
      setUser(loggedUser);
      try {
        const db = await getDB();
        await db.put('session', { key: 'current', user: loggedUser, timestamp: Date.now() });
      } catch { }
      return true;
    }
    return false;
  };

  const logout = async () => {
    setUser(null);
    try {
      const db = await getDB();
      await db.delete('session', 'current');
    } catch { }
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
