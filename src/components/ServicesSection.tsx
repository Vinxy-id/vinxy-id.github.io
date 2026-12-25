/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

const SERVICES = [
  {
    number: '01',
    name: 'Frontend Development',
    description: 'Building production-grade interfaces with React, Next.js and TypeScript, component-driven, type-safe and maintainable at scale.',
  },
  {
    number: '02',
    name: 'Web-GIS & Spatial Architecture',
    description: 'Architecting interactive spatial mapping dashboards with Leaflet, Mapbox, PostGIS, and real-time volumetric calculation pipelines.',
  },
  {
    number: '03',
    name: 'UI/UX & Design Systems',
    description: 'Translating designs into pixel-perfect, responsive layouts with clean, semantic and accessible markup that holds up everywhere.',
  },
  {
    number: '04',
    name: 'Cross-Platform Mobile (Flutter)',
    description: 'Engineering native mobile experiences with responsive interactions, gamified inventories, and offline-first SQLite architectures.',
  },
  {
    number: '05',
    name: 'Motion Design & Interaction',
    description: 'Adding purposeful animation and kinetic typography with Framer Motion, Three.js and Premiere/After Effects to bring interfaces to life without hurting performance.',
  },
];

function ServiceRow({ service }: { service: (typeof SERVICES)[number]; key?: string }) {
  const reduceMotion = useReducedMotion();
  const rowRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: rowRef, offset: ['start 0.95', 'end 0.15'] });
  // The divider draws itself, then the number lights up while the row is mid-screen
  const lineScale = useTransform(scrollYProgress, [0, 0.4], [0, 1]);
  const glow = useTransform(scrollYProgress, [0.25, 0.45, 0.65, 0.85], [0, 1, 1, 0]);

  return (
    <div
      ref={rowRef}
      className="group relative flex items-start gap-5 sm:gap-8 md:gap-12 py-8 sm:py-10 md:py-12 cursor-default transition-all duration-300"
      style={{ borderTop: '1px solid rgba(26,23,20,0.15)' }}
    >
      <motion.span
        aria-hidden="true"
        style={reduceMotion ? { scaleX: 0 } : { scaleX: lineScale }}
        className="absolute -top-px left-0 w-full h-0.5 bg-ember origin-left"
      />

      {/* Massive Number */}
      <span
        className="relative font-black leading-none shrink-0 text-paper-ink/30 transition-colors duration-300 group-hover:text-ember select-none"
        style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
      >
        {service.number}
        <motion.span
          aria-hidden="true"
          style={{ opacity: reduceMotion ? 0 : glow }}
          className="absolute inset-0 text-ember"
        >
          {service.number}
        </motion.span>
      </span>

      {/* Title & Description */}
      <div className="flex flex-col gap-3 sm:gap-4 pt-1 flex-1">
        <h3
          className="font-medium uppercase leading-tight transition-transform duration-300 group-hover:translate-x-2 text-paper-ink"
          style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
        >
          {service.name}
        </h3>
        <p
          className="font-light leading-relaxed max-w-2xl opacity-70 text-paper-ink"
          style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}
        >
          {service.description}
        </p>
      </div>

      {/* Animated Hover Arrow */}
      <ArrowUpRight className="hidden sm:block w-8 h-8 md:w-10 md:h-10 shrink-0 self-center text-transparent -translate-x-3 transition-all duration-300 group-hover:text-ember group-hover:translate-x-0" />
    </div>
  );
}

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="bg-paper text-paper-ink rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-12 py-20 sm:py-24 md:py-32 relative z-10 -mt-10 sm:-mt-12 md:-mt-14"
    >
      <div className="flex items-center justify-center gap-3 mb-6">
        <span className="w-1.5 h-1.5 rounded-full bg-ember" />
        <span className="text-paper-ink/50 text-xs sm:text-sm font-medium uppercase tracking-[0.3em]">
          What I do
        </span>
      </div>

      <h2
        className="font-black uppercase text-center mb-16 sm:mb-20 md:mb-28 leading-none"
        style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
      >
        Services
      </h2>

      <div className="max-w-5xl mx-auto flex flex-col">
        {SERVICES.map((service) => (
          <ServiceRow key={service.number} service={service} />
        ))}
      </div>
    </section>
  );
}
