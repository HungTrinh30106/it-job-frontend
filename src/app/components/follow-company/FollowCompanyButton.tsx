// Nút theo dõi doanh nghiệp

"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { FaBell, FaRegBell } from "react-icons/fa6";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";

// Hiển thị và cập nhật trạng thái theo dõi
export function FollowCompanyButton({ companyId }: { companyId: string }) {
  const { isLogin, infoUser } = useAuth();
  const isUser = isLogin && Boolean(infoUser);
  const router = useRouter();
  const [result, setResult] = useState<{ key: string; following: boolean } | null>(null);
  const [busy, setBusy] = useState(false);
  const url = `${process.env.NEXT_PUBLIC_API_URL}/user/follow-companies/${companyId}`;
  const key = isUser ? url + ":" + infoUser?.id : "";
  const ready = Boolean(key && result?.key === key);
  const following = ready ? Boolean(result?.following) : false;

  useEffect(() => {
    // Hủy yêu cầu khi nút không còn được hiển thị.
    const controller = new AbortController();
    if (isUser) {
      fetch(url, { credentials: "include", signal: controller.signal })
        .then((res) => res.json())
        .then((data) => {
          if (data.code !== "success") throw new Error(data.message);
          setResult({ key, following: data.following });
        })
        .catch((err) => {
          if (err.name !== "AbortError") toast.error("Không tải được trạng thái theo dõi");
        });
    }
    return () => controller.abort();
  }, [isUser, url, key]);

  // Theo dõi hoặc hủy theo dõi doanh nghiệp
  const toggle = async () => {
    if (!isUser) {
      router.push("/user/login");
      return;
    }
    if (!ready || busy) return;
    setBusy(true);
    try {
      const res = await fetch(url, {
        method: following ? "DELETE" : "POST",
        credentials: "include",
      });
      const data = await res.json();
      if (data.code !== "success") throw new Error(data.message);
      setResult({ key, following: !following });
      toast.success(data.message);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Không cập nhật được theo dõi");
    } finally {
      setBusy(false);
    }
  };

  return (
    <button type="button" onClick={toggle} disabled={busy || (isUser && !ready)}
      aria-pressed={following}
      className="inline-flex items-center gap-2 rounded-md border border-blue-500 px-4 py-2 text-blue-700">
      {following ? <FaBell /> : <FaRegBell />}
      {following ? "Đang theo dõi" : "Theo dõi"}
    </button>
  );
}
