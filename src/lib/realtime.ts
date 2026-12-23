import { io, type Socket } from "socket.io-client";
import { API_BASE_URL } from "./config";

export type Topic = "orders" | "cart" | "stock" | "approvals" | "farms";

type Listener = { topics: Topic[]; callback: () => void };

const listeners = new Set<Listener>();
let socket: Socket | null = null;

/** Đăng ký nhận tín hiệu; trả về hàm hủy đăng ký */
export function subscribe(topics: Topic[], callback: () => void) {
  const listener = { topics, callback };
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function notifyListeners(topic?: Topic) {
  listeners.forEach((listener) => {
    // Không truyền topic nghĩa là tải lại tất cả
    if (!topic || listener.topics.includes(topic)) {
      listener.callback();
    }
  });
}

export function connectRealtime(token: string | null) {
  disconnectRealtime();

  // API có thể nằm sau đường dẫn /api (reverse proxy), socket phải đi cùng đường đó
  const url = new URL(API_BASE_URL);
  const prefix = url.pathname.replace(/\/+$/, "");

  socket = io(`${url.protocol}//${url.host}`, {
    path: `${prefix}/socket.io`,
    transports: ["polling", "websocket"],
    auth: token ? { token } : {},
  });

  let connectedBefore = false;
  socket.on("connect", () => {
    // Kết nối lại sau khi mất mạng: tải lại để bù tín hiệu đã lỡ
    if (connectedBefore) notifyListeners();
    connectedBefore = true;
  });

  socket.on("data:changed", (message: { topic: Topic }) => {
    notifyListeners(message.topic);
  });
}

export function disconnectRealtime() {
  socket?.disconnect();
  socket = null;
}
