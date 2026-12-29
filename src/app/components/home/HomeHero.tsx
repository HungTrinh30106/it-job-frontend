import Link from "next/link";
import { JobSearchForm } from "../search/JobSearchForm";
import styles from "./HomeHero.module.css";

function CareerIllustration() {
  return (
    <div className={styles.illustration} aria-hidden="true">
      <svg viewBox="0 0 460 340" className={styles.art}>
        <defs>
          <filter id="career-shadow" x="-30%" y="-30%" width="160%" height="170%">
            <feDropShadow dx="0" dy="12" stdDeviation="12" floodColor="#075d67" floodOpacity="0.18" />
          </filter>
        </defs>
        <circle cx="365" cy="67" r="32" fill="#f4b860" />
        <path d="M34 278h55m-35-12h26m294-126h47m-30 12h21" stroke="#61a9a5" strokeWidth="2" strokeLinecap="round" />
        <g filter="url(#career-shadow)">
          <rect x="70" y="48" width="311" height="210" rx="18" fill="#17343d" />
          <path d="M70 85h311" stroke="#38525a" />
          <circle cx="91" cy="67" r="4" fill="#f4b860" />
          <circle cx="105" cy="67" r="4" fill="#66c8bb" />
          <circle cx="119" cy="67" r="4" fill="#91a7ab" />
          <rect x="151" y="61" width="122" height="11" rx="5.5" fill="#29464e" />
          <path d="m110 116-13 12 13 12m30-24 13 12-13 12m-9-30-10 36" fill="none" stroke="#79dacb" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="177" y="111" width="109" height="9" rx="4.5" fill="#65c5b8" />
          <rect x="177" y="130" width="160" height="8" rx="4" fill="#4c6970" />
          <rect x="177" y="148" width="126" height="8" rx="4" fill="#4c6970" />
          <rect x="98" y="179" width="235" height="9" rx="4.5" fill="#39575e" />
          <rect x="98" y="198" width="180" height="9" rx="4.5" fill="#39575e" />
        </g>
        <g filter="url(#career-shadow)">
          <rect x="31" y="218" width="160" height="70" rx="14" fill="white" />
          <rect x="43" y="231" width="40" height="40" rx="11" fill="#d9f2ea" />
          <path d="M53 244h20v15H53zm6 0v-4h8v4" fill="none" stroke="#087f8c" strokeWidth="2.5" strokeLinejoin="round" />
          <text x="94" y="248" fill="#17343d" fontSize="12" fontWeight="700">Cơ hội IT</text>
          <rect x="94" y="257" width="73" height="6" rx="3" fill="#b9d5d0" />
        </g>
        <g filter="url(#career-shadow)">
          <rect x="303" y="224" width="119" height="54" rx="13" fill="#f4b860" />
          <path d="m322 253 8-8 7 5 11-13" fill="none" stroke="#17343d" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <text x="357" y="253" fill="#17343d" fontSize="12" fontWeight="700">Career</text>
        </g>
      </svg>
      <span className={styles.artCaption}>24J / CAREER STUDIO</span>
    </div>
  );
}

export function HomeHero() {
  return (
    <section className={styles.hero}>
      <div className={`contain ${styles.heroGrid}`}>
        <div>
          <div className={styles.eyebrow}><span /> NỀN TẢNG VIỆC LÀM IT</div>
          <h1 className={styles.title}>Tìm việc IT,<br /><em>theo cách của bạn.</em></h1>
          <p className={styles.description}>Khám phá vị trí phù hợp với kỹ năng, địa điểm và định hướng nghề nghiệp của bạn.</p>
          <JobSearchForm />
          <div className={styles.quickLinks}>
            <span>Tìm nhanh</span>
            {["ReactJS", "NodeJS", "Javascript"].map((skill) => (
              <Link key={skill} href={`/search?${new URLSearchParams({ language: skill })}`}>{skill} <span aria-hidden="true">↗</span></Link>
            ))}
          </div>
        </div>
        <CareerIllustration />
      </div>
    </section>
  );
}
