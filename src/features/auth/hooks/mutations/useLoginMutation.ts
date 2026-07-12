import { useState } from "react";
import { loginWithEmailPassword } from "@/src/features/auth/api/authApi";
import { friendlyFirebaseError } from "@/src/shared/utils/firebaseError";
export function useLoginMutation() {
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  async function mutate(input: { email: string; password: string }) {
    setError(null);
    setIsPending(true);
    try {
      await loginWithEmailPassword(input.email, input.password);
    } catch (nextError) {
      const message = friendlyFirebaseError(
        nextError,
        "Không thể đăng nhập. Vui lòng thử lại.",
      );
      setError(message);
      throw new Error(message);
    } finally {
      setIsPending(false);
    }
  }
  return { mutate, isPending, error };
}
