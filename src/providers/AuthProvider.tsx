import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type PropsWithChildren,
} from "react";
import { subscribeAuthUser } from "@/src/features/auth/api/authApi";
import type { AuthUser } from "@/src/features/auth/types";
type AuthContextValue = { user: AuthUser | null; isCheckingAuth: boolean };
const AuthContext = createContext<AuthContextValue | null>(null);
export function AuthProvider({ children }: PropsWithChildren) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  useEffect(
    () =>
      subscribeAuthUser((nextUser) => {
        setUser(nextUser);
        setIsCheckingAuth(false);
      }),
    [],
  );
  const value = useMemo(
    () => ({ user, isCheckingAuth }),
    [user, isCheckingAuth],
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error("useAuth must be used inside AuthProvider");
  return value;
}
