import Link from "next/link";
import { FaBriefcase, FaLocationDot } from "react-icons/fa6";
import { CompanyMark } from "../brand/CompanyMark";

export function CardCompany({ item }: { item: any }) {
  return (
    <article className="rounded-2xl border border-[#dce4e5] bg-white p-5 shadow-[0_3px_12px_rgba(23,43,53,0.035)]">
      <Link href={`/company/detail/${item.id}`} className="group flex items-start gap-3 rounded-lg">
        <CompanyMark src={item.logo} name={item.companyName} />
        <div className="min-w-0 flex-1">
          <h3 className="text-base font-bold text-[#172b35] group-hover:text-[#075d67]">{item.companyName}</h3>
          {item.city && <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-[#52636d]"><FaLocationDot aria-hidden="true" /> {item.city}</p>}
        </div>
      </Link>
      <div className="mt-4 flex items-center gap-2 border-t border-[#e5ebeb] pt-3 text-sm font-semibold text-[#075d67]">
        <FaBriefcase aria-hidden="true" /> {item.totalJob ?? 0} tin tuyển dụng
      </div>
    </article>
  );
}
