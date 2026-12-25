/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { Award, GraduationCap, Code2, Sparkles, Calendar, MapPin, ArrowUpRight } from 'lucide-react';
import SpotlightCard from './SpotlightCard';

interface Milestone {
  year: string;
  role: string;
  organization: string;
  location: string;
  badge?: string;
  description: string;
  highlights: string[];
  icon: typeof Award;
}

const MILESTONES: Milestone[] = [
  {
    year: '2026',
    role: '1st Place, Creative Video',
    organization: 'Eco Culture 2026 (UIN SATU Tulungagung)',
    location: 'Tulungagung, Indonesia',
    badge: '1st Place',
    description: 'Won 1st place in a team of three with "Pincuk Mawon", a short video about choosing traditional leaf wrapping over plastic at a local market.',
    highlights: ['Visual Storytelling', 'Short Video Production', 'Teamwork'],
    icon: Award,
  },
  {
    year: '2026',
    role: '4th Place',
    organization: 'National Business Case BMNC (FEB UNAIR)',
    location: 'Surabaya, Indonesia',
    badge: 'National Finalist',
    description: 'Formulated corporate scalability and nationwide franchise roadmap for GBT Laras Imbang (75-year automotive specialist), engineering a Hub & Spoke replication model, EV-ready diagnostic centers, and Malaysia JV entry strategy.',
    highlights: ['Two-Tier Hub & Spoke Model', 'EV Precision Infrastructure', 'Financial Feasibility & BEP', 'Global Market Entry Strategy'],
    icon: Award,
  },
  {
    year: '2026',
    role: 'Semifinalist, STACK Hackathon',
    organization: 'Google Developer Group on Campus ITB',
    location: 'Indonesia',
    badge: 'Hackathon',
    description: 'Reached the semifinals with Team Mepet Deadline in Case 1, Smarter Campus and Learning, with PeerStack, a peer-mentoring concept for introductory programming courses.',
    highlights: ['Peer-Mentoring Concept', 'EdTech', 'Teamwork'],
    icon: Code2,
  },
  {
    year: '2026',
    role: 'Team Member, Concept & Prototype',
    organization: 'SI-MUKTI (LKTIN 2026, four-person team)',
    location: 'Tulungagung / Kebumen',
    badge: 'Spatial & GIS',
    description: 'Worked in a four-person team on a student paper and prototype: a supply chain platform concept combining Leaflet Web-GIS mapping, AI volumetric measurement, and QR traceability for traditional tile & marble industries.',
    highlights: ['Web-GIS Geospatial Analytics', 'Volumetric AI Pipeline', 'PostGIS 16+ DDL & Spatials', 'Smart Contract QR Traceability'],
    icon: Sparkles,
  },
  {
    year: '2025',
    role: '2nd Place, Short Film',
    organization: 'Creative Visual Competition II (UBAYA)',
    location: 'Surabaya / National',
    badge: 'Silver Award',
    description: 'Awarded 2nd Place in Short Film at Creative Visual Competition II, held by Universitas Surabaya (UBAYA).',
    highlights: ['2nd Place Short Film', 'Cinematic Visual Storytelling'],
    icon: Award,
  },
  {
    year: '2024',
    role: '1st Place, Short Film',
    organization: 'Embun Theater Festival & Inhum Dhipotion',
    location: 'East Java, Indonesia',
    badge: 'Gold Award & Best Script',
    description: 'Awarded 1st Place in Short Film at Embun Festival UBhi 2024. Also earned dual honors for Best Actor and Best Script at Inhum Dhipotion Showcase for dramatic screenwriting and technical audiovisual production.',
    highlights: ['1st Place Short Film Production', 'Best Actor & Best Script Award', 'Audiovisual Color Grading', 'Film Editing'],
    icon: Award,
  },
  {
    year: 'Oct 2026 — Present',
    role: 'Vice Chair',
    organization: 'UKM MC Mahaswara, Universitas Bhinneka PGRI',
    location: 'East Java, Indonesia',
    badge: 'Student Organization',
    description: "Serving on the executive board of the university's Master of Ceremonies student organization for the 2026/2027 term.",
    highlights: ['Leadership', 'Public Speaking', 'Student Organization'],
    icon: Sparkles,
  },
  {
    year: '2025 — Present',
    role: 'Informatics Student & Research Assistant',
    organization: 'Universitas Bhinneka PGRI',
    location: 'East Java, Indonesia',
    badge: 'Academics & Research',
    description: 'Focusing on core computing foundations: algorithms, geospatial information systems (GIS), and distributed systems. Student research assistant on the E-SCM project (Aug to Sep 2026), working with Laravel 11 and FastAPI.',
    highlights: ['Algorithm & Data Structures', 'Relational & Spatial Databases', 'FastAPI & Statsmodels Microservices', 'Midtrans Payment Integration'],
    icon: GraduationCap,
  },
];

