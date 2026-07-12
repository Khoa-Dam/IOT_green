export function friendlyFirebaseError(
  error: unknown,
  fallback = "Thao tác thất bại. Vui lòng thử lại.",
) {
  const firebaseError = error as { code?: string; message?: string };
  const code = firebaseError?.code ?? "";
  const message = String(firebaseError?.message ?? "").toLowerCase();
  if (
    code.includes("invalid-credential") ||
    code.includes("wrong-password") ||
    code.includes("user-not-found")
  )
    return "Email hoặc mật khẩu không đúng.";
  if (code.includes("invalid-email")) return "Email không hợp lệ.";
  if (code.includes("too-many-requests"))
    return "Bạn thử quá nhiều lần. Vui lòng chờ rồi thử lại.";
  if (
    code.includes("permission-denied") ||
    message.includes("permission_denied")
  )
    return "Tài khoản chưa có quyền đọc hoặc ghi dữ liệu này.";
  if (
    code.includes("network") ||
    message.includes("network") ||
    message.includes("offline")
  )
    return "Không thể kết nối Firebase. Vui lòng kiểm tra mạng.";
  return fallback;
}
