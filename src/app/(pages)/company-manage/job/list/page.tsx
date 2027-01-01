// Quản lý tin tuyển dụng

"use client";

import type { PaginationData, JobInfo } from "@/types/api";
import { Pagination } from "@/app/components/pagination/Pagination";
import { positionList, workingFormList } from "@/config/variable";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { FaBriefcase, FaUserTie } from "react-icons/fa";
import { toast } from "sonner";
import { JobLimitsInfo } from "@/app/components/job-limits/JobLimitsInfo";

// Tải dữ liệu và hiển thị quản lý tin tuyển dụng
function PageContent() {
  const [jobList, setJobList] = useState<JobInfo[]>([]);
  const [pagination, setPagination] = useState<PaginationData | null>(null);
  const searchParams = useSearchParams();
  const page = searchParams.get("page") || "1";
  const status = searchParams.get("status") || "";
  const router = useRouter();
  const pathname = usePathname();
  const [count, setCount] = useState(0);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/company/job/list?page=${page}&status=${encodeURIComponent(status)}`.replace(/&status=$/, ""), {
      credentials: "include", // Giữ và cho phép gửi cookie từ frontend lên backend
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.code == "error") {
          toast.error(data.message);
        }
        if (data.code == "success") {
          setJobList(data.jobs);
          setPagination(data.pagination);
        }
      });
  }, [page, status, count]);

  const labels: Record<string, string> = {
    draft: "Bản nháp", published: "Đang tuyển", paused: "Tạm dừng", closed: "Đã đóng",
  };
  const actions: Record<string, string[]> = {
    draft: ["published", "closed"], published: ["paused", "closed"],
    paused: ["published", "closed"], closed: [],
  };
  const actionLabels: Record<string, string> = {
    published: "Xuất bản / mở lại", paused: "Tạm dừng", closed: "Đóng tin",
  };

  // Lọc tin theo trạng thái trên URL
  const filterStatus = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("page");
    if (value) params.set("status", value);
    else params.delete("status");
    router.push(pathname + (params.size ? "?" + params.toString() : ""));
  };

  // Gửi yêu cầu đổi trạng thái tin tuyển dụng
  const changeStatus = async (id: string, next: string) => {
    if (next === "closed" && !confirm("Đóng tin? Tin đã đóng không thể mở lại.")) return;
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/company/job/status/${id}`, {
        method: "PATCH", credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: next }),
      });
      const data = await res.json();
      if (data.code !== "success") throw new Error(data.message);
      toast.success(data.message);
      setCount((n) => n + 1);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Không cập nhật được trạng thái");
    }
  };

  // Xác nhận và gửi yêu cầu xóa tin
  const handleDelete = (id: string) => {
    const isConfirm = confirm("Bạn có chắc chắn muốn xóa công việc này?");
    if (isConfirm) {
      fetch(`${process.env.NEXT_PUBLIC_API_URL}/company/job/delete/${id}`, {
        method: "DELETE",
        credentials: "include", // Giữ và cho phép gửi cookie từ frontend lên backend
      })
        .then((res) => res.json())
        .then((data) => {
          if (data.code == "error") {
            toast.error(data.message);
          }
          if (data.code == "success") {
            toast.success(data.message);
            setCount(count + 1);
          }
        });
    }
  };

  return (
    <>
      {/* Quản lý công việc */}
      <div className="py-[60px]">
        <div className="contain">
          <div className="mb-[20px] flex items-center justify-between flex-wrap gap-[20px]">
            <h1 className="font-[700] sm:text-[28px] text-[24px] text-[#121212]">
              Quản lý công việc
            </h1>
            <Link
              href="/company-manage/job/create"
              className="bg-[#0088FF] rounded-[4px] font-[400] text-[14px] text-white py-[8px] px-[20px]"
            >
              Thêm mới
            </Link>
          </div>
          <label className="mb-5 block">
            Trạng thái
            <select className="ml-3 rounded border bg-white px-3 py-2" value={status}
              onChange={(e) => filterStatus(e.target.value)}>
              <option value="">Tất cả</option>
              {Object.entries(labels).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
            </select>
          </label>
          <div className="grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-[20px]">
            {jobList.map((item) => {
              const position = positionList.find(
                (i) => i.value === item.position,
              );
              const workingForm = workingFormList.find(
                (i) => i.value === item.workingForm,
              );

              return (
                <div
                  key={item.id}
                  className="border-[1px] border-[#DEDEDE] rounded-[8px] card-item"
                >
                  <div className="py-[20px] px-[16px] text-center inner-body">
                    <div className="mb-3 font-semibold text-blue-700">{labels[item.status] || "Đang tuyển"}</div>
                    <JobLimitsInfo item={item} />
                    <h3 className="font-[700] text-[18px] text-[#121212] line-clamp-2 mb-[12px]">
                      {item.title}
                    </h3>
                    <div className="font-[600] text-[16px] text-[#0088FF] mb-[6px]">
                      {item.salaryMin.toLocaleString("vi-VN")}$ -{" "}
                      {item.salaryMax.toLocaleString("vi-VN")}$
                    </div>
                    <div className="flex items-center justify-center gap-x-[8px] mb-[6px] font-[400] text-[14px] text-[#121212]">
                      <FaUserTie className="text-[16px]" /> {position?.label}
                    </div>
                    <div className="flex items-center justify-center gap-x-[8px] mb-[6px] font-[400] text-[14px] text-[#121212]">
                      <FaBriefcase className="text-[16px]" />
                      {workingForm?.label}
                    </div>
                    <div className="mt-[12px] flex flex-wrap items-center justify-center gap-[8px]">
                      {item.technologies.map(
                        (itemTech: string, indexTech: number) => {
                          return (
                            <div
                              key={indexTech}
                              className="border-[1px] border-[#DEDEDE] rounded-[20px] py-[6px] px-[16px] font-[400] text-[12px] text-[#414042]"
                            >
                              {itemTech}
                            </div>
                          );
                        },
                      )}
                    </div>
                    <div className="mt-[20px] flex flex-wrap justify-center gap-[12px]">
                      <Link
                        href={`/company-manage/job/edit/${item.id}`}
                        className="bg-[#FFB200] text-black rounded-[4px] py-[8px] px-[20px] font-[400] text-[14px] inline-block"
                      >
                        Sửa
                      </Link>
                      {item.status === "draft" && <button
                        onClick={() => handleDelete(item.id)}
                        className="bg-[#FF0000] text-white rounded-[4px] py-[8px] px-[20px] font-[400] text-[14px] inline-block cursor-pointer"
                      >
                        Xóa
                      </button>}
                      {(actions[item.status] || []).map((next) => (
                        <button key={next} onClick={() => changeStatus(item.id, next)}
                          className="rounded bg-blue-100 px-3 py-2 text-blue-800">
                          {actionLabels[next]}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <Pagination
            pagination={pagination}
            totalItemInPage={jobList.length}
          />
        </div>
      </div>
      {/* Hết Quản lý công việc */}
    </>
  );
}

// Hiển thị quản lý tin tuyển dụng
export default function Page() {
  return (
    <Suspense fallback={<div className="py-[60px] text-center">Đang tải...</div>}>
      <PageContent />
    </Suspense>
  );
}
