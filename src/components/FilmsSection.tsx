/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { Play, Trophy } from 'lucide-react';

interface Film {
  title: string;
  event: string;
  award?: string;
  role: string;
  poster: string;
  url: string;
  platform: string;
}

// Roles follow the credits printed on each poster. Netra's poster has none, so it follows the portfolio PDF. Poster design on Kelakon is not in the printed credits.
const FEATURED = {
  title: 'Pantese',
  subtitle: 'Pantese dadi Uwong',
  awards: [
    { rank: '1st Place, Short Film', event: 'Embun Theater Festival 2024' },
    { rank: '2nd Place, Short Film', event: 'Creative Visual Competition II 2025, UBAYA' },
  ],
  role: 'Editor',
  team: 'Anti Cancel, SMAN 1 Kauman',
  poster: '/assets/films/pantese.webp',
  url: 'https://drive.google.com/file/d/1OdN1RNIqAqPDEdI8ZyiHpSLisjMORa1i/view',
};

const FILMS: Film[] = [
  {
    title: 'Kelakon',
    event: 'RFF 2023',
    award: 'Winner, Best Student Film & Best Student Poster',
    role: 'Assistant Camera & Poster Designer',
    poster: '/assets/films/kelakon.webp',
    url: 'https://youtu.be/VHaKE2KAmcY',
    platform: 'YouTube',
  },
  {
    title: 'Pikiran',
    event: 'FLS2N 2024',
    role: 'Editor',
    poster: '/assets/films/pikiran.webp',
    url: 'https://drive.google.com/file/d/1yyXiEneKFCsuXJ4MxQvKPi7Q0l8lC5e0/view',
    platform: 'Google Drive',
  },
  {
    title: 'Netra',
    event: 'FLS2N',
    role: 'Editor & Cameraman',
    poster: '/assets/films/netra.webp',
    url: 'https://drive.google.com/file/d/1wCmnfyTQbEDL7rtcYeC32v9d1etRe5m7/view',
    platform: 'Google Drive',
  },
];

const EVENT_VIDEOS = [
  {
    title: 'PKKMB Gen ABDI 2026',
    role: 'Cameraman & Editor',
    poster: '/assets/events/pkkmb-gen-abdi.webp',
    url: 'https://www.instagram.com/p/Dc-F0YdJcgZ/',
    platform: 'Instagram',
  },
  {
    title: 'PKKMB 2026 Opening',
    role: 'Cameraman & Editor',
    poster: '/assets/events/pkkmb-opening.webp',
    url: 'https://www.instagram.com/p/DcxPJxCJe4m/',
    platform: 'Instagram',
  },
  {
    title: 'UMKM Gathering 2026',
    role: 'Videographer & Editor',
    poster: '/assets/events/umkm-gathering.webp',
    url: 'https://drive.google.com/file/d/1hSVfEoluwnp1vEILqloHErpLTc12LWVk/view',
    platform: 'Google Drive',
  },
];

const EVENT_PHOTOS = [
  { src: '/assets/events/milad-stage.webp', alt: 'Audience facing the stage at the Muhammadiyah anniversary gathering', span: 'col-span-2' },
  { src: '/assets/events/milad-speaker.webp', alt: 'Speaker holding a microphone at the gathering', span: 'col-span-2' },
  { src: '/assets/events/milad-volunteer.webp', alt: 'Volunteer preparing bowls of food for guests', span: 'col-span-2 md:col-span-1' },
];

const VIEWFINDER_CORNERS = [
  'top-0 left-0 border-t-2 border-l-2',
  'top-0 right-0 border-t-2 border-r-2',
  'bottom-0 left-0 border-b-2 border-l-2',
  'bottom-0 right-0 border-b-2 border-r-2',
];

