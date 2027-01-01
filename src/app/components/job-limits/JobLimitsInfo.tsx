// Hiển thị hạn ứng tuyển và số lượng tuyển
import { useCurrentTime } from "@/hooks/useCurrentTime";

// Hiển thị thông tin hạn ứng tuyển và số lượng
export function JobLimitsInfo({ item }: { item: {
  applicationDeadline?: string | null; openings?: number | null; isExpired?: boolean;
} }) {
  const deadline = item.applicationDeadline ? new Date(item.applicationDeadline) : null;
  const now = useCurrentTime(Boolean(item.applicationDeadline));
  const valid = deadline && Number.isFinite(deadline.getTime());
  if (!valid && !item.openings) return null;
  return (
    <div className="my-2 text-sm text-slate-700">
      {valid && <div>Hạn ứng tuyển{" "}
        {new Intl.DateTimeFormat("vi-VN", { timeZone: "Asia/Ho_Chi_Minh", dateStyle: "short", timeStyle: "short" }).format(deadline)}
        {(item.isExpired || (now !== null && deadline.getTime() <= now)) && <strong className="ml-2 text-red-700">Hết hạn</strong>}
      </div>}
      {item.openings && <div>Số lượng tuyển {item.openings}</div>}
    </div>
  );
}
