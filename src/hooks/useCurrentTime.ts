// Cập nhật thời gian cho các nhãn hạn ứng tuyển khi trang đang mở.
import { useEffect, useState } from "react";

// Chỉ bật bộ đếm khi có thời hạn cần theo dõi.
export function useCurrentTime(enabled: boolean) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    if (!enabled) return;
    const update = () => setNow(Date.now());
    const first = window.setTimeout(update, 0);
    const interval = window.setInterval(update, 30_000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(interval);
    };
  }, [enabled]);
  return now;
}
