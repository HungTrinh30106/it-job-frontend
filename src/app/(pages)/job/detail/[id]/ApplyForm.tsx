"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { FileUpload } from "@/app/components/uploadFile/FileUpload";
import { toast } from "sonner";

type Candidate = { fullName: string; email: string; phone?: string };
type AuthState = "loading" | "guest" | "candidate" | "error";

export const ApplyForm = ({ jobId }: { jobId: string }) => {
  const [auth, setAuth] = useState<AuthState>("loading");
  const [candidate, setCandidate] = useState<Candidate | null>(null);
  const [phone, setPhone] = useState("");
  const [files, setFiles] = useState<any[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setAuth("loading");
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/check`, {
      credentials: "include", signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) throw new Error("Không thể kiểm tra đăng nhập");
        return response.json();
      })
      .then((data) => {
        if (data.code === "success" && data.infoUser) {
          setCandidate(data.infoUser);
          setPhone(data.infoUser.phone || "");
          setAuth("candidate");
        } else {
          setCandidate(null);
          setAuth("guest");
        }
      })
      .catch(() => { if (!controller.signal.aborted) setAuth("error"); });
    return () => controller.abort();
  }, [attempt]);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const file = files[0]?.file;
    if (!(file instanceof File)) {
      toast.error("Vui lòng tải lên file CV PDF!");
      return;
    }
    if (submitting) return;
    const form = new FormData();
    form.append("jobId", jobId);
    form.append("phone", phone);
    form.append("fileCV", file);
    setSubmitting(true);
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/job/apply`, {
        method: "POST", credentials: "include", body: form,
      });
      const data = await response.json();
      if (!response.ok || data.code !== "success") {
        toast.error(data.message || "Không thể gửi đơn ứng tuyển");
        return;
      }
      toast.success(data.message);
      setFiles([]);
    } catch {
      toast.error("Không thể kết nối máy chủ, vui lòng thử lại");
    } finally {
      setSubmitting(false);
    }
  };

  if (auth === "loading") return <p role="status">Đang kiểm tra đăng nhập...</p>;
  if (auth === "error") return <p>Không thể kiểm tra đăng nhập. <button type="button" className="text-[#0088FF] underline" onClick={() => setAttempt((n) => n + 1)}>Thử lại</button></p>;
  if (auth === "guest" || !candidate) {
    const returnTo = `/job/detail/${jobId}#boxApply`;
    return <p>Vui lòng <Link className="font-semibold text-[#0088FF] underline" href={`/user/login?returnTo=${encodeURIComponent(returnTo)}`}>đăng nhập ứng viên</Link> để gửi CV.</p>;
  }

  return (
    <form onSubmit={submit} className="grid gap-[15px]">
      <div className="text-[14px] text-[#121212]">
        <p>Họ tên <strong>{candidate.fullName}</strong></p>
        <p>Email <strong>{candidate.email}</strong></p>
      </div>
      <label className="grid gap-1 text-[14px] font-medium">
        Số điện thoại *
        <input type="tel" required pattern="0[0-9]{9}" title="Nhập 10 chữ số, bắt đầu bằng 0"
          value={phone} onChange={(event) => setPhone(event.target.value)}
          className="h-[46px] rounded-[4px] border border-[#DEDEDE] px-[20px]" />
      </label>
      <div>
        <p className="mb-1 text-[14px] font-medium">File CV dạng PDF *</p>
        <FileUpload files={files} onUpdateFiles={setFiles} name="fileCV" required
          labelIdle="Chọn file CV" acceptedFileTypes={["application/pdf"]} />
      </div>
      <button type="submit" disabled={submitting}
        className="h-[48px] rounded-[4px] bg-[#0088FF] font-bold text-white disabled:opacity-60">
        {submitting ? "Đang gửi..." : "Gửi CV ứng tuyển"}
      </button>
    </form>
  );
};
