// Biểu mẫu nộp đơn ứng tuyển

"use client";

import type { UploadEntry } from "@/types/api";
import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { FileUpload } from "@/app/components/uploadFile/FileUpload";
import { toast } from "sonner";

type Candidate = { fullName: string; email: string; phone?: string };
type AuthState = "loading" | "guest" | "candidate" | "error";

// Thu thập thông tin và gửi hồ sơ ứng tuyển
export const ApplyForm = ({ jobId }: { jobId: string }) => {
  const [auth, setAuth] = useState<AuthState>("loading");
  const [candidate, setCandidate] = useState<Candidate | null>(null);
  const [phone, setPhone] = useState("");
  const [coverLetter, setCoverLetter] = useState("");
  const [files, setFiles] = useState<UploadEntry[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [applicationId, setApplicationId] = useState<string | null>(null);
  const [check, setCheck] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    // Kiểm tra phiên đăng nhập trước khi cho nộp đơn.
    const controller = new AbortController();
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

  useEffect(() => {
    // Chỉ kiểm tra đơn hiện có khi đã đăng nhập bằng tài khoản ứng viên.
    if (auth !== "candidate") return;
    const controller = new AbortController();
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/job/apply/status/${jobId}`, {
      credentials: "include", signal: controller.signal,
    }).then(async (response) => {
      const data = await response.json();
      if (!response.ok || data.code !== "success" || (data.applied && !data.applicationId)) throw new Error();
      setApplicationId(data.applicationId || null);
      setCheck("ready");
    }).catch(() => { if (!controller.signal.aborted) setCheck("error"); });
    return () => controller.abort();
  }, [auth, jobId, attempt]);

  // Đặt lại trạng thái khi người dùng yêu cầu kiểm tra lại.
  const retry = () => {
    setAuth("loading");
    setCheck("loading");
    setApplicationId(null);
    setAttempt((value) => value + 1);
  };

  // Gửi CV, thông tin liên hệ và thư ứng tuyển
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const file = files[0] && "file" in files[0] ? files[0].file : null;
    if (!(file instanceof File)) {
      toast.error("Vui lòng tải lên file CV PDF!");
      return;
    }
    if (submitting) return;
    // Gửi tệp CV và các trường văn bản bằng FormData.
    const form = new FormData();
    form.append("jobId", jobId);
    form.append("phone", phone);
    form.append("fileCV", file);
    if (coverLetter.trim()) form.append("coverLetter", coverLetter.trim());
    setSubmitting(true);
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/job/apply`, {
        method: "POST", credentials: "include", body: form,
      });
      const data = await response.json();
      if (!response.ok || data.code !== "success") {
        if (response.status === 409 && data.applicationId) setApplicationId(data.applicationId);
        else if (response.status === 409) retry();
        toast.error(data.message || "Không thể gửi đơn ứng tuyển");
        return;
      }
      toast.success(data.message);
      setFiles([]);
      setCoverLetter("");
      if (data.applicationId) setApplicationId(data.applicationId);
    } catch {
      toast.error("Không thể kết nối máy chủ, vui lòng thử lại");
    } finally {
      setSubmitting(false);
    }
  };

  if (auth === "loading") return <p role="status">Đang kiểm tra đăng nhập...</p>;
    if (auth === "error") return <p>Không thể kiểm tra đăng nhập. <button type="button" className="text-[#0088FF] underline" onClick={retry}>Thử lại</button></p>;
  if (auth === "guest" || !candidate) {
    const returnTo = `/job/detail/${jobId}#boxApply`;
    return <p>Vui lòng <Link className="font-semibold text-[#0088FF] underline" href={`/user/login?returnTo=${encodeURIComponent(returnTo)}`}>đăng nhập ứng viên</Link> để gửi CV.</p>;
  }

  if (check === "loading") return <p role="status">Đang kiểm tra đơn ứng tuyển...</p>;
    if (check === "error") return <p>Không thể kiểm tra đơn ứng tuyển. <button type="button" className="text-[#0088FF] underline" onClick={retry}>Thử lại</button></p>;
  if (applicationId) return <p>Bạn đã ứng tuyển công việc này. <Link className="font-semibold text-[#0088FF] underline" href={`/user-manage/cv/detail/${applicationId}`}>Xem đơn đã gửi</Link></p>;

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
      <label className="grid gap-1 text-[14px] font-medium">
        Thư ứng tuyển (tùy chọn)
        <textarea
          value={coverLetter}
          onChange={(event) => setCoverLetter(event.target.value)}
          maxLength={2000}
          rows={5}
          aria-describedby="cover-letter-count"
          placeholder="Giới thiệu vì sao bạn phù hợp với vị trí này..."
          className="rounded-[4px] border border-[#DEDEDE] p-[12px] font-normal"
        />
      </label>
      <p id="cover-letter-count" className="text-right text-[12px] text-slate-600">
        {coverLetter.length}/2000 ký tự
      </p>
      <button type="submit" disabled={submitting}
        className="h-[48px] rounded-[4px] bg-[#0088FF] font-bold text-white disabled:opacity-60">
        {submitting ? "Đang gửi..." : "Gửi CV ứng tuyển"}
      </button>
    </form>
  );
};
