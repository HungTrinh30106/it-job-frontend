// Tìm kiếm và lọc việc làm

"use client";

import type { PaginationData, JobInfo } from "@/types/api";
import { CardJob } from "@/app/components/card/CardJob";
import { Pagination } from "@/app/components/pagination/Pagination";
import { Section1 } from "@/app/components/section/Section1";
import { positionList, workingFormList } from "@/config/variable";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { FormEvent, Suspense, useEffect, useState } from "react";
import { toast } from "sonner";

// Nhập và kiểm tra khoảng lương tìm kiếm
function SalaryFilter({
  min, max, onApply,
}: {
  min: string;
  max: string;
  onApply: (min: string, max: string) => void;
}) {
  const [salaryMin, setSalaryMin] = useState(min);
  const [salaryMax, setSalaryMax] = useState(max);
  const [error, setError] = useState("");

  // Kiểm tra khoảng lương trước khi áp dụng bộ lọc
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if ((salaryMin && (!Number.isFinite(Number(salaryMin)) || Number(salaryMin) <= 0)) ||
        (salaryMax && (!Number.isFinite(Number(salaryMax)) || Number(salaryMax) <= 0))) {
      setError("Mức lương phải là số dương.");
      return;
    }
    if (salaryMin && salaryMax && Number(salaryMin) > Number(salaryMax)) {
      setError("Lương tối thiểu phải nhỏ hơn hoặc bằng lương tối đa.");
      return;
    }
    setError("");
    onApply(salaryMin, salaryMax);
  };

  return (
    <form onSubmit={submit} className="flex flex-wrap items-center gap-2">
      <input aria-label="Lương tối thiểu (USD)" type="number" min="0" step="any"
        placeholder="Lương từ (USD)" value={salaryMin}
        onChange={(event) => setSalaryMin(event.target.value)}
        className="w-36 rounded-full border border-[#DEDEDE] px-4 py-2" />
      <input aria-label="Lương tối đa (USD)" type="number" min="0" step="any"
        placeholder="Lương đến (USD)" value={salaryMax}
        onChange={(event) => setSalaryMax(event.target.value)}
        className="w-36 rounded-full border border-[#DEDEDE] px-4 py-2" />
      <button type="submit" className="rounded-full bg-[#0088FF] px-4 py-2 text-white">Áp dụng lương</button>
      <button type="button" className="px-2 py-2 text-[#0088FF]" onClick={() => {
        setSalaryMin(""); setSalaryMax(""); setError(""); onApply("", "");
      }}>Xóa lương</button>
      {error && <p role="alert" className="w-full text-sm text-red-600">{error}</p>}
    </form>
  );
}

