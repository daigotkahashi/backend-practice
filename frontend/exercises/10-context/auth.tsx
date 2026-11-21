import { type ReactNode } from "react";

export type AuthUser = { name: string };

export type AuthValue = {
  user: AuthUser | null;
  login: (name: string) => void;
  logout: () => void;
};

// TODO: createContext で Context を作る（初期値は null にして、Provider の外を見分ける）

export function AuthProvider({ children }: { children: ReactNode }) {
  // TODO
  return <>{children}</>;
}

export function useAuth(): AuthValue {
  // TODO
  throw new Error("TODO: useAuth を実装する");
}
