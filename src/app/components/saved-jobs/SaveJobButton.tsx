// Nút lưu và bỏ lưu việc làm

"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { FaHeart, FaRegHeart } from "react-icons/fa6";
import { toast } from "sonner";
import { useSavedJobsAuth } from "./SavedJobsAuth";

// Hiển thị trạng thái lưu và xử lý thao tác lưu việc
export function SaveJobButton({ jobId, onChange }: {
  jobId: string;
  onChange?: (saved: boolean) => void;
}) {
  const { isUser, userId } = useSavedJobsAuth();
  const router = useRouter();
  const [result, setResult] = useState<{ key: string; saved: boolean } | null>(null);
  const [busy, setBusy] = useState(false);
  const url = `${process.env.NEXT_PUBLIC_API_URL}/user/saved-jobs/${jobId}`;
  const key = userId ? url + ":" + userId : "";
  const ready = Boolean(key && result?.key === key);
  const saved = ready ? Boolean(result?.saved) : false;

  useEffect(() => {
    // Đọc trạng thái lưu của ứng viên khi nút hiển thị.
    const controller = new AbortController();
    if (isUser) {
      fetch(url, { credentials: "include", signal: controller.signal })
        .then((res) => res.json())
        .then((data) => {
          if (data.code !== "success") throw new Error(data.message);
          setResult({ key, saved: data.saved });
        })
        .catch((error) => {
          if (error.name !== "AbortError") toast.error("Không tải được trạng thái lưu");
        });
    }
    return () => controller.abort();
  }, [isUser, url, key]);

  // Lưu hoặc bỏ lưu việc và cập nhật nút
  const toggle = async () => {
    if (!isUser) {
      router.push("/user/login");
      return;
    }
    if (!ready || busy) return;
    setBusy(true);
    try {
      const res = await fetch(url, {
        // Chọn API lưu hoặc bỏ lưu theo trạng thái hiện tại.
        method: saved ? "DELETE" : "POST",
        credentials: "include",
      });
      const data = await res.json();
      if (data.code !== "success") throw new Error(data.message);
      setResult({ key, saved: !saved });
      onChange?.(!saved);
      toast.success(data.message);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Không lưu được công việc");
    } finally {
      setBusy(false);
    }
  };

  return (
    <button
      type="button"
      aria-label={saved ? "Bỏ lưu công việc" : "Lưu công việc"}
      aria-pressed={saved}
      disabled={busy || (isUser && !ready)}
      onClick={toggle}
      className={`inline-flex items-center justify-center gap-2 rounded-md border px-3 py-2 ${saved ? "text-red-600 border-red-300" : "text-slate-600 border-slate-300"}`}
    >
      {saved ? <FaHeart /> : <FaRegHeart />}
      {saved ? "Đã lưu" : "Lưu việc"}
    </button>
  );
}
