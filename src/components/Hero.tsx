/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion, useScroll, useTransform } from 'motion/react';
import {
  Download,
  Copy,
  Check,
  Trophy,
  Code2,
  Cpu,
  ArrowUpRight,
  X,
  Award,
} from 'lucide-react';
import { useModal } from '../hooks/useModal';
import HeroPortrait from './HeroPortrait';

// Decorative background: if its chunk fails to load, the page simply goes without it
const ThreeCanvas = lazy(() =>
  import('./ThreeCanvas').catch(() => ({ default: () => null }))
);

const AWARDS_LIST = [
  {
    rank: '1st Place Winner',
    title: 'Eco Culture 2026, Creative Video',
    organizer: 'UIN Sayyid Ali Rahmatullah Tulungagung',
    year: '2026',
    tag: 'Creative Video',
  },
  {
    rank: '4th Place',
    title: 'National Business Case BMNC 2026',
    organizer: 'FEB Universitas Airlangga x BMN Institute',
    year: '2026',
    tag: 'Strategic Case & EV Study',
  },
  {
    rank: 'Semifinalist',
    title: 'STACK Hackathon 2026',
    organizer: 'Google Developer Group on Campus ITB',
    year: '2026',
    tag: 'Hackathon',
  },
  {
    rank: '1st Place Winner',
    title: 'Embun Theater Festival 2024',
    organizer: 'Universitas Bhinneka PGRI',
    year: '2024',
    tag: 'Short Film',
  },
  {
    rank: '2nd Place Winner',
    title: 'Creative Visual Competition II 2025',
    organizer: 'Universitas Surabaya (UBAYA)',
    year: '2025',
    tag: 'Short Film',
  },
  {
    rank: 'Best Actor & Script',
    title: 'Inhum Dhipotion Showcase 2024',
    organizer: 'Arts & Cultural Committee',
    year: '2024',
    tag: 'Double Category Winner',
  },
];

