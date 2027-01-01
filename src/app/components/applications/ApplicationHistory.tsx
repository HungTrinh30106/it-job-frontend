// Lịch sử chuyển vòng của một đơn ứng tuyển
import { cvStatusList } from "@/config/variable";

export type ApplicationHistoryItem = {
  fromStatus: string | null;
  toStatus: string;
  actorRole: "user" | "company";
  changedAt: string;
};

// Dùng chung tên trạng thái trên danh sách, lịch sử và thông báo.
export const getApplicationStatusLabel = (status: string) =>
  cvStatusList.find((item) => item.value === status)?.label ?? status;

export const applicationStatusActionLabels: Record<string, string> = {
  initial: "Mở lại đơn",
  approved: "Cho qua sơ tuyển",
  technical_interview: "Chuyển phỏng vấn kỹ thuật",
  hr_interview: "Chuyển phỏng vấn nhân sự",
  offer: "Gửi đề nghị nhận việc",
  hired: "Xác nhận đã tuyển",
  rejected: "Từ chối",
};

// Hiển thị các mốc đã được ghi của đơn ứng tuyển.
export function ApplicationHistory({ items }: { items?: ApplicationHistoryItem[] }) {
  return (
    <section className="mt-5 rounded-lg border border-slate-200 bg-white p-5">
      <h2 className="mb-3 text-lg font-semibold text-slate-900">Lịch sử xét tuyển</h2>
      {!items?.length ? (
        <p className="text-sm text-slate-600">Chưa có lịch sử được ghi cho đơn này.</p>
      ) : (
        <ol className="space-y-3">
          {items.map((item, index) => (
            <li key={index} className="border-l-2 border-blue-400 pl-3">
              <p className="font-medium text-slate-900">
                {item.fromStatus ? getApplicationStatusLabel(item.fromStatus) + " → " : ""}
                {getApplicationStatusLabel(item.toStatus)}
              </p>
              <p className="text-sm text-slate-600">
                {item.actorRole === "user" ? "Ứng viên" : "Doanh nghiệp"} · {new Date(item.changedAt).toLocaleString("vi-VN")}
              </p>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
