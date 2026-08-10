import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { AuthUser, Role } from '@/types';
import { mockUsers } from '@/services/mockData';

interface AuthContextValue {
  user: AuthUser | null;
  switchRole: (role: Role) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() => {
    const stored = localStorage.getItem('jwt-panel-user');
    if (stored) {
      try {
        return JSON.parse(stored) as AuthUser;
      } catch {
        return null;
      }
    }
    return mockUsers[1];
  });

  const switchRole = useCallback((role: Role) => {
    const next = mockUsers.find((u) => u.role === role) ?? mockUsers[1];
    setUser(next);
    localStorage.setItem('jwt-panel-user', JSON.stringify(next));
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('jwt-panel-user');
  }, []);

  return (
    <AuthContext.Provider value={{ user, switchRole, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
