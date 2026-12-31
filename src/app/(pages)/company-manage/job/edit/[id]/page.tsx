// Chỉnh sửa tin tuyển dụng

import Link from "next/link";
import { JobEditForm } from "./JobEditForm";

// Hiển thị chỉnh sửa tin tuyển dụng
export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <>
      {/* Thêm mới công việc */}
      <div className="py-[60px]">
        <div className="contain">
          <div className="border border-[#DEDEDE] rounded-[8px] p-[20px]">
            <div className="flex flex-wrap gap-[20px] items-center justify-between mb-[20px]">
              <h1 className="sm:w-auto w-[100%] font-[700] text-[20px] text-black">
                Chỉnh sửa công việc
              </h1>
              <Link
                href="/company-manage/job/list"
                className="font-[400] text-[14px] text-[#0088FF] underline"
              >
                Quay lại danh sách
              </Link>
            </div>
            <JobEditForm id={id} />
          </div>
        </div>
      </div>
      {/* Hết Thêm mới công việc */}
    </>
  );
}