export default function FilmsSection() {
  const reduceMotion = useReducedMotion();
  const posterRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);

  // Poster grows into place while the viewfinder closes in on it
  const { scrollYProgress: posterProgress } = useScroll({ target: posterRef, offset: ['start end', 'center center'] });
  const posterScale = useTransform(posterProgress, [0, 1], [0.93, 1]);
  const finderScale = useTransform(posterProgress, [0, 1], [1.05, 1]);
  const finderOpacity = useTransform(posterProgress, [0.4, 1], [0, 1]);

  // Frames slide in and settle once the strip is mid-screen; the sprocket holes keep running
  const { scrollYProgress: stripProgress } = useScroll({ target: stripRef, offset: ['start end', 'end start'] });
  const framesX = useTransform(stripProgress, [0, 0.45], ['12vw', '0vw']);
  const holesX = useTransform(stripProgress, [0, 1], ['0%', '-12%']);

  return (
    <section id="films" className="bg-ink text-mist py-14 sm:py-24 md:py-32 relative z-10 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12">
        <div className="flex items-center gap-3 mb-5">
          <span className="w-1.5 h-1.5 rounded-full bg-ember" />
          <span className="text-mist/70 text-xs sm:text-sm font-medium uppercase tracking-[0.3em]">
            Behind the camera
          </span>
        </div>
        <h2
          className="hero-heading font-black uppercase leading-none mb-8 sm:mb-16"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Films
        </h2>

        {/* Featured film */}
        <div className="grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-8 md:gap-14 items-center">
          <div ref={posterRef} className="relative max-w-sm w-full mx-auto md:mx-0">
            <motion.div
              aria-hidden="true"
              style={reduceMotion ? undefined : { scale: finderScale, opacity: finderOpacity }}
              className="absolute -inset-3 pointer-events-none"
            >
              {VIEWFINDER_CORNERS.map((corner) => (
                <span key={corner} className={`absolute w-7 h-7 border-ember ${corner}`} />
              ))}
            </motion.div>
            <motion.a
              style={reduceMotion ? undefined : { scale: posterScale }}
              href={FEATURED.url}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={-1}
              aria-hidden="true"
              className="block w-full rounded-2xl overflow-hidden border border-mist/15 hover:border-ember/60 transition-colors"
            >
              <img
                src={FEATURED.poster}
                alt=""
                width={800}
                height={1132}
                loading="lazy"
                decoding="async"
                className="w-full h-auto"
              />
            </motion.a>
          </div>

          <div>
            <h3 className="font-black uppercase leading-none text-5xl sm:text-6xl lg:text-7xl">
              {FEATURED.title}
            </h3>
            <p className="mt-3 text-lg sm:text-xl text-mist/70">{FEATURED.subtitle}</p>

            <ul className="mt-8 space-y-4">
              {FEATURED.awards.map((award) => (
                <li key={award.event} className="flex gap-3.5">
                  <Trophy className="w-5 h-5 mt-1 shrink-0 text-ember" aria-hidden="true" />
                  <div>
                    <p className="font-bold text-lg sm:text-xl leading-snug">{award.rank}</p>
                    <p className="text-mist/70">{award.event}</p>
                  </div>
                </li>
              ))}
            </ul>

            <dl className="mt-8 border-t border-mist/15">
              {[
                ['My role', FEATURED.role],
                ['Team', FEATURED.team],
              ].map(([label, value]) => (
                <div key={label} className="flex gap-4 py-3.5 border-b border-mist/15">
                  <dt className="w-20 shrink-0 text-mist/70">{label}</dt>
                  <dd className="font-medium">{value}</dd>
                </div>
              ))}
            </dl>

            <a
              href={FEATURED.url}
              target="_blank"
              rel="noopener noreferrer"
              className="ember-btn mt-8 inline-flex items-center gap-2.5 rounded-full text-white font-medium uppercase tracking-widest px-7 py-3.5 text-xs sm:text-sm transition-transform duration-300 hover:-translate-y-0.5"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Watch on Google Drive</span>
            </a>
          </div>
        </div>
      </div>

      {/* Film strip: swipe sideways on phones, three frames side by side from tablet up */}
      <div ref={stripRef} className="film-strip relative overflow-hidden mt-12 sm:mt-24 text-[#e8e2d5]">
        <motion.div aria-hidden="true" style={reduceMotion ? undefined : { x: holesX }} className="film-holes top-3.5" />
        <motion.div aria-hidden="true" style={reduceMotion ? undefined : { x: holesX }} className="film-holes bottom-3.5" />
        <motion.ul style={reduceMotion ? undefined : { x: framesX }} className="no-scrollbar flex md:grid md:grid-cols-3 gap-3 sm:gap-4 overflow-x-auto snap-x snap-mandatory scroll-px-5 px-5 sm:px-8 sm:scroll-px-8 md:px-12 max-w-7xl mx-auto">
          {FILMS.map((film) => (
            <li key={film.title} className="w-[78%] xs:w-[60%] md:w-auto shrink-0 snap-start">
              <a
                href={film.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Watch ${film.title} on ${film.platform}`}
                className="group block"
              >
                <div className="relative aspect-video overflow-hidden rounded-md bg-black">
                  <img
                    src={film.poster}
                    alt=""
                    width={560}
                    height={315}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-ember text-white flex items-center justify-center">
                    <Play className="w-4 h-4 fill-current" />
                  </span>
                </div>
                <div className="pt-3 pb-1">
                  <h3 className="font-bold uppercase text-xl group-hover:text-ember transition-colors">
                    {film.title}
                  </h3>
                  <p className="text-sm opacity-75">
                    {film.event} &middot; {film.role}
                  </p>
                  {film.award && <p className="mt-0.5 text-sm font-medium text-[#ff8a4c]">{film.award}</p>}
                </div>
              </a>
            </li>
          ))}
        </motion.ul>
      </div>

      {/* Event coverage: recap videos, then photos */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 mt-12 sm:mt-24">
        <h3 className="font-black uppercase leading-none text-4xl sm:text-5xl lg:text-6xl">Event coverage</h3>
        <ul className="no-scrollbar max-sm:flex max-sm:overflow-x-auto max-sm:snap-x max-sm:snap-mandatory max-sm:-mx-5 max-sm:px-5 max-sm:scroll-px-5 max-sm:[&>*]:w-[78%] max-sm:[&>*]:shrink-0 max-sm:[&>*]:snap-start mt-6 sm:mt-10 sm:grid sm:grid-cols-3 gap-4 sm:gap-5">
          {EVENT_VIDEOS.map((video) => (
            <li key={video.title}>
              <a
                href={video.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Watch ${video.title} on ${video.platform}`}
                className="group block"
              >
                <div className="relative aspect-video overflow-hidden rounded-2xl bg-black">
                  <img
                    src={video.poster}
                    alt=""
                    width={1200}
                    height={674}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-ember text-white flex items-center justify-center">
                    <Play className="w-4 h-4 fill-current" />
                  </span>
                </div>
                <h4 className="mt-3 font-bold uppercase text-lg leading-tight group-hover:text-ember-ink transition-colors">
                  {video.title}
                </h4>
                <p className="mt-0.5 text-mist/70">{video.role}</p>
              </a>
            </li>
          ))}
        </ul>

        <div className="no-scrollbar max-sm:flex max-sm:overflow-x-auto max-sm:snap-x max-sm:snap-mandatory max-sm:-mx-5 max-sm:px-5 max-sm:scroll-px-5 max-sm:[&>*]:w-[70%] max-sm:[&>*]:shrink-0 max-sm:[&>*]:snap-start mt-8 sm:mt-12 sm:grid sm:grid-cols-2 md:grid-cols-5 gap-3 sm:gap-4">
          {EVENT_PHOTOS.map((photo) => (
            <img
              key={photo.src}
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              decoding="async"
              className={`${photo.span} w-full h-56 sm:h-72 object-cover rounded-2xl`}
            />
          ))}
        </div>
        <p className="mt-4 text-mist/70">
          Event photography: Muhammadiyah 114th anniversary gathering, Tulungagung, 6 December 2026.
        </p>
      </div>
    </section>
  );
}