// Tải dữ liệu và hiển thị tìm kiếm và lọc việc làm
function PageContent() {
  const [jobList, setJobList] = useState<JobInfo[]>([]);
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const language = params.get("language") || "";
  const city = params.get("city") || "";
  const company = params.get("company") || "";
  const keyword = params.get("keyword") || "";
  const position = params.get("position") || "";
  const workingForm = params.get("workingForm") || "";
  const salaryMin = params.get("salaryMin") || "";
  const salaryMax = params.get("salaryMax") || "";
  const postedWithin = params.get("postedWithin") || "";
  const sortBy = params.get("sortBy") || "newest";
  const queryString = params.toString();
  const [pagination, setPagination] = useState<PaginationData | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/search?${queryString}`,
      { signal: controller.signal },
    )
      .then((res) => res.json())
      .then((data) => {
        if (data.code == "error") {
          toast.error(data.message);
          setJobList([]);
          setPagination(null);
        }
        if (data.code == "success") {
          setJobList(data.jobs);
          setPagination(data.pagination);
        }
      })
      .catch((error) => {
        if (error.name !== "AbortError") toast.error("Không thể tải danh sách việc làm");
      });
    return () => controller.abort();
  }, [queryString]);

  // Cập nhật bộ lọc trên URL và quay về trang đầu
  const handleFilter = (e: React.ChangeEvent<HTMLSelectElement>, name: string) => {
    const value = e.target.value;

    // 1. Tạo bản sao của search params hiện tại
    const current = new URLSearchParams(Array.from(params.entries()));

    // 2. Cập nhật hoặc thêm params 'page'
    if (!value) {
      current.delete(name);
    } else {
      current.set(name, value);
    }
    current.delete("page");

    // 3. CHuyển đổi thành chuỗi query string
    const search = current.toString();
    const query = search ? `?${search}` : "";

    // 4. Chuyển URL mà không load lại trang
    router.push(`${pathname}${query}`);
  };

  // Áp dụng khoảng lương vào URL tìm kiếm
  const applySalary = (min: string, max: string) => {
    const current = new URLSearchParams(params.toString());
    for (const [key, value] of [["salaryMin", min], ["salaryMax", max]]) {
      if (value) current.set(key, value);
      else current.delete(key);
    }
    current.delete("page");
    const query = current.toString();
    router.push(query ? `${pathname}?${query}` : pathname);
  };

  return (
    <>
      {/* Section 1 */}
      <Section1 />
      {/* End section 1 */}

      {/* Kết quả tìm kiếm */}
      <div className="py-[60px]">
        <div className="contain">
          <h2 className="font-[700] text-[28px] text-[#121212] mb-[30px]">
            {pagination ? pagination.totalRecord : 0} việc làm
            <span className="text-[#0088FF]">
              {language} {city} {company} {keyword}
            </span>
          </h2>
          <div className="filter bg-white rounded-[8px] flex flex-wrap items-center gap-[12px] py-[10px] px-[20px] mb-[30px]">
            <select
              onChange={(e) => handleFilter(e, "position")}
              name=""
              id=""
              className="px-[18px] py-[8px] rounded-[20px] border-[1px] border-[#DEDEDE] font-[400] text-[16px] text-[#414042]"
              value={position}
            >
              <option value="">Cấp bậc</option>
              {positionList.map((item, index) => (
                <option key={index} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
            <select
              onChange={(e) => handleFilter(e, "workingForm")}
              name=""
              id=""
              className="px-[18px] py-[8px] rounded-[20px] border-[1px] border-[#DEDEDE] font-[400] text-[16px] text-[#414042]"
              value={workingForm}
            >
              <option value="">Hình thức làm việc</option>
              {workingFormList.map((item, index) => (
                <option key={index} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
            <select aria-label="Thời gian đăng" value={postedWithin}
              onChange={(e) => handleFilter(e, "postedWithin")}
              className="px-[18px] py-[8px] rounded-[20px] border border-[#DEDEDE] text-[16px] text-[#414042]">
              <option value="">Thời gian đăng</option>
              <option value="1">24 giờ qua</option>
              <option value="7">7 ngày qua</option>
              <option value="30">30 ngày qua</option>
            </select>
            <SalaryFilter key={`${salaryMin}:${salaryMax}`} min={salaryMin} max={salaryMax} onApply={applySalary} />
            <select aria-label="Sắp xếp kết quả" value={sortBy}
              onChange={(e) => handleFilter(e, "sortBy")}
              className="px-[18px] py-[8px] rounded-[20px] border border-[#DEDEDE] text-[16px] text-[#414042]">
              <option value="newest">Mới nhất</option>
              <option value="salary_desc">Lương cao nhất</option>
            </select>
          </div>
          <div className="grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-[20px]">
            {jobList.map((item) => (
              <CardJob key={item.id} item={item} />
            ))}
          </div>
          <Pagination
            pagination={pagination}
            totalItemInPage={jobList.length}
          />
        </div>
      </div>
      {/* End Kết quả tìm kiếm */}
    </>
  );
}

// Hiển thị tìm kiếm và lọc việc làm
export default function Page() {
  return (
    <Suspense fallback={<div className="py-[60px] text-center">Đang tải...</div>}>
      <PageContent />
    </Suspense>
  );
}
