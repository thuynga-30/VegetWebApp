
import { Platform } from "react-native";
import Constants from "expo-constants";

const DEV_HOST =
  /^(localhost|127\.0\.0\.1|\[::1\]|\d{1,3}(\.\d{1,3}){3}|.+\.local)$/i;

function normalizeUrl(url: string): string {
  return url.replace(/\/+$/, "");
}


export function getApiBaseUrl(): string {
  const port = process.env.EXPO_PUBLIC_API_PORT || "3000";

  // 1. WEB: ưu tiên URL riêng của Web
  if (Platform.OS === "web") {
    const webUrl = process.env.EXPO_PUBLIC_API_URL_WEB;

    if (webUrl) {
      return normalizeUrl(webUrl);
    }

    if (typeof window !== "undefined" && window.location) {
      const { protocol, hostname, origin } = window.location;

      // Web chạy HTTPS: gọi API qua reverse proxy cùng origin.
      // Ví dụ: https://172.20.10.7:3443/api
      if (protocol === "https:") {
        return `${origin}/api`;
      }

      // Web chạy HTTP trong môi trường local.
      if (DEV_HOST.test(hostname)) {
        return `http://${hostname}:${port}`;
      }

      return `${origin}/api`;
    }

    return `http://localhost:${port}`;
  }

  // 2. ANDROID / IOS: ưu tiên URL riêng của ứng dụng native
  const nativeUrl = process.env.EXPO_PUBLIC_API_URL_NATIVE;

  if (nativeUrl) {
    return normalizeUrl(nativeUrl);
  }

  // Android Emulator: 10.0.2.2 trỏ về máy tính đang chạy emulator.
  if (Platform.OS === "android") {
    return `http://10.0.2.2:${port}`;
  }

  // iOS Simulator / thiết bị khác: thử lấy host chạy Expo Metro.
  const hostUri = Constants.expoConfig?.hostUri ?? "";
  const host = hostUri.split(":")[0];

  if (host) {
    return `http://${host}:${port}`;
  }

  return `http://localhost:${port}`;
}

export const API_BASE_URL = getApiBaseUrl();
