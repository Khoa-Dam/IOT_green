import { useAuth } from "@/src/providers/AuthProvider";
export function useAuthUserQuery() {
  return useAuth();
}
