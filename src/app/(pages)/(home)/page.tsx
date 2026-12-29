"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { FaArrowRight, FaCode, FaDatabase, FaServer, FaTerminal } from "react-icons/fa6";
import { HomeHero } from "@/app/components/home/HomeHero";
import { CandidateBanner, EmployerBanner } from "@/app/components/home/CareerBanners";
import { CardJob } from "@/app/components/card/CardJob";
import { CardCompany } from "@/app/components/card/CardCompany";

type LoadState = "loading" | "ready" | "error";

const skills = [
  { name: "ReactJS", icon: FaCode },
  { name: "NodeJS", icon: FaServer },
  { name: "Python", icon: FaDatabase },
  { name: "Java", icon: FaTerminal },
];

export default function HomePage() {
  const [jobs, setJobs] = useState<any[]>([]);
  const [companies, setCompanies] = useState<any[]>([]);
  const [jobsState, setJobsState] = useState<LoadState>("loading");
  const [companiesState, setCompaniesState] = useState<LoadState>("loading");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const load = async (path: string, field: string, setItems: (items: any[]) => void, setState: (state: LoadState) => void) => {
      setState("loading");
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${path}`, { signal: controller.signal });
        const data = await response.json();
        if (!response.ok || data.code !== "success" || !Array.isArray(data[field])) throw new Error("Load failed");
        setItems(data[field]);
        setState("ready");
      } catch {
        if (!controller.signal.aborted) setState("error");
      }
    };
    void load("/search?limitItem=6", "jobs", setJobs, setJobsState);
    void load("/company/list?limitItem=6", "companyList", setCompanies, setCompaniesState);
    return () => controller.abort();
  }, [attempt]);

  const retry = () => setAttempt((value) => value + 1);

  return (
    <main>
      <HomeHero />
      <section className="contain py-10 sm:py-14" aria-labelledby="latest-jobs">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="mb-1 text-xs font-bold tracking-[0.14em] text-[#075d67]">CƠ HỘI NGHỀ NGHIỆP</p>
            <h2 id="latest-jobs" className="text-[28px] font-bold tracking-[-0.04em] text-[#172b35] sm:text-[36px]">Việc làm mới nhất</h2>
          </div>
          <Link href="/search" className="inline-flex items-center gap-2 font-semibold text-[#075d67] hover:underline">Xem tất cả <FaArrowRight aria-hidden="true" /></Link>
        </div>
        {jobsState === "loading" && <p className="text-[#52636d]" role="status">Đang tải việc làm...</p>}
        {jobsState === "error" && <p className="text-[#52636d]">Chưa tải được việc làm. <button onClick={retry} className="font-semibold text-[#075d67] underline">Thử lại</button></p>}
        {jobsState === "ready" && jobs.length === 0 && <p className="text-[#52636d]">Chưa có tin tuyển dụng đang hiển thị.</p>}
        {jobsState === "ready" && <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{jobs.map((job) => <CardJob key={job.id} item={job} />)}</div>}
      </section>
      <CandidateBanner />
      <section className="border-y border-[#dce4e5] bg-[#e9f3ee] py-9 sm:py-11" aria-labelledby="skill-jobs">
        <div className="contain">
          <h2 id="skill-jobs" className="mb-5 text-2xl font-bold tracking-[-0.04em] text-[#172b35] sm:text-[30px]">Khám phá theo công nghệ</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map(({ name, icon: Icon }) => (
              <Link key={name} href={`/search?${new URLSearchParams({ language: name })}`}
                className="flex items-center gap-3 rounded-2xl border border-[#c9ded5] bg-white px-4 py-4 font-semibold text-[#172b35] hover:border-[#087f8c] hover:text-[#075d67]">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#e4f2ec] text-lg text-[#075d67]"><Icon aria-hidden="true" /></span>
                {name}<FaArrowRight className="ml-auto text-sm text-[#087f8c]" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="contain py-10 sm:py-14" aria-labelledby="companies">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="mb-1 text-xs font-bold tracking-[0.14em] text-[#075d67]">NHÀ TUYỂN DỤNG</p>
            <h2 id="companies" className="text-[28px] font-bold tracking-[-0.04em] text-[#172b35] sm:text-[36px]">Khám phá công ty</h2>
          </div>
          <Link href="/company/list" className="inline-flex items-center gap-2 font-semibold text-[#075d67] hover:underline">Xem công ty <FaArrowRight aria-hidden="true" /></Link>
        </div>
        {companiesState === "loading" && <p className="text-[#52636d]" role="status">Đang tải công ty...</p>}
        {companiesState === "error" && <p className="text-[#52636d]">Chưa tải được công ty. <button onClick={retry} className="font-semibold text-[#075d67] underline">Thử lại</button></p>}
        {companiesState === "ready" && companies.length === 0 && <p className="text-[#52636d]">Chưa có công ty để hiển thị.</p>}
        {companiesState === "ready" && <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{companies.map((company) => <CardCompany key={company.id} item={company} />)}</div>}
      </section>
      <EmployerBanner />
    </main>
  );
}
