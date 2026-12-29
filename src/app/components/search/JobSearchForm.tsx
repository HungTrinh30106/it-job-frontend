"use client";

import { FormEvent } from "react";
import { useRouter } from "next/navigation";
import { FaChevronDown, FaLocationDot, FaMagnifyingGlass } from "react-icons/fa6";

export function JobSearchForm({ city = "", keyword = "" }: { city?: string; keyword?: string }) {
  const router = useRouter();
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const params = new URLSearchParams();
    for (const key of ["keyword", "city"]) {
      const value = String(data.get(key) || "").trim();
      if (value) params.set(key, value);
    }
    const query = params.toString();
    router.push(query ? `/search?${query}` : "/search");
  };

  return (
    <form onSubmit={submit} key={`${city}:${keyword}`}
      className="grid gap-2 rounded-[20px] border border-[#dce4e5] bg-white p-2.5 shadow-[0_10px_30px_rgba(23,43,53,0.06)] sm:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)_auto]">
      <label className="flex min-w-0 items-center gap-2.5 rounded-xl bg-[#f5f7f6] px-3 py-2.5">
        <FaMagnifyingGlass className="shrink-0 text-[#087f8c]" aria-hidden="true" />
        <span className="min-w-0 flex-1">
          <span className="block text-xs font-semibold text-[#52636d]">Từ khóa</span>
          <input name="keyword" defaultValue={keyword} placeholder="Chức danh, kỹ năng..."
            className="w-full bg-transparent text-[15px] text-[#172b35] placeholder:text-[#52636d]" />
        </span>
      </label>
      <label className="relative flex min-w-0 items-center gap-2.5 rounded-xl bg-[#f5f7f6] px-3 py-2.5">
        <FaLocationDot className="shrink-0 text-[#087f8c]" aria-hidden="true" />
        <span className="min-w-0 flex-1">
          <span className="block text-xs font-semibold text-[#52636d]">Địa điểm</span>
          <select name="city" defaultValue={city} className="w-full appearance-none border-0 bg-transparent pr-5 text-[15px] text-[#172b35]">
            <option value="">Tất cả</option>
            {["Hà Nội", "Hồ Chí Minh", "Đà Nẵng", "Cần Thơ"].map((name) => <option key={name} value={name}>{name}</option>)}
          </select>
        </span>
        <FaChevronDown className="pointer-events-none absolute right-3 text-xs text-[#52636d]" aria-hidden="true" />
      </label>
      <button type="submit" className="rounded-xl bg-[#087f8c] px-5 py-3 font-semibold text-white transition-colors hover:bg-[#075d67]">Tìm việc</button>
    </form>
  );
}
