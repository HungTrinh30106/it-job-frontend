// Thông báo của doanh nghiệp

import { Suspense } from "react";
import { NotificationList } from "@/app/components/notifications/NotificationList";

// Hiển thị thông báo của doanh nghiệp
export default function Page() {
  return <main className="contain py-10">
    <h1 className="mb-6 text-2xl font-bold">Thông báo</h1>
    <Suspense fallback={<p>Đang tải...</p>}><NotificationList role="company" /></Suspense>
  </main>;
}
