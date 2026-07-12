import { useState } from "react";
import { logout } from "@/src/features/auth/api/authApi";
import { friendlyFirebaseError } from "@/src/shared/utils/firebaseError";
export function useLogoutMutation() {
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  async function mutate() {
    setError(null);
    setIsPending(true);
    try {
      await logout();
    } catch (nextError) {
      const message = friendlyFirebaseError(
        nextError,
        "Không thể đăng xuất. Vui lòng thử lại.",
      );
      setError(message);
      throw new Error(message);
    } finally {
      setIsPending(false);
    }
  }
  return { mutate, isPending, error };
}
