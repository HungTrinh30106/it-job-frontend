// Chi tiết đơn ứng tuyển của ứng viên

"use client";
import type { ApplicationInfo } from "@/types/api";
import { cvStatusList, positionList, workingFormList } from "@/config/variable";
import { ApplicationHistory } from "@/app/components/applications/ApplicationHistory";
import Link from "next/link";
import { useEffect, useState } from "react";
import { toast } from "sonner";

// Tải và hiển thị chi tiết đơn ứng tuyển của ứng viên
export const Detail = (props: { id: string }) => {
  const { id } = props;
  const [cvDetail, setCvDetail] = useState<ApplicationInfo | null>(null);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/user/cv/detail/${id}`, {
      credentials: "include", // Gửi kèm cookie
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.code == "error") {
          toast.error(data.message);
        }
        if (data.code == "success") {
          setCvDetail(data.cvDetail);
        }
      });
  }, [id]);

  let position: (typeof positionList)[number] | undefined;
  let workingForm: (typeof positionList)[number] | undefined;
  if (cvDetail) {
    position = positionList.find((i) => i.value == cvDetail.position);
    workingForm = workingFormList.find((i) => i.value == cvDetail.workingForm);
  }

  return (
    <>
      {cvDetail && (
        <div className="border border-[#DEDEDE] rounded-[8px] p-[20px]">
          <div className="flex flex-wrap gap-[20px] items-center justify-between mb-[20px]">
            <h1 className="sm:w-auto w-[100%] font-[700] text-[20px] text-black">
              Thông tin CV
            </h1>
            <Link
              href="/user-manage/cv/list"
              className="font-[400] text-[14px] text-[#0088FF] underline"
            >
              Quay lại danh sách
            </Link>
          </div>
          <div className="font-[400] text-[16px] text-black mb-[10px]">
            Họ tên: <b>{cvDetail.fullName}</b>
          </div>
          <div className="font-[400] text-[16px] text-black mb-[10px]">
            Trạng thái: <b>{cvStatusList.find((item) => item.value === cvDetail.status)?.label ?? cvDetail.status}</b>
          </div>
          <div className="font-[400] text-[16px] text-black mb-[10px]">
            Email: <b>{cvDetail.email}</b>
          </div>
          <div className="font-[400] text-[16px] text-black mb-[10px]">
            Số điện thoại: <b>{cvDetail.phone}</b>
          </div>
          <ApplicationHistory items={cvDetail.statusHistory} />
          <h2 className="mb-[6px] mt-5 font-semibold">Thư ứng tuyển</h2>
          <p className="mb-[16px] whitespace-pre-wrap break-words text-[16px] text-black">
            {cvDetail.coverLetter || "Không có thư ứng tuyển"}
          </p>
          <div className="font-[400] text-[16px] text-black mb-[10px]">
            File CV:
          </div>
          <div className="bg-[#D9D9D9] w-full h-[736px]">
            <iframe src={cvDetail.fileCV} className="w-full h-full"></iframe>
          </div>
        </div>
      )}
      {cvDetail && (
        <div className="border border-[#DEDEDE] rounded-[8px] p-[20px] mt-[20px]">
          <h2 className="sm:w-auto w-[100%] font-[700] text-[20px] text-black mb-[20px]">
            Thông tin công việc
          </h2>
          <div className="font-[400] text-[16px] text-black mb-[10px]">
            Tên công việc: <b>{cvDetail.jobTitle}</b>
          </div>
          <div className="font-[400] text-[16px] text-black mb-[10px]">
            Mức lương:{" "}
            <b>
              {cvDetail.salaryMin.toLocaleString("en-US")}$ -{" "}
              {cvDetail.salaryMax.toLocaleString("en-US")}$
            </b>
          </div>
          <div className="font-[400] text-[16px] text-black mb-[10px]">
            Cấp bậc: <b>{position?.label}</b>
          </div>
          <div className="font-[400] text-[16px] text-black mb-[10px]">
            Hình thức làm việc: <b>{workingForm?.label}</b>
          </div>
          <div className="font-[400] text-[16px] text-black mb-[10px]">
              Công nghệ: <b>{cvDetail.technologies?.map((item) => typeof item === "string" ? item : item.name).join(", ")}</b>
          </div>
          <Link
            href={`/job/detail/${cvDetail.jobId}`}
            className="font-[400] text-[14px] text-[#0088FF] underline"
          >
            Xem chi tiết công việc
          </Link>
        </div>
      )}
    </>
  );
};
