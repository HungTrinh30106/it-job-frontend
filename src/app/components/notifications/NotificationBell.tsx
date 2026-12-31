"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { FaBell } from "react-icons/fa6";

export type NotificationRole = "user" | "company";
export const notificationChanged = "application-notifications-changed";

export function NotificationBell({ role }: { role: NotificationRole }) {
  const [unread, setUnread] = useState(0);
  const pathname = usePathname();

  useEffect(() => {
    const controller = new AbortController();
    setUnread(0);
    const refresh = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/${role}/notifications/unread-count`, {
          credentials: "include", signal: controller.signal,
        });
        const data = await res.json();
        if (res.ok && data.code === "success" && !controller.signal.aborted) setUnread(data.unread);
      } catch {
        // Thử lại ở lần làm mới tiếp theo.
      }
    };
    void refresh();
    const timer = window.setInterval(() => { if (!document.hidden) void refresh(); }, 60000);
    const onVisible = () => { if (!document.hidden) void refresh(); };
    const onChanged = () => { void refresh(); };
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener(notificationChanged, onChanged);
    return () => {
      controller.abort();
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener(notificationChanged, onChanged);
    };
  }, [role, pathname]);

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
