// Danh sách và thao tác đọc thông báo

"use client";

import type { PaginationData } from "@/types/api";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Pagination } from "@/app/components/pagination/Pagination";
import { notificationChanged, type NotificationRole } from "./NotificationBell";
import { getApplicationStatusLabel } from "@/app/components/applications/ApplicationHistory";

type Notification = {
  id: string;
  applicationId: string;
  type: "application_received" | "application_status_changed" | "application_withdrawn";
  status?: string;
  jobTitle?: string;
  createdAt: string;
  readAt: string | null;
};

// Chọn nội dung thông báo theo loại và trạng thái
const messageFor = (item: Notification) => {
  if (item.type === "application_received") return "Có đơn ứng tuyển mới.";
  if (item.type === "application_withdrawn") return "Ứng viên đã rút đơn ứng tuyển.";
  if (item.status === "approved") return "Đơn ứng tuyển của bạn đã được duyệt.";
  if (item.status === "rejected") return "Đơn ứng tuyển của bạn đã bị từ chối.";
  if (item.status === "initial") return "Đơn ứng tuyển của bạn đã chuyển về chờ xét.";
  if (item.status) return `Đơn ứng tuyển của bạn đã chuyển sang ${getApplicationStatusLabel(item.status)}.`;
  return "Trạng thái đơn ứng tuyển của bạn đã thay đổi.";
};

// Tải danh sách và xử lý thao tác đọc thông báo
export function NotificationList({ role }: { role: NotificationRole }) {
  const router = useRouter();
  const pathname = usePathname();
  const page = useSearchParams().get("page") || "1";
  const [items, setItems] = useState<Notification[]>([]);
  const [pagination, setPagination] = useState<PaginationData | null>(null);
  const [revision, setRevision] = useState(0);
  const requestKey = `${role}:${page}:${revision}`;
  const [loadedKey, setLoadedKey] = useState<string | null>(null);
  const loading = loadedKey !== requestKey;
  const [error, setError] = useState("");
  const [opening, setOpening] = useState<string | null>(null);

  useEffect(() => {
    // Tải thông báo theo trang và hủy khi không còn cần.
    const controller = new AbortController();
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/${role}/notifications?page=${encodeURIComponent(page)}`, {
      credentials: "include", signal: controller.signal,
    }).then(async (res) => {
      const data = await res.json();
      if (!res.ok || data.code !== "success") throw new Error();
      setError("");
      setItems(data.notifications);
      setPagination(data.pagination);
      if (String(data.pagination.currentPage) !== page) {
        const params = new URLSearchParams(window.location.search);
        if (data.pagination.currentPage === 1) params.delete("page");
        else params.set("page", String(data.pagination.currentPage));
        const query = params.toString();
        router.replace(query ? `${pathname}?${query}` : pathname);
      }
    }).catch(() => {
      if (!controller.signal.aborted) setError("Không tải được thông báo.");
    }).finally(() => { if (!controller.signal.aborted) setLoadedKey(requestKey); });
    return () => controller.abort();
  }, [role, page, requestKey, pathname, router]);

  // Đánh dấu đã đọc và mở chi tiết đơn
  const open = async (item: Notification) => {
    if (opening) return;
    setOpening(item.id);
    try {
      // Đánh dấu đã đọc trước khi mở chi tiết đơn.
      if (!item.readAt) {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/${role}/notifications/${item.id}/read`, {
          method: "PATCH", credentials: "include",
        });
        const data = await res.json();
        if (!res.ok || data.code !== "success") throw new Error(data.message);
        window.dispatchEvent(new Event(notificationChanged));
      }
      router.push(`/${role}-manage/cv/detail/${item.applicationId}`);
    } catch {
      toast.error("Không đánh dấu được thông báo. Vui lòng thử lại.");
    } finally {
      setOpening(null);
    }
  };

  if (loading) return <p role="status">Đang tải thông báo...</p>;
  if (error) return <p role="alert">{error} <button className="text-blue-600 underline" onClick={() => setRevision((n) => n + 1)}>Thử lại</button></p>;
  return (
    <>
      {items.length === 0 && <p>Chưa có thông báo.</p>}
      <div className="grid gap-3">
        {items.map((item) => (
          <button key={item.id} type="button" disabled={Boolean(opening)} onClick={() => void open(item)}
            className={`rounded-lg border p-4 text-left ${item.readAt ? "bg-white" : "border-blue-300 bg-blue-50"}`}>
            <span className="block font-semibold">{messageFor(item)}</span>
            {item.jobTitle && <span className="block text-sm">{item.jobTitle}</span>}
            <span className="text-sm text-slate-600">
              {item.readAt ? "Đã đọc" : "Chưa đọc"} · {new Date(item.createdAt).toLocaleString("vi-VN")}
            </span>
          </button>
        ))}
      </div>
      <Pagination pagination={pagination} totalItemInPage={items.length} />
    </>
  );
}
