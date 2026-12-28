/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowUpRight, BadgeCheck } from 'lucide-react';

interface Certificate {
  /** File name in public/assets/certificates, without the size suffix */
  file: string;
  height: number;
  result: string;
  title: string;
  issuer: string;
  date: string;
  /** Page of the issuer that confirms this certificate */
  verifyUrl?: string;
}

// ID numbers of other people are covered in these files. Keep them covered when replacing an image.
const ACHIEVEMENTS: Certificate[] = [
  {
    file: 'bmnc-2026',
    height: 991,
    result: '4th Place',
    title: 'Business Case Competition, BMNC 2026',
    issuer: 'BMN Institute x FEB Universitas Airlangga',
    date: 'October 2026',
  },
  {
    file: 'stack-2026',
    height: 989,
    result: 'Semifinalist',
    title: 'STACK Hackathon 2026',
    issuer: 'Google Developer Group on Campus ITB',
    date: 'December 2026',
  },
  {
    file: 'cvc-2025',
    height: 990,
    result: '2nd Place',
    title: 'Short Film, Creative Visual Competition II',
    issuer: 'Universitas Surabaya (UBAYA)',
    date: 'February 2025',
  },
  {
    file: 'rff-2023',
    height: 990,
    result: 'Nominee, Best Student Film',
    title: 'Kelakon, Ratu Film Festival 2023',
    issuer: 'Jawa Pos Radar Tulungagung',
    date: 'December 2023',
  },
];

const PARTICIPATION: Certificate[] = [
  {
    file: 'ui-design-bootcamp',
    height: 990,
    result: 'Bootcamp graduate',
    title: 'UI Design',
    issuer: 'Special Skill Indonesia',
    date: 'November 2025',
    verifyUrl: 'https://sertifikat.specialskill.id/sertifikat/view/SSB29G005',
  },
  {
    file: 'nextjs-ai-workshop',
    height: 990,
    result: 'Workshop',
    title: 'Next.js + AI Workshop',
    issuer: 'Dunia Coding',
    date: 'June 2026',
    verifyUrl: 'https://duniacoding.id/certificate/E-WO107-0010',
  },
  {
    file: 'python-bootcamp',
    height: 990,
    result: 'Bootcamp graduate',
    title: 'Python Programming',
    issuer: 'Special Skill Indonesia',
    date: 'December 2025',
    verifyUrl: 'https://sertifikat.specialskill.id/sertifikat/view/SSB31G007',
  },
  {
    file: 'ai-cademy',
    height: 990,
    result: 'Training',
    title: 'AI-cademy',
    issuer: 'Tri (Indosat) with Google Gemini',
    date: 'November 2026',
  },
  {
    file: 'lktin-unimed-2026',
    height: 990,
    result: 'Participant',
    title: 'National Scientific Paper Competition, LKTIN 2026',
    issuer: 'Universitas Negeri Medan',
    date: 'November 2026',
  },
];

function CertificateCard({ certificate, sizes }: { certificate: Certificate; sizes: string }) {
  const { file, height, result, title, issuer, date, verifyUrl } = certificate;
  const src = (width: number) => `/assets/certificates/${file}-${width}.webp`;

  return (
    <li>
      <a
        href={src(1400)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${title} certificate, open full size`}
        className="block overflow-hidden rounded-2xl border border-mist/15 hover:border-ember/60 transition-colors"
      >
        <img
          src={src(640)}
          srcSet={`${src(640)} 640w, ${src(1400)} 1400w`}
          sizes={sizes}
          alt={`${result} certificate of Alvin Widiantara, ${title}`}
          width={1400}
          height={height}
          loading="lazy"
          decoding="async"
          className="w-full h-auto"
        />
      </a>
      <p className="mt-4 font-mono text-xs uppercase tracking-wider text-ember">{result}</p>
      <h3 className="mt-1 font-bold uppercase text-xl leading-tight">{title}</h3>
      <p className="mt-1 text-mist/70">
        {issuer}, {date}
      </p>
      {verifyUrl && (
        <a
          href={verifyUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Verify the ${title} certificate at ${issuer}`}
          className="mt-3 inline-flex items-center gap-1.5 font-semibold underline underline-offset-4 decoration-ember hover:text-ember transition-colors"
        >
          <BadgeCheck className="w-4 h-4" aria-hidden="true" />
          Verify online
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </a>
      )}
    </li>
  );
}

export default function CertificatesSection() {
  return (
    <section id="certificates" className="bg-ink text-mist py-14 sm:py-24 md:py-32 relative z-10 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12">
        <h2
          className="hero-heading font-black uppercase leading-none mb-8 sm:mb-16"
          style={{ fontSize: 'clamp(2.25rem, 10vw, 140px)' }}
        >
          Certificates
        </h2>

        <ul className="no-scrollbar max-sm:flex max-sm:overflow-x-auto max-sm:snap-x max-sm:snap-mandatory max-sm:-mx-5 max-sm:px-5 max-sm:scroll-px-5 max-sm:[&>*]:w-[78%] max-sm:[&>*]:shrink-0 max-sm:[&>*]:snap-start sm:grid sm:grid-cols-2 gap-4 sm:gap-6 lg:gap-10">
          {ACHIEVEMENTS.map((certificate) => (
            <CertificateCard key={certificate.file} certificate={certificate} sizes="(min-width: 640px) 46vw, 90vw" />
          ))}
        </ul>

        <ul className="no-scrollbar max-sm:flex max-sm:overflow-x-auto max-sm:snap-x max-sm:snap-mandatory max-sm:-mx-5 max-sm:px-5 max-sm:scroll-px-5 max-sm:[&>*]:w-[78%] max-sm:[&>*]:shrink-0 max-sm:[&>*]:snap-start mt-10 sm:mt-20 sm:grid sm:grid-cols-3 gap-4 sm:gap-6 lg:gap-10">
          {PARTICIPATION.map((certificate) => (
            <CertificateCard key={certificate.file} certificate={certificate} sizes="(min-width: 640px) 30vw, 90vw" />
          ))}
        </ul>
      </div>
    </section>
  );
}
