"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function HeaderMenu({ isCompany, showRegister = false, onNavigate }: {
  isCompany: boolean;
  showRegister?: boolean;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const links = [
    { label: "Tìm việc", href: "/search" },
    { label: "Công ty", href: "/company/list" },
    { label: "Dành cho doanh nghiệp", href: isCompany ? "/company-manage/job/list" : "/company/login" },
    ...(showRegister ? [{ label: "Tạo tài khoản ứng viên", href: "/user/register" }] : []),
  ];
  return (
    <nav aria-label="Điều hướng chính" className="flex flex-col gap-1 lg:flex-row lg:items-center lg:gap-2">
      {links.map(({ label, href }) => (
        <Link key={label} href={href} onClick={onNavigate}
          className={`rounded-xl px-4 py-3 text-[15px] font-semibold transition-colors hover:bg-[#e9f4f2] hover:text-[#075d67] ${pathname === href ? "bg-[#e9f4f2] text-[#075d67]" : "text-[#52636d]"}`}>
          {label}
        </Link>
      ))}
    </nav>
  );
}
