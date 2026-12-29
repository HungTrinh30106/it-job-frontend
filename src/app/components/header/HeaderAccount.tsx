"use client";

import Link from "next/link";
import { FaAngleDown, FaUser } from "react-icons/fa6";

export function HeaderAccount({ isLogin, infoUser, infoCompany }: {
  isLogin: boolean;
  infoUser: any;
  infoCompany: any;
}) {
  const menu = infoCompany ? [
    ["Hồ sơ công ty", "/company-manage/profile"],
    ["Tin tuyển dụng", "/company-manage/job/list"],
    ["Hồ sơ ứng viên", "/company-manage/cv/list"],
    ["Đăng xuất", "/logout"],
  ] : [
    ["Hồ sơ cá nhân", "/user-manage/profile"],
    ["Hồ sơ đã gửi", "/user-manage/cv/list"],
    ["Việc đã lưu", "/user-manage/saved-jobs"],
    ["Công ty theo dõi", "/user-manage/follow-companies"],
    ["Đăng xuất", "/logout"],
  ];

  if (!isLogin || (!infoUser && !infoCompany)) {
    return (
      <div className="flex items-center gap-2">
        <Link href="/user/login" className="rounded-xl px-3 py-2.5 text-sm font-semibold text-[#075d67] hover:bg-[#e9f4f2]">Đăng nhập</Link>
        <Link href="/user/register" className="hidden rounded-xl bg-[#087f8c] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#075d67] sm:inline-flex">Tạo tài khoản</Link>
      </div>
    );
  }

  return (
    <details className="relative" onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget as Node | null)) event.currentTarget.open = false;
    }}>
      <summary aria-label="Mở menu tài khoản" className="flex cursor-pointer list-none items-center gap-2 rounded-xl border border-[#dce4e5] bg-white px-3 py-2.5 text-sm font-semibold text-[#172b35]">
        <FaUser className="text-[#087f8c]" />
        <span className="hidden max-w-32 truncate sm:inline">{infoCompany?.companyName || infoUser?.fullName || "Tài khoản"}</span>
        <FaAngleDown aria-hidden="true" />
      </summary>
      <div className="absolute right-0 top-full z-40 mt-2 w-52 rounded-2xl border border-[#dce4e5] bg-white p-1.5 shadow-lg">
        {menu.map(([label, href]) => (
          <Link key={href} href={href} onClick={(event) => event.currentTarget.closest("details")?.removeAttribute("open")}
            className="block rounded-xl px-3 py-2.5 text-sm text-[#172b35] hover:bg-[#e9f4f2] hover:text-[#075d67]">{label}</Link>
        ))}
      </div>
    </details>
  );
}