export default function Hero() {
  const [copied, setCopied] = useState(false);
  const [awardModalOpen, setAwardModalOpen] = useState(false);
  const [canvasReady, setCanvasReady] = useState(false);

  // Hold the 3D background back until the page has loaded, so the headline appears first
  useEffect(() => {
    let timer: number | undefined;
    const schedule = () => {
      timer = window.setTimeout(() => setCanvasReady(true), 300);
    };
    // Also waits for the loader in index.html, so its curtain lifts smoothly
    const loading = document.documentElement.classList.contains('is-loading');
    const event = loading ? 'loader:done' : 'load';
    if (!loading && document.readyState === 'complete') schedule();
    else window.addEventListener(event, schedule, { once: true });
    return () => {
      window.removeEventListener(event, schedule);
      window.clearTimeout(timer);
    };
  }, []);

  // The two halves of the headline part ways as the hero scrolls out of view
  const reduceMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const codeX = useTransform(scrollYProgress, [0, 0.4], ['0vw', '-5vw']);
  const filmX = useTransform(scrollYProgress, [0, 0.4], ['0vw', '5vw']);
  const headlineOpacity = useTransform(scrollYProgress, [0.1, 0.4], [1, 0.5]);

  // Parallax: the further back a layer sits, the more it lags behind the page.
  // All of them drift down, so the cut edge of the portrait stays behind the cards.
  const wavesY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const headlineY = useTransform(scrollYProgress, [0, 1], [0, 64]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 22]);

  const awardDialogRef = useModal(awardModalOpen, () => setAwardModalOpen(false));

  const copyEmail = () => {
    navigator.clipboard.writeText('alvinwdntr@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const stats = [
    {
      label: 'Award Recognition',
      value: '1st Place',
      desc: 'Creative Video · Eco Culture 2026',
      icon: Trophy,
      clickable: true,
    },
    {
      label: 'Studying',
      value: 'Informatics',
      desc: 'Universitas Bhinneka PGRI',
      icon: Code2,
      clickable: false,
    },
    {
      label: 'Projects Online',
      value: '6+ Live',
      desc: 'Websites, maps, apps & a game',
      icon: Cpu,
      clickable: false,
    },
  ];

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen flex flex-col justify-between pt-24 sm:pt-28 md:pt-32 pb-12 sm:pb-16 overflow-hidden bg-ink text-mist"
      style={{ overflowX: 'clip' }}
    >
      {/* Top Editorial Metadata (Codecuy Style) */}
      <div className="flex justify-between items-center px-5 sm:px-8 md:px-12 z-20 w-full">
        <span className="text-mist/65 text-[10px] sm:text-xs md:text-sm font-medium uppercase tracking-[0.12em] sm:tracking-[0.25em] truncate">
          Tulungagung, East Java
        </span>
        <span className="hidden sm:inline text-mist/65 text-xs sm:text-sm font-medium uppercase tracking-[0.25em]">
          Code &times; Short Film
        </span>
      </div>

      {/* Interactive Full-Bleed 3D Cyber Wavefield */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden opacity-55 hover:opacity-85 transition-opacity duration-700 pointer-events-auto">
        {canvasReady && (
          <Suspense fallback={null}>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              style={reduceMotion ? undefined : { y: wavesY }}
              className="w-full h-full"
            >
              <ThreeCanvas className="w-full h-full" />
            </motion.div>
          </Suspense>
        )}
      </div>

      {/* On large screens the portrait stands between the two halves of the headline */}
      <div className="loader-rise relative flex-1 flex flex-col justify-between w-full pointer-events-none">
      {/* Central Screen-Filling Headline */}
      <div className="z-10 my-auto pt-6 pb-6 sm:pt-8 lg:py-8 w-full px-4 sm:px-6">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="font-black uppercase tracking-tight leading-none text-center text-[12.5vw] sm:text-[11vw] md:text-[11.5vw] lg:text-[9.6vw] lg:flex lg:justify-center lg:gap-[21vw] select-none"
        >
          <motion.span
            style={reduceMotion ? undefined : { x: codeX, y: headlineY, opacity: headlineOpacity }}
            className="hero-heading inline-block"
          >
            I code.
          </motion.span>{' '}
          <motion.span
            style={reduceMotion ? undefined : { x: filmX, y: headlineY, opacity: headlineOpacity }}
            className="heading-ember inline-block"
          >
            I film.
          </motion.span>
        </motion.h1>

        <motion.div
          style={reduceMotion ? undefined : { y: portraitY }}
          className="relative mx-auto -mt-3 w-[min(78vw,20rem)] lg:absolute lg:mt-0 lg:left-1/2 lg:-translate-x-1/2 lg:-bottom-14 lg:w-[min(38vw,66vh)]"
        >
          <HeroPortrait loadAlternate={canvasReady} className="relative w-full" />
        </motion.div>

        <div className="relative text-center -mt-4 lg:hidden">
          <span className="text-mist/70 font-mono text-[11px] sm:text-xs md:text-sm uppercase tracking-[0.14em] sm:tracking-[0.28em] font-medium inline-block max-w-[95vw]">
            Alvin Widiantara &bull; Informatics Student
          </span>
        </div>
      </div>

      {/* Bottom Editorial Bar (Codecuy Style) */}
      <div className="relative z-20 flex flex-col lg:flex-row justify-between items-center lg:items-end px-5 sm:px-8 md:px-12 gap-6 sm:gap-8 *:pointer-events-auto">
        {/* Left Subhead */}
        <div className="max-w-[320px] sm:max-w-[340px] lg:max-w-[24vw] text-center lg:text-left">
          <span className="hidden lg:block mb-3 text-mist/70 font-mono text-xs uppercase tracking-[0.14em] font-medium">
            Alvin Widiantara &bull; Informatics Student
          </span>
          <p className="text-mist/80 font-light uppercase tracking-wide leading-relaxed text-xs sm:text-sm md:text-base lg:text-sm xl:text-base">
            Looking for a front-end internship. I build web apps and interactive maps, and edit award-winning short films.
          </p>
        </div>

        {/* Right Action Buttons with Clean Responsive Flex */}
        <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-stretch gap-2.5 sm:gap-3 w-full sm:w-auto">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="ember-btn inline-flex items-center justify-center gap-2 rounded-full text-white font-medium uppercase tracking-widest px-6 py-3.5 sm:px-8 sm:py-3.5 text-xs sm:text-sm transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer shadow-lg shadow-ember/20"
          >
            <span className="whitespace-nowrap">Let's work together</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <div className="flex items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
            <a
              href="https://vinxy-id.github.io/assets/cv/Alvin_Widiantara_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-initial lg:flex-1 inline-flex items-center justify-center gap-2 rounded-full border border-mist/20 hover:border-mist/50 bg-ink-soft text-mist font-medium uppercase tracking-widest px-5 py-3 sm:px-6 sm:py-3.5 text-xs sm:text-sm transition-colors cursor-pointer text-center"
            >
              <Download className="w-3.5 h-3.5 text-ember" />
              <span>CV</span>
            </a>

            <button
              onClick={copyEmail}
              className="flex-1 sm:flex-initial lg:flex-1 inline-flex items-center justify-center gap-2 rounded-full border border-mist/20 hover:border-mist/50 bg-ink-soft text-mist font-medium uppercase tracking-widest px-5 py-3 sm:px-6 sm:py-3.5 text-xs sm:text-sm transition-colors cursor-pointer text-center"
              title="Copy Email Address"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-positive-ink" />
                  <span className="text-positive-ink">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-ember" />
                  <span>Email</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      </div>

      {/* Bottom Bento Metric Cards */}
      <div className="relative z-10 px-5 sm:px-8 md:px-12 max-w-7xl w-full mx-auto mt-8 sm:mt-12 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div
              key={i}
              onClick={() => {
                if (stat.clickable) {
                  setAwardModalOpen(true);
                }
              }}
              className={`p-4 sm:p-5 rounded-2xl bg-ink-soft border border-mist/10 flex items-center justify-between group hover:border-ember/40 transition-colors duration-300 ${
                stat.clickable ? 'cursor-pointer active:scale-[0.98]' : ''
              }`}
              role={stat.clickable ? 'button' : undefined}
              tabIndex={stat.clickable ? 0 : undefined}
              onKeyDown={(e) => {
                if (stat.clickable && (e.key === 'Enter' || e.key === ' ')) {
                  e.preventDefault();
                  setAwardModalOpen(true);
                }
              }}
              title={stat.clickable ? 'Click to view verified awards from CV' : undefined}
            >
              <div className="min-w-0 pr-2 sm:pr-0 lg:pr-2">
                <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 mb-0.5">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-mist/65">
                    {stat.label}
                  </span>
                  {stat.clickable && (
                    <span className="text-[9px] font-mono uppercase px-1.5 py-0.2 rounded bg-ember/15 text-ember-ink whitespace-nowrap">
                      View all ({AWARDS_LIST.length})
                    </span>
                  )}
                </div>
                <span className="font-editorial text-xl sm:text-lg md:text-xl lg:text-2xl font-black text-mist tracking-tight block">
                  {stat.value}
                </span>
                <span className="text-[11px] sm:text-xs text-mist/60 font-light block">
                  {stat.desc}
                </span>
              </div>
              <div className="w-10 h-10 shrink-0 rounded-xl bg-ember/10 border border-ember/20 flex sm:hidden lg:flex items-center justify-center text-ember group-hover:scale-110 transition-transform">
                <Icon className="w-5 h-5" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Verified Awards Modal */}
      <AnimatePresence>
        {awardModalOpen && (
          <div
            className="fixed inset-0 z-[950] flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-md"
            onClick={() => setAwardModalOpen(false)}
          >
            <motion.div
              ref={awardDialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="awards-modal-title"
              tabIndex={-1}
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-lg outline-none rounded-3xl bg-ink-soft border border-mist/20 p-5 sm:p-8 shadow-2xl text-mist"
            >
              <div className="flex items-center justify-between pb-4 border-b border-mist/10">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-ember/15 border border-ember/30 flex items-center justify-center text-ember">
                    <Trophy className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 id="awards-modal-title" className="font-editorial text-lg sm:text-xl font-bold uppercase tracking-tight text-mist">
                      Honors & Awards
                    </h3>
                    <p className="font-mono text-[10px] sm:text-[11px] text-mist/65 uppercase tracking-wider">
                      Verified from Official CV
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setAwardModalOpen(false)}
                  className="w-8 h-8 rounded-full border border-mist/15 flex items-center justify-center text-mist/60 hover:text-mist hover:border-mist/40 transition-colors cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-4 sm:mt-5 space-y-2.5 sm:space-y-3 max-h-[60vh] overflow-y-auto pr-1">
                {AWARDS_LIST.map((aw, idx) => (
                  <div
                    key={idx}
                    className="p-3 sm:p-3.5 rounded-2xl bg-ink border border-mist/10 flex items-start justify-between gap-3 hover:border-ember/30 transition-colors"
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="font-editorial text-sm sm:text-base font-bold text-ember-ink">
                          {aw.rank}
                        </span>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-mist/10 text-mist/70">
                          {aw.year}
                        </span>
                      </div>
                      <h4 className="text-xs sm:text-sm font-semibold text-mist leading-tight">
                        {aw.title}
                      </h4>
                      <p className="text-[11px] sm:text-xs text-mist/60 mt-0.5">
                        {aw.organizer}
                      </p>
                    </div>
                    <span className="text-[9px] sm:text-[10px] font-mono text-mist/65 whitespace-nowrap self-start mt-1 hidden xs:inline">
                      {aw.tag}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-5 pt-3.5 border-t border-mist/10 flex justify-between items-center text-xs">
                <span className="text-mist/65 font-mono text-[10px] sm:text-[11px]">
                  Total {AWARDS_LIST.length} competitive honors
                </span>
                <button
                  onClick={() => setAwardModalOpen(false)}
                  className="px-4 py-2 rounded-full bg-ember text-white font-medium uppercase tracking-wider text-[11px] hover:opacity-90 transition-opacity cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
