// Danh sách đơn ứng tuyển phía doanh nghiệp

"use client";

import type { PaginationData, ApplicationInfo } from "@/types/api";
import { Pagination } from "@/app/components/pagination/Pagination";
import { cvStatusList, positionList, workingFormList } from "@/config/variable";
import { applicationStatusActionLabels } from "@/app/components/applications/ApplicationHistory";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import {
  FaBriefcase,
  FaCalendar,
  FaCircleCheck,
  FaEnvelope,
  FaEye,
  FaPhone,
  FaUserTie,
} from "react-icons/fa6";
import { toast } from "sonner";

// Tải dữ liệu và hiển thị danh sách đơn ứng tuyển phía doanh nghiệp
function PageContent() {
  const [cvList, setCvList] = useState<ApplicationInfo[]>([]);
  const [pagination, setPagination] = useState<PaginationData | null>(null);
  const searchParams = useSearchParams();
  const page = searchParams.get("page") || "1";
  const [count, setCount] = useState(0);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/company/cv/list?page=${page}`, {
      credentials: "include", // Giữ và cho phép gửi cookie từ frontend lên backend
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.code == "error") {
          toast.error(data.message);
        }
        if (data.code == "success") {
          setCvList(data.cvList);
          setPagination(data.pagination);
        }
      });
  }, [page, count]);

  // Gửi yêu cầu đổi trạng thái đơn ứng tuyển
  const handleChangeStatus = async (id: string, status: string) => {
    if (updatingId) return;
    setUpdatingId(id);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/company/cv/change-status/${id}`, {
        method: "PATCH",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const data = await res.json();
      if (!res.ok || data.code !== "success") throw new Error(data.message);
      toast.success(data.message);
      setCount((value) => value + 1);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Không đổi được trạng thái");
      setCount((value) => value + 1);
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <>
      {/* Quản lý công việc */}
      <div className="py-[60px]">
        <div className="contain">
          <h1 className="font-[700] sm:text-[28px] text-[24px] text-[#121212] mb-[20px]">
            Quản lý CV
          </h1>
          {cvList && (
            <div className="grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-[20px]">
              {cvList.map((item) => {
                const position = positionList.find(
                  (i) => i.value == item.position,
                );
                const workingForm = workingFormList.find(
                  (i) => i.value == item.workingForm,
                );
                const status = cvStatusList.find((i) => i.value == item.status);
                return (
                  <div
                    key={item.id}
                    className="border-[1px] border-[#DEDEDE] rounded-[8px] card-item"
                  >
                    <div className="py-[20px] px-[16px] text-center inner-body">
                      <h3 className="font-[700] text-[18px] text-[#121212] line-clamp-2 mb-[12px]">
                        {item.jobTitle}
                      </h3>
                      <div className="flex items-center justify-center gap-x-[8px] mb-[6px] font-[400] text-[14px] text-[#121212]">
                        Ứng viên: <b>{item.fullName}</b>
                      </div>
                      <div className="flex items-center justify-center gap-x-[8px] mb-[6px] font-[400] text-[14px] text-[#121212]">
                        <FaEnvelope className="text-[16px]" /> {item.email}
                      </div>
                      <div className="flex items-center justify-center gap-x-[8px] mb-[6px] font-[400] text-[14px] text-[#121212]">
                        <FaPhone className="text-[16px]" /> {item.phone}
                      </div>
                      <div className="flex items-center justify-center gap-x-[8px] mb-[6px] font-[400] text-[14px] text-[#121212]">
                        <FaCalendar className="text-[16px]" /> {item.createdAt}
                      </div>
                      <div className="font-[600] text-[16px] text-[#0088FF] mb-[6px]">
                        {item.salaryMin.toLocaleString("en-US")}$ -{" "}
                        {item.salaryMax.toLocaleString("en-US")}$
                      </div>
                      <div className="flex items-center justify-center gap-x-[8px] mb-[6px] font-[400] text-[14px] text-[#121212]">
                        <FaUserTie className="text-[16px]" /> {position?.label}
                      </div>
                      <div className="flex items-center justify-center gap-x-[8px] mb-[6px] font-[400] text-[14px] text-[#121212]">
                        <FaBriefcase className="text-[16px]" />{" "}
                        {workingForm?.label}
                      </div>
                      <div
                        className={
                          "flex items-center justify-center gap-x-[8px] mb-[6px] font-[400] text-[14px] " +
                          (item.viewed ? "" : "text-[#FF0000]")
                        }
                      >
                        <FaEye className="text-[16px]" />{" "}
                        {item.viewed ? "Đã xem" : "Chưa xem"}
                      </div>
                      <div
                        className={`flex items-center justify-center gap-x-[8px] mb-[6px] font-[400] text-[14px]`}
                        style={{
                          color: status?.color,
                        }}
                      >
                        <FaCircleCheck className="text-[16px]" />{" "}
                        {status?.label}
                      </div>
                      <div className="mt-[20px] flex justify-center flex-wrap gap-[8px]">
                        <Link
                          href={`/company-manage/cv/detail/${item.id}`}
                          className="bg-[#0088FF] text-white rounded-[4px] py-[8px] px-[20px] font-[400] text-[14px] inline-block"
                        >
                          Xem
                        </Link>
                        {/* Chỉ hiện các vòng được backend cho phép. */}
                        {(item.allowedNextStatuses ?? []).map((next: string) => (
                          <button
                            key={next}
                            disabled={Boolean(updatingId)}
                            onClick={() => void handleChangeStatus(item.id, next)}
                            className={(next === "rejected" ? "bg-[#FF5100]" : "bg-[#0088FF]") + " text-white rounded-[4px] py-[8px] px-[20px] text-[14px] disabled:opacity-60"}
                          >
                            {applicationStatusActionLabels[next] ?? next}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
          <Pagination pagination={pagination} totalItemInPage={cvList.length} />
        </div>
      </div>
      {/* Hết Quản lý công việc */}
    </>
  );
}

// Hiển thị danh sách đơn ứng tuyển phía doanh nghiệp
export default function Page() {
  return (
    <Suspense fallback={<div className="py-[60px] text-center">Đang tải...</div>}>
      <PageContent />
    </Suspense>
  );
}
