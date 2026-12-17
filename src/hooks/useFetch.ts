import { useState, useEffect, useCallback, useRef } from "react";
import { errMessage } from "@/lib/errors";
import { useRealtime } from "@/hooks/useRealtime";
import type { Topic } from "@/lib/realtime";

interface UseFetchState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

export function useFetch<T>(
  fetchFn: () => Promise<T>,
  deps: unknown[] = [],
  topics: Topic[] = []
): UseFetchState<T> & { refetch: () => void } {
  const [state, setState] = useState<UseFetchState<T>>({ data: null, loading: true, error: null });
  const [reloadKey, setReloadKey] = useState(0);
  const fetchRef = useRef(fetchFn);
  fetchRef.current = fetchFn;
  // Chỉ nhận kết quả của lần gọi mới nhất
  const requestId = useRef(0);

  const refetch = useCallback(() => setReloadKey((k) => k + 1), []);

  useEffect(() => {
    const id = ++requestId.current;
    setState((s) => ({ ...s, loading: true, error: null }));

    fetchFn()
      .then((res) => {
        if (id !== requestId.current) return;
        setState({ data: res, loading: false, error: null });
      })
      .catch((err) => {
        if (id !== requestId.current) return;
        console.warn("useFetch error:", err);
        setState({ data: null, loading: false, error: errMessage(err, "Có lỗi xảy ra") });
      });

    return () => {
      requestId.current++;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, reloadKey]);

  // Tải lại ngầm khi có tín hiệu: không hiện "Đang tải", lỗi thì giữ dữ liệu cũ
  useRealtime(topics, () => {
    const id = ++requestId.current;
    fetchRef
      .current()
      .then((res) => {
        if (id !== requestId.current) return;
        setState({ data: res, loading: false, error: null });
      })
      .catch((err) => {
        if (id !== requestId.current) return;
        console.warn("useFetch realtime error:", err);
        setState((s) => ({ ...s, loading: false }));
      });
  });

  return { ...state, refetch };
}
