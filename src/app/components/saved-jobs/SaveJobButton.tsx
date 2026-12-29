"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { FaHeart, FaRegHeart } from "react-icons/fa6";
import { toast } from "sonner";
import { useSavedJobsAuth } from "./SavedJobsAuth";

export function SaveJobButton({ jobId, onChange, compact = false }: {
  jobId: string;
  onChange?: (saved: boolean) => void;
  compact?: boolean;
}) {
  const { isUser } = useSavedJobsAuth();
  const router = useRouter();
  const [saved, setSaved] = useState(false);
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const url = `${process.env.NEXT_PUBLIC_API_URL}/user/saved-jobs/${jobId}`;

  useEffect(() => {
    const controller = new AbortController();
    setReady(false);
    setSaved(false);
    if (isUser) {
      fetch(url, { credentials: "include", signal: controller.signal })
        .then((res) => res.json())
        .then((data) => {
          if (data.code !== "success") throw new Error(data.message);
          setSaved(data.saved);
          setReady(true);
        })
        .catch((error) => {
          if (error.name !== "AbortError") toast.error("Không tải được trạng thái lưu");
        });
    }
    return () => controller.abort();
  }, [isUser, url]);

  const toggle = async () => {
    if (!isUser) {
      router.push("/user/login");
      return;
    }
    if (!ready || busy) return;
    setBusy(true);
    try {
      const res = await fetch(url, {
        method: saved ? "DELETE" : "POST",
        credentials: "include",
      });
      const data = await res.json();
      if (data.code !== "success") throw new Error(data.message);
      setSaved(!saved);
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
      className={`inline-flex shrink-0 items-center justify-center gap-2 border ${compact ? "h-10 w-10 rounded-xl" : "rounded-md px-3 py-2"} ${saved ? "border-[#e3a9a6] bg-[#fff2f1] text-[#b83e36]" : "border-[#dce4e5] text-[#52636d] hover:border-[#087f8c] hover:text-[#075d67]"}`}
    >
      {saved ? <FaHeart /> : <FaRegHeart />}
      {!compact && (saved ? "Đã lưu" : "Lưu việc")}
    </button>
  );
}