export default function JourneyTimeline() {
  const reduceMotion = useReducedMotion();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  // Heading lines slide in from opposite sides and lock together
  const { scrollYProgress: headingProgress } = useScroll({ target: headingRef, offset: ['start end', 'center center'] });
  const topLineX = useTransform(headingProgress, [0, 0.9], ['-5vw', '0vw']);
  const bottomLineX = useTransform(headingProgress, [0, 0.9], ['5vw', '0vw']);

  // The line between the milestone cards draws itself as they are read
  const { scrollYProgress: lineProgress } = useScroll({ target: gridRef, offset: ['start 0.7', 'end 0.6'] });

  return (
    <section id="journey" className="py-28 px-5 sm:px-8 md:px-12 max-w-7xl mx-auto transition-colors duration-300">
      {/* Editorial About Header (Codecuy Style) */}
      <div className="mb-20">
        <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-mist/65 mb-4">
          <span className="w-2 h-2 rounded-full bg-ember" />
          <span>About Me · Career & Academic Milestones</span>
        </div>

        <h2 ref={headingRef} className="font-editorial text-4xl sm:text-7xl md:text-8xl font-black uppercase tracking-tight text-mist mb-8">
          <motion.span style={reduceMotion ? undefined : { x: topLineX }} className="text-mist/50 block">
            THE JOURNEY &
          </motion.span>
          <motion.span style={reduceMotion ? undefined : { x: bottomLineX }} className="block">
            COMPUTATIONAL ROOTS.
          </motion.span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start border-t border-mist/10 pt-8">
          <p className="lg:col-span-8 font-sans text-base sm:text-lg md:text-xl text-mist/80 leading-relaxed font-normal">
            I’m <strong className="text-mist font-semibold">Alvin Widiantara</strong>, an Informatics student, web developer, designer, and short filmmaker. I work on <strong className="text-mist font-semibold">web apps</strong>, <strong className="text-mist font-semibold">interactive Web-GIS maps</strong>, and <strong className="text-mist font-semibold">short film editing</strong>. I won <strong className="text-ember-ink font-semibold">1st place in the Eco Culture 2026 creative video competition</strong> and placed <strong className="text-ember-ink font-semibold">4th in the BMNC 2026 National Business Case Competition (FEB UNAIR)</strong> with my team, and have won awards for short films.
          </p>

          <div className="lg:col-span-4 flex flex-col gap-3">
            <div className="p-4 rounded-2xl bg-ink-soft border border-mist/10 flex items-center justify-between">
              <span className="font-mono text-xs text-mist/65 uppercase tracking-wider">BMNC 2026 Case</span>
              <span className="font-editorial text-xl font-black text-gold-ink">4th Place</span>
            </div>
          </div>
        </div>
      </div>

      {/* Milestones Bento Grid */}
      <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 gap-6 relative">
        <motion.div
          aria-hidden="true"
          style={reduceMotion ? undefined : { scaleY: lineProgress }}
          className="hidden md:block absolute left-1/2 -ml-px inset-y-0 w-0.5 rounded-full bg-ember origin-top"
        />
        {MILESTONES.map((item, idx) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.year + item.role}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: false, amount: 0.1 }}
            >
              <SpotlightCard className="p-8 h-full flex flex-col justify-between bg-ink-soft border border-mist/10 rounded-3xl">
                <div>
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <span className="font-mono text-xs font-semibold px-3 py-1 rounded-full bg-ember/10 text-ember-ink border border-ember/25">
                      {item.year}
                    </span>
                    {item.badge && (
                      <span className="font-mono text-[11px] uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-mist/5 text-mist/70 border border-mist/10">
                        {item.badge}
                      </span>
                    )}
                  </div>

                  <div className="flex items-start gap-3.5 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-ember/10 border border-ember/20 flex items-center justify-center shrink-0 text-ember mt-1">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-xl sm:text-2xl font-editorial font-black uppercase tracking-tight text-mist">{item.role}</h3>
                      <p className="text-sm text-mist/60 font-medium">{item.organization}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs text-mist/65 font-mono mb-4">
                    <MapPin className="w-3.5 h-3.5 text-ember" />
                    <span>{item.location}</span>
                  </div>

                  <p className="text-sm text-mist/70 leading-relaxed mb-6 font-normal">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-mist/10">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-mist/65 block mb-2.5 font-bold">
                    Competencies Applied:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {item.highlights.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-ink/70 border border-mist/10 text-mist/80"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
