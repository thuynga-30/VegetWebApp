import { useEffect, useRef } from "react";
import { subscribe, type Topic } from "@/lib/realtime";

/** Gọi onChange khi server báo một trong các topic đã thay đổi */
export function useRealtime(topics: Topic[], onChange: () => void) {
  const callbackRef = useRef(onChange);
  callbackRef.current = onChange;

  const key = topics.join(",");

  useEffect(() => {
    if (!key) return;

    let timer: ReturnType<typeof setTimeout> | undefined;
    const unsubscribe = subscribe(key.split(",") as Topic[], () => {
      // Nhiều tín hiệu đến liên tiếp thì chỉ tải lại một lần
      clearTimeout(timer);
      timer = setTimeout(() => callbackRef.current(), 300);
    });

    return () => {
      clearTimeout(timer);
      unsubscribe();
    };
  }, [key]);
}
