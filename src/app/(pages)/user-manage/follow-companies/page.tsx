// Doanh nghiệp đang theo dõi

"use client";

import Image from "next/image";
import type { PaginationData } from "@/types/api";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { Pagination } from "@/app/components/pagination/Pagination";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";

type FollowRecord = {
  _id: string;
  companyId: { _id: string; companyName: string; logo?: string; address?: string };
  createdAt: string;
};

// Tải và hiển thị doanh nghiệp đang theo dõi
function FollowedCompaniesContent() {
  const { isLogin, infoUser } = useAuth();
  const isUser = isLogin && Boolean(infoUser);
  const page = useSearchParams().get("page") || "1";
  const [companies, setCompanies] = useState<FollowRecord[]>([]);
  const [pagination, setPagination] = useState<PaginationData | null>(null);
  const [revision, setRevision] = useState(0);
  const requestKey = `${isUser}:${page}:${revision}`;
  const [loadedKey, setLoadedKey] = useState<string | null>(null);
  const loading = loadedKey !== requestKey;
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState("");
  const base = process.env.NEXT_PUBLIC_API_URL + "/user/follow-companies";

  useEffect(() => {
    if (!isUser) return;
    const controller = new AbortController();
    fetch(base + "?page=" + encodeURIComponent(page), {
      credentials: "include", signal: controller.signal,
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.code !== "success") throw new Error(data.message);
        setError("");
        setCompanies(data.companies);
        setPagination(data.pagination);
      })
      .catch((err) => {
        if (err.name !== "AbortError") setError("Không tải được danh sách công ty.");
      })
      .finally(() => { if (!controller.signal.aborted) setLoadedKey(requestKey); });
    return () => controller.abort();
  }, [isUser, page, base, requestKey]);

  // Gửi yêu cầu hủy theo dõi doanh nghiệp
  const unfollow = async (id: string) => {
    if (busyId) return;
    setBusyId(id);
    try {
      const res = await fetch(base + "/" + id, { method: "DELETE", credentials: "include" });
      const data = await res.json();
      if (data.code !== "success") throw new Error(data.message);
      toast.success(data.message);
      setRevision((n) => n + 1);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Không hủy được theo dõi");
    } finally {
      setBusyId("");
    }
  };

  if (!isUser) return <p>Vui lòng <Link className="text-blue-600" href="/user/login">đăng nhập</Link> bằng tài khoản ứng viên.</p>;
  if (loading) return <p>Đang tải...</p>;
  if (error) return <p role="alert">{error}</p>;
  return (
    <>
      {companies.length === 0 && <p>Bạn chưa theo dõi công ty nào trong trang này.</p>}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {companies.map((record) => (
          <article key={record._id} className="rounded-lg border bg-white p-5">
            {record.companyId.logo && <Image width={400} height={240} unoptimized src={record.companyId.logo || "/assets/images/bg-card.svg"} alt="" className="mb-3 h-16 w-16 object-contain" />}
            <h2 className="mb-3 text-lg font-bold">
              <Link className="text-blue-600" href={"/company/detail/" + record.companyId._id}>{record.companyId.companyName}</Link>
            </h2>
            <p className="mb-3">{record.companyId.address}</p>
            <button type="button" disabled={Boolean(busyId)} onClick={() => unfollow(record.companyId._id)}
              className="rounded-md border px-3 py-2">Hủy theo dõi</button>
          </article>
        ))}
      </div>
      <Pagination pagination={pagination} totalItemInPage={companies.length} />
    </>
  );
}

// Hiển thị doanh nghiệp đang theo dõi
export default function FollowedCompaniesPage() {
  return (
    <main className="contain py-10">
      <h1 className="mb-6 text-2xl font-bold">Công ty đang theo dõi</h1>
      <Suspense fallback={<p>Đang tải...</p>}><FollowedCompaniesContent /></Suspense>
    </main>
  );
}
