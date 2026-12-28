/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

interface Milestone {
  year: string;
  role: string;
  organization: string;
  note?: string;
}

const MILESTONES: Milestone[] = [
  { year: 'Oct 2026 to now', role: 'Vice Chair', organization: 'UKM MC Mahaswara, Universitas Bhinneka PGRI', note: 'Board member of the campus MC organization for the 2026/2027 term.' },
  { year: '2025 to now', role: 'Informatics Student', organization: 'Universitas Bhinneka PGRI', note: 'Also a student research assistant on the E-SCM project, August to September 2026.' },
  { year: '2026', role: '1st Place, Creative Video', organization: 'Eco Culture 2026, UIN SATU Tulungagung', note: 'Team of three. "Pincuk Mawon" is about choosing leaf wrapping over plastic at a local market.' },
  { year: '2026', role: '4th Place, Business Case', organization: 'BMNC 2026, FEB Universitas Airlangga', note: 'A national franchise plan for the car repair business GBT Laras Imbang.' },
  { year: '2026', role: 'Semifinalist, STACK Hackathon', organization: 'Google Developer Group on Campus ITB', note: 'Team Mepet Deadline, with PeerStack, a peer-mentoring concept for programming courses.' },
  { year: '2026', role: 'Paper and Prototype, LKTIN', organization: 'Universitas Negeri Medan', note: 'Team of four. We proposed SI-MUKTI, a supply chain platform for marble and tile makers.' },
  { year: '2025', role: '2nd Place, Short Film', organization: 'Creative Visual Competition II, UBAYA', note: 'Editor of Pantese.' },
  { year: '2024', role: '1st Place, Short Film', organization: 'Embun Theater Festival', note: 'Editor of Pantese.' },
  { year: '2024', role: 'Best Actor and Best Script', organization: 'Inhum Dhipotion Showcase' },
];

export default function JourneyTimeline() {
  const reduceMotion = useReducedMotion();
  const listRef = useRef<HTMLOListElement>(null);

  // The line beside the list draws itself as the milestones are read
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 0.75', 'end 0.6'] });

  return (
    <section id="journey" className="py-14 sm:py-28 px-5 sm:px-8 md:px-12 max-w-7xl mx-auto transition-colors duration-300">
      <h2 className="font-editorial text-5xl sm:text-7xl md:text-8xl font-black uppercase tracking-tight text-mist mb-10 sm:mb-14">
        Journey
      </h2>

      <ol ref={listRef} className="relative pl-6 sm:pl-10">
        <li aria-hidden="true" className="absolute left-0 inset-y-0 w-0.5 rounded-full bg-mist/10 overflow-hidden">
          <motion.span
            style={reduceMotion ? undefined : { scaleY: scrollYProgress }}
            className="block w-full h-full bg-ember origin-top"
          />
        </li>
        {MILESTONES.map((item) => (
          <li
            key={item.year + item.role}
            className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-1 py-5 sm:py-6 border-b border-mist/10 last:border-b-0"
          >
            <span className="md:col-span-2 font-mono text-xs sm:text-sm text-ember-ink md:pt-1.5">{item.year}</span>
            <div className="md:col-span-5">
              <h3 className="font-editorial text-lg sm:text-2xl font-bold leading-snug text-mist">{item.role}</h3>
              <p className="text-sm sm:text-base text-mist/70">{item.organization}</p>
            </div>
            {item.note && (
              <p className="md:col-span-5 text-sm sm:text-base text-mist/70 leading-relaxed md:pt-1">{item.note}</p>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
