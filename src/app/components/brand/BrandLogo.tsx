import Link from "next/link";

export function BrandLogo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" aria-label="24Jobs, trang chủ"
      className={`inline-flex shrink-0 items-center gap-2.5 ${light ? "text-white" : "text-[#172b35]"}`}>
      <svg viewBox="0 0 40 40" className="h-10 w-10" aria-hidden="true">
        <rect width="40" height="40" rx="12" fill="#087f8c" />
        <path d="M9 14.5 15 10l6 4.5-1.5 4-8 7H21M27 10l-5 11h9m-3-5v14" fill="none"
          stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="text-[25px] font-bold tracking-[-0.055em]">24<span className={light ? "text-[#79dacb]" : "text-[#087f8c]"}>Jobs</span></span>
    </Link>
  );
}
