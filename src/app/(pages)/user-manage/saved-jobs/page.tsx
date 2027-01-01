// Việc làm đã lưu

"use client";

import type { PaginationData } from "@/types/api";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { Pagination } from "@/app/components/pagination/Pagination";
import { SaveJobButton } from "@/app/components/saved-jobs/SaveJobButton";
import { useSavedJobsAuth } from "@/app/components/saved-jobs/SavedJobsAuth";
import { positionList, workingFormList } from "@/config/variable";

type SavedRecord = {
  _id: string;
  jobId: {
    _id: string;
    title: string;
    salaryMin?: number;
    salaryMax?: number;
    position?: string;
    workingForm?: string;
  };
  createdAt: string;
};

// Tải và hiển thị việc làm đã lưu
function SavedJobsContent() {
  const { isUser } = useSavedJobsAuth();
  const router = useRouter();
  const pathname = usePathname();
  const page = useSearchParams().get("page") || "1";
  const [jobs, setJobs] = useState<SavedRecord[]>([]);
  const [pagination, setPagination] = useState<PaginationData | null>(null);
  const [revision, setRevision] = useState(0);
  const requestKey = `${isUser}:${page}:${revision}`;
  const [loadedKey, setLoadedKey] = useState<string | null>(null);
  const loading = loadedKey !== requestKey;
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isUser) return;
    const controller = new AbortController();
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/user/saved-jobs?page=${encodeURIComponent(page)}`, {
      credentials: "include",
      signal: controller.signal,
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.code !== "success") throw new Error(data.message);
        setError("");
        setJobs(data.jobs);
        setPagination(data.pagination);
        if (String(data.pagination.currentPage) !== page) {
          const params = new URLSearchParams(window.location.search);
          if (data.pagination.currentPage === 1) params.delete("page");
          else params.set("page", String(data.pagination.currentPage));
          const query = params.toString();
          router.replace(query ? `${pathname}?${query}` : pathname);
        }
      })
      .catch((err) => {
        if (err.name !== "AbortError") setError("Không tải được danh sách việc đã lưu.");
      })
      .finally(() => { if (!controller.signal.aborted) setLoadedKey(requestKey); });
    return () => controller.abort();
  }, [isUser, page, requestKey, pathname, router]);

  // Cập nhật danh sách sau khi bỏ lưu việc
  const handleSavedChange = (jobId: string, saved: boolean) => {
    if (!saved) {
      setJobs((previous) => previous.filter((record) => record.jobId._id !== jobId));
    }
    setRevision((value) => value + 1);
  };

  if (!isUser) return <p>Vui lòng <Link className="text-blue-600" href="/user/login">đăng nhập</Link> bằng tài khoản ứng viên.</p>;
  if (loading && jobs.length === 0) return <p role="status">Đang tải...</p>;
  if (error) return <p role="alert">{error} <button type="button" className="text-blue-600 underline" onClick={() => setRevision((value) => value + 1)}>Thử lại</button></p>;
  return (
    <>
      {jobs.length === 0 && <p>Bạn chưa có công việc nào trong trang này.</p>}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {jobs.map((record) => (
          <article key={record._id} className="rounded-lg border bg-white p-5">
            <h2 className="mb-3 text-lg font-bold">
              <Link className="text-blue-600" href={`/job/detail/${record.jobId._id}`}>{record.jobId.title}</Link>
            </h2>
            <p className="mb-1 font-semibold text-blue-700">
              {record.jobId.salaryMin && record.jobId.salaryMax
                ? `${record.jobId.salaryMin.toLocaleString("vi-VN")} – ${record.jobId.salaryMax.toLocaleString("vi-VN")} USD`
                : record.jobId.salaryMin ? `Từ ${record.jobId.salaryMin.toLocaleString("vi-VN")} USD`
                : record.jobId.salaryMax ? `Đến ${record.jobId.salaryMax.toLocaleString("vi-VN")} USD` : "Thỏa thuận"}
            </p>
            <p className="mb-1">{positionList.find((item) => item.value === record.jobId.position)?.label ?? "Chưa cập nhật cấp bậc"}</p>
            <p className="mb-3">{workingFormList.find((item) => item.value === record.jobId.workingForm)?.label ?? "Chưa cập nhật hình thức"}</p>
            <p className="mb-3">Đã lưu ngày {new Date(record.createdAt).toLocaleDateString("vi-VN")}</p>
            <SaveJobButton jobId={record.jobId._id} onChange={(saved) => handleSavedChange(record.jobId._id, saved)} />
          </article>
        ))}
      </div>
      <Pagination pagination={pagination} totalItemInPage={jobs.length} />
    </>
  );
}

// Hiển thị việc làm đã lưu
export default function SavedJobsPage() {
  return (
    <main className="contain py-10">
      <h1 className="mb-6 text-2xl font-bold">Việc làm đã lưu</h1>
      <Suspense fallback={<p>Đang tải...</p>}><SavedJobsContent /></Suspense>
    </main>
  );
}
