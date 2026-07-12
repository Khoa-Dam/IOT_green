import type { PropsWithChildren } from "react";
import { AuthProvider } from "@/src/providers/AuthProvider";
export function AppProviders({ children }: PropsWithChildren) {
  return <AuthProvider>{children}</AuthProvider>;
}
