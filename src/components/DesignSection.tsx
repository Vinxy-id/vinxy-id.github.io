/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

interface DesignImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

interface DesignWork {
  title: string;
  note: string;
  image: DesignImage;
}

// Phone numbers, names and student IDs of other people are covered in these files. Keep them covered when replacing an image.
const BANNER: DesignImage = {
  src: '/assets/design/adhigana-banner.webp',
  alt: 'Adhigana Informatika 2026 event banner',
  width: 1600,
  height: 800,
};

const WORKS: DesignWork[] = [
  {
    title: 'Adhigana poster',
    note: 'Adhigana Informatika 2026',
    image: { src: '/assets/design/adhigana-poster.webp', alt: 'Adhigana Informatika 2026 event poster', width: 1414, height: 2000 },
  },
  {
    title: 'AgroEWS',
    note: 'Research poster for my team, LKTI Agricompetition USU',
    image: { src: '/assets/design/agroews-poster.webp', alt: 'AgroEWS research poster', width: 1414, height: 2000 },
  },
  {
    title: 'Aqualux',
    note: 'Client poster, swimming course in Malang',
    image: { src: '/assets/design/aqualux-poster.webp', alt: 'Aqualux Swimming Course website poster', width: 1414, height: 2000 },
  },
];

const STATIONERY: DesignImage[] = [
  { src: '/assets/design/adhigana-id-card.webp', alt: 'Adhigana diamond-shaped ID card', width: 900, height: 900 },
  { src: '/assets/design/adhigana-name-tag.webp', alt: 'Adhigana name tag', width: 900, height: 540 },
];

const RECAPS: DesignImage[] = [
  { src: '/assets/design/seminar-recap-2.webp', alt: 'IT Entrepreneurship seminar recap, cover slide', width: 1080, height: 1350 },
  { src: '/assets/design/seminar-recap-1.webp', alt: 'IT Entrepreneurship seminar recap, photo slide', width: 1080, height: 1350 },
];

function Artwork({ image, className = '' }: { image: DesignImage; className?: string }) {
  return (
    <a
      href={image.src}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${image.alt}, open full size`}
      className={`block overflow-hidden rounded-2xl border border-mist/15 hover:border-ember/60 transition-colors ${className}`}
    >
      <img
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading="lazy"
        decoding="async"
        className="w-full h-auto"
      />
    </a>
  );
}

function Caption({ title, note }: { title: string; note: string }) {
  return (
    <div className="mt-4">
      <h3 className="font-bold uppercase text-xl leading-tight">{title}</h3>
      <p className="mt-1 text-mist/70">{note}</p>
    </div>
  );
}

export default function DesignSection() {
  return (
    <section id="design" className="bg-ink text-mist py-14 sm:py-24 md:py-32 relative z-10 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12">
        <h2
          className="hero-heading font-black uppercase leading-none mb-8 sm:mb-16"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Design
        </h2>

        <div className="grid md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] gap-8 items-center">
          <div>
            <Artwork image={BANNER} />
            <Caption title="Adhigana Informatika 2026" note="Banner, poster, ID card and name tag for the informatics freshmen event" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-1 gap-6 items-center">
            {STATIONERY.map((image) => (
              <img
                key={image.src}
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                loading="lazy"
                decoding="async"
                className="w-full max-w-64 h-auto mx-auto rounded-xl"
              />
            ))}
          </div>
        </div>

        <ul className="no-scrollbar max-sm:flex max-sm:overflow-x-auto max-sm:snap-x max-sm:snap-mandatory max-sm:-mx-5 max-sm:px-5 max-sm:scroll-px-5 max-sm:[&>*]:w-[78%] max-sm:[&>*]:shrink-0 max-sm:[&>*]:snap-start mt-10 sm:mt-20 sm:grid sm:grid-cols-3 gap-4 sm:gap-6 lg:gap-10">
          {WORKS.map((work) => (
            <li key={work.title}>
              <Artwork image={work.image} />
              <Caption title={work.title} note={work.note} />
            </li>
          ))}
        </ul>

        <div className="mt-10 sm:mt-20 grid md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-8 items-center">
          <div className="order-last md:order-first">
            <Caption title="Seminar recap" note="Instagram feed for the IT Entrepreneurship 2026 seminar, made for the informatics student association" />
          </div>
          <div className="grid grid-cols-2 gap-4 sm:gap-6">
            {RECAPS.map((image) => (
              <Artwork key={image.src} image={image} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
