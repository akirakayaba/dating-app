import React, { createContext, useContext, useState, ReactNode } from 'react';

interface AuthContextType {
  token: string | null;
  memberId: number | null;
  setAuth: (token: string) => void;
  clearAuth: () => void;
}

const AuthContext = createContext<AuthContextType>({
  token: null,
  memberId: null,
  setAuth: () => {},
  clearAuth: () => {},
});

function decodeJwtPayload(token: string): { id: number; email: string } | null {
  try {
    const base64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    return JSON.parse(atob(base64));
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [memberId, setMemberId] = useState<number | null>(null);

  const setAuth = (t: string) => {
    const payload = decodeJwtPayload(t);
    setToken(t);
    setMemberId(payload?.id ?? null);
  };

  const clearAuth = () => {
    setToken(null);
    setMemberId(null);
  };

  return (
    <AuthContext.Provider value={{ token, memberId, setAuth, clearAuth }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
