import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { connectRealtime, disconnectRealtime } from "@/lib/realtime";
import { getToken } from "@/lib/storage";

/** Mở kết nối thời gian thực; kết nối lại khi đăng nhập hoặc đăng xuất */
export function RealtimeConnection() {
  const { user, ready } = useAuth();
  const userId = user?.id;

  useEffect(() => {
    if (!ready) return;

    let cancelled = false;
    getToken().then((token) => {
      if (!cancelled) connectRealtime(userId ? token : null);
    });

    return () => {
      cancelled = true;
      disconnectRealtime();
    };
  }, [ready, userId]);

  return null;
}
