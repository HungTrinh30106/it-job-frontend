// Chuông thông báo và số mục chưa đọc

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { FaBell } from "react-icons/fa6";

export type NotificationRole = "user" | "company";
export const notificationChanged = "application-notifications-changed";

// Theo dõi số thông báo chưa đọc và mở trang thông báo
export function NotificationBell({ role }: { role: NotificationRole }) {
  const [count, setCount] = useState<{ key: string; unread: number } | null>(null);
  const pathname = usePathname();
  const key = role + ":" + pathname;
  const unread = count?.key === key ? count.unread : 0;

  useEffect(() => {
    // Hủy yêu cầu khi đổi trang hoặc tháo thành phần.
    const controller = new AbortController();
    // Lấy lại số thông báo chưa đọc
    const refresh = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/${role}/notifications/unread-count`, {
          credentials: "include", signal: controller.signal,
        });
        const data = await res.json();
        if (res.ok && data.code === "success" && !controller.signal.aborted) setCount({ key, unread: data.unread });
      } catch {
        // Thử lại ở lần làm mới tiếp theo.
      }
    };
    void refresh();
    // Làm mới mỗi phút khi tab đang hiển thị.
    const timer = window.setInterval(() => { if (!document.hidden) void refresh(); }, 60000);
    // Làm mới thông báo khi người dùng quay lại tab
    const onVisible = () => { if (!document.hidden) void refresh(); };
    // Làm mới số thông báo khi có thay đổi
    const onChanged = () => { void refresh(); };
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener(notificationChanged, onChanged);
    return () => {
      controller.abort();
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener(notificationChanged, onChanged);
    };
  }, [role, key]);

  return (
    <Link href={`/${role}-manage/notifications`} aria-label={`Thông báo, ${unread} chưa đọc`}
      className="relative inline-flex items-center px-3 text-white">
      <FaBell size={20} />
      {unread > 0 && <span className="absolute -right-1 -top-2 rounded-full bg-red-600 px-1.5 text-xs font-bold text-white">
        {unread > 99 ? "99+" : unread}
      </span>}
    </Link>
  );
}
