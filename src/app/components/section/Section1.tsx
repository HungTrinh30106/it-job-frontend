import { JobSearchForm } from "../search/JobSearchForm";

export function Section1({ city = "", keyword = "" }: { city?: string; keyword?: string }) {
  return (
    <section className="border-b border-[#dce4e5] bg-[#edf5f1] py-7 sm:py-9">
      <div className="contain">
        <h1 className="mb-4 text-2xl font-bold tracking-tight text-[#172b35] sm:text-3xl">Tìm việc làm IT</h1>
        <div className="max-w-4xl"><JobSearchForm city={city} keyword={keyword} /></div>
      </div>
    </section>
  );
}
