import Link from "next/link";
import { BrandLogo } from "../brand/BrandLogo";

export function Footer() {
  return (
    <footer className="mt-12 bg-[#172b35] text-[#d9e5e5]">
      <div className="contain grid gap-8 py-10 sm:grid-cols-[1fr_auto] sm:items-start">
        <div>
          <BrandLogo light />
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#b9cacc]">Kết nối người làm công nghệ với các cơ hội tuyển dụng IT.</p>
        </div>
        <nav aria-label="Điều hướng cuối trang" className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold">
          <Link href="/search" className="hover:text-white">Tìm việc</Link>
          <Link href="/company/list" className="hover:text-white">Công ty</Link>
          <Link href="/company/login" className="hover:text-white">Doanh nghiệp</Link>
          <Link href="/company/register" className="hover:text-white">Đăng ký doanh nghiệp</Link>
        </nav>
      </div>
      <div className="border-t border-[#35505a]">
        <div className="contain py-4 text-xs text-[#b9cacc]">© 24Jobs · Nền tảng việc làm IT</div>
      </div>
    </footer>
  );
}
