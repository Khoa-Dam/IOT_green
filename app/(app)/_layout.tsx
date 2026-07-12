import { Redirect, Stack, type Href } from "expo-router";

import { useAuthUserQuery } from "@/src/features/auth/hooks/queries/useAuthUserQuery";
import { LoadingState } from "@/src/shared/components/LoadingState";

const LOGIN_ROUTE = "/(auth)/login" as Href;

export default function AppLayout() {
  const { user, isCheckingAuth } = useAuthUserQuery();

  if (isCheckingAuth)
    return <LoadingState message="Đang kiểm tra phiên đăng nhập..." />;
  if (!user) return <Redirect href={LOGIN_ROUTE} />;

  return <Stack screenOptions={{ headerShown: false }} />;
}
