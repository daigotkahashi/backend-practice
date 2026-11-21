import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

export type AuthUser = { name: string };

export type AuthValue = {
  user: AuthUser | null;
  login: (name: string) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const login = useCallback((name: string) => setUser({ name }), []);
  const logout = useCallback(() => setUser(null), []);
  const value = useMemo(() => ({ user, login, logout }), [user, login, logout]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthValue {
  const value = useContext(AuthContext);
  if (value === null) throw new Error("useAuth は AuthProvider の中で使ってください");
  return value;
}
