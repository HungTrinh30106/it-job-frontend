"use client";

import { useState } from "react";

export function CompanyMark({ src, name }: { src?: string | null; name?: string | null }) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const initials = (name || "24Jobs").trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
  return (
    <span className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-xl border border-[#dce4e5] bg-[#e6f3ed] text-sm font-bold text-[#075d67]" aria-hidden="true">
      {src && failedSrc !== src
        ? <img src={src} alt="" className="h-full w-full bg-white object-contain p-1.5" onError={() => setFailedSrc(src)} />
        : initials}
    </span>
  );
}
