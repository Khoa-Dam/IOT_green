import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  type User,
} from "firebase/auth";
import { auth } from "@/src/config/firebase";
import type { AuthUser } from "@/src/features/auth/types";
export function mapFirebaseUser(user: User | null): AuthUser | null {
  if (!user) return null;
  return { uid: user.uid, email: user.email };
}
export function subscribeAuthUser(onUser: (user: AuthUser | null) => void) {
  return onAuthStateChanged(auth, (user) => onUser(mapFirebaseUser(user)));
}
export async function loginWithEmailPassword(email: string, password: string) {
  const credential = await signInWithEmailAndPassword(
    auth,
    email.trim(),
    password,
  );
  return mapFirebaseUser(credential.user);
}
export function logout() {
  return signOut(auth);
}
