import Link from "next/link";
import { FaBriefcase, FaLocationDot, FaUserTie } from "react-icons/fa6";
import { positionList, workingFormList } from "@/config/variable";
import { SaveJobButton } from "../saved-jobs/SaveJobButton";
import { JobLimitsInfo } from "../job-limits/JobLimitsInfo";
import { CompanyMark } from "../brand/CompanyMark";

function salaryLabel(min: number | undefined, max: number | undefined) {
  const money = (value: number) => `$${value.toLocaleString("en-US")}`;
  if (min && min > 0 && max && max > 0) return `${money(min)} – ${money(max)}`;
  if (min && min > 0) return `Từ ${money(min)}`;
  if (max && max > 0) return `Đến ${money(max)}`;
  return "Thỏa thuận";
}

export function CardJob({ item }: { item: any }) {
  const position = positionList.find((entry) => entry.value === item.position)?.label;
  const workingForm = workingFormList.find((entry) => entry.value === item.workingForm)?.label;
  const technologies: string[] = Array.isArray(item.technologies) ? item.technologies.filter((tech: unknown) => typeof tech === "string") : [];
  return (
    <article className="flex min-w-0 flex-col rounded-2xl border border-[#dce4e5] bg-white p-5 shadow-[0_3px_12px_rgba(23,43,53,0.035)] transition-shadow hover:shadow-[0_8px_24px_rgba(23,43,53,0.09)]">
      <div className="mb-4 flex items-start justify-between gap-3">
        <CompanyMark src={item.companyLogo} name={item.companyName} />
        <SaveJobButton jobId={item.id} compact />
      </div>
      <Link href={`/job/detail/${item.id}`} className="group flex flex-1 flex-col rounded-lg">
        <h3 className="text-[19px] font-bold leading-snug tracking-[-0.025em] text-[#172b35] group-hover:text-[#075d67]">{item.title}</h3>
        <p className="mt-1 text-sm text-[#52636d]">{item.companyName}</p>
        <p className="mt-4 text-lg font-bold text-[#075d67]">{salaryLabel(item.salaryMin, item.salaryMax)}</p>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm text-[#52636d]">
          {position && <span className="inline-flex items-center gap-1.5"><FaUserTie aria-hidden="true" /> {position}</span>}
          {workingForm && <span className="inline-flex items-center gap-1.5"><FaBriefcase aria-hidden="true" /> {workingForm}</span>}
          {item.cityName && <span className="inline-flex items-center gap-1.5"><FaLocationDot aria-hidden="true" /> {item.cityName}</span>}
        </div>
        <JobLimitsInfo item={item} />
        {technologies.length > 0 && <div className="mt-auto flex flex-wrap gap-1.5 border-t border-[#e5ebeb] pt-4 [&:not(:first-child)]:mt-4">
          {technologies.slice(0, 4).map((tech, index) => <span key={`${tech}-${index}`} className="rounded-lg bg-[#e9f4f2] px-2.5 py-1 text-xs font-semibold text-[#075d67]">{tech}</span>)}
          {technologies.length > 4 && <span className="rounded-lg bg-[#f1f4f4] px-2.5 py-1 text-xs text-[#52636d]">+{technologies.length - 4}</span>}
        </div>}
      </Link>
    </article>
  );
}
