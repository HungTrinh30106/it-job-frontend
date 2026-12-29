"use client";

import Link from "next/link";
import { FaArrowRight } from "react-icons/fa6";
import { useSiteAuth } from "../saved-jobs/SavedJobsAuth";
import styles from "./CareerBanners.module.css";

function SavedIllustration() {
  return (
    <svg viewBox="0 0 300 150" className={styles.art} aria-hidden="true">
      <circle cx="242" cy="35" r="17" fill="#f4b860" />
      <path d="M24 119h42m-28 10h22m181-18h34" stroke="#77b9ad" strokeWidth="2" strokeLinecap="round" />
      <g transform="rotate(-7 125 68)">
        <rect x="57" y="25" width="153" height="90" rx="14" fill="#a9ddd0" />
        <rect x="69" y="38" width="28" height="28" rx="8" fill="#075d67" />
        <path d="M79 46h9v13l-4.5-3-4.5 3z" fill="none" stroke="white" strokeWidth="2" strokeLinejoin="round" />
        <path d="M107 47h78m-78 12h54M70 80h112m-112 12h83" stroke="#488c81" strokeWidth="5" strokeLinecap="round" />
      </g>
      <g transform="rotate(5 207 100)">
        <rect x="151" y="74" width="112" height="51" rx="12" fill="#fff" />
        <circle cx="169" cy="99" r="11" fill="#d9f2ea" />
        <path d="m164 99 4 4 7-8" fill="none" stroke="#087f8c" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <text x="186" y="103" fill="#17343d" fontSize="12" fontWeight="700">Đã lưu</text>
      </g>
    </svg>
  );
}

function EmployerIllustration() {
  return (
    <svg viewBox="0 0 300 150" className={styles.art} aria-hidden="true">
      <circle cx="64" cy="43" r="17" fill="#f4b860" />
      <path d="M25 116h46m-31 10h26m168-96h35m-24 10h19" stroke="#85b7a7" strokeWidth="2" strokeLinecap="round" />
      <g transform="rotate(6 160 72)">
        <rect x="91" y="28" width="137" height="94" rx="15" fill="#087f8c" />
        <rect x="104" y="40" width="35" height="35" rx="9" fill="#d9f2ea" />
        <path d="M113 53h17v13h-17zm5 0v-4h7v4" fill="none" stroke="#075d67" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M151 49h55m-55 13h38m-83 24h99m-99 14h72" stroke="#9bd8ca" strokeWidth="5" strokeLinecap="round" />
      </g>
      <g transform="rotate(-5 82 103)">
        <rect x="34" y="82" width="102" height="45" rx="11" fill="#fff" />
        <circle cx="51" cy="104" r="10" fill="#f4b860" />
        <path d="M51 99v10m-5-5h10" stroke="#17343d" strokeWidth="2" strokeLinecap="round" />
        <path d="M69 100h49m-49 9h32" stroke="#91b8b0" strokeWidth="4" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function CandidateBanner() {
  return (
    <section className={`contain ${styles.banner} ${styles.candidate}`} aria-labelledby="candidate-banner-title">
      <div className={styles.copy}>
        <p className={styles.eyebrow}>DÀNH CHO ỨNG VIÊN</p>
        <h2 id="candidate-banner-title">Lưu những công việc bạn quan tâm</h2>
        <p className={styles.description}>Tìm thấy vị trí phù hợp? Lưu lại để dễ dàng xem và ứng tuyển khi sẵn sàng.</p>
        <Link href="/search" className={styles.action}>Khám phá việc làm <FaArrowRight aria-hidden="true" /></Link>
      </div>
      <div className={styles.visual}><SavedIllustration /></div>
    </section>
  );
}

export function EmployerBanner() {
  const { isCompany } = useSiteAuth();
  return (
    <section className={`contain ${styles.banner} ${styles.employer}`} aria-labelledby="employer-banner-title">
      <div className={styles.copy}>
        <p className={styles.eyebrow}>DÀNH CHO DOANH NGHIỆP</p>
        <h2 id="employer-banner-title">Tìm nhân tài IT cho đội ngũ của bạn</h2>
        <p className={styles.description}>Đăng tin tuyển dụng và quản lý hồ sơ ứng viên trên 24Jobs.</p>
        <div className={styles.actions}>
          <Link href={isCompany ? "/company-manage/job/create" : "/company/login"} className={styles.action}>
            Đăng tin tuyển dụng <FaArrowRight aria-hidden="true" />
          </Link>
          {!isCompany && <Link href="/company/register" className={styles.secondary}>Đăng ký doanh nghiệp</Link>}
        </div>
      </div>
      <div className={styles.visual}><EmployerIllustration /></div>
    </section>
  );
}
