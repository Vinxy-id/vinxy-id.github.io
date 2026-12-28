/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { SKILLS } from '../constants';
import { Cpu, Terminal, Palette, Code, Film, ArrowUpRight } from 'lucide-react';
import SpotlightCard from './SpotlightCard';

const CHIP =
  'inline-flex items-center gap-1 rounded-full border border-mist/15 bg-ink/70 px-3 py-1.5 text-xs text-mist/80 hover:border-ember/60 hover:text-mist transition-colors cursor-pointer';

export default function SkillGalaxy({ onOpenProject }: { onOpenProject: (id: string) => void }) {
  const categories = Array.from(new Set(SKILLS.map((s) => s.category)));

  const categoryIcons: Record<string, typeof Cpu> = {
    Design: Palette,
    Frontend: Code,
    Backend: Terminal,
    Logic: Cpu,
    Production: Film,
  };

  return (
    <section id="skills" className="py-14 sm:py-28 px-5 sm:px-8 md:px-12 max-w-7xl mx-auto transition-colors duration-300">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-16 gap-3 sm:gap-6">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-mist/65 mb-3">
            <Cpu className="w-3.5 h-3.5 text-ember" />
            <span>What I work with</span>
          </div>
          <h2 className="font-editorial text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight text-mist">
            Skills.
          </h2>
        </div>
        <p className="text-mist/60 max-w-md font-sans text-xs sm:text-sm leading-relaxed">
          Every skill here links to the work where I used it.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {categories.map((category, catIdx) => {
          const Icon = categoryIcons[category] || Cpu;
          const skillsInCategory = SKILLS.filter((s) => s.category === category);

          return (
            <motion.div
              key={category}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: catIdx * 0.06, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: false, amount: 0.1 }}
            >
              <SpotlightCard className="p-5 sm:p-7 h-full flex flex-col justify-between bg-ink-soft border border-mist/10 rounded-3xl">
                <div>
                  <div className="flex items-center justify-between mb-4 sm:mb-6 pb-3 sm:pb-4 border-b border-mist/10">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-ember/10 border border-ember/20 flex items-center justify-center text-ember">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h3 className="font-editorial text-xl font-black uppercase tracking-wider text-mist">
                        {category}
                      </h3>
                    </div>
                    <span className="font-mono text-[10px] text-mist/65 uppercase tracking-widest font-semibold">
                      {skillsInCategory.length} skills
                    </span>
                  </div>

                  <ul className="space-y-3.5 sm:space-y-5">
                    {skillsInCategory.map((skill) => (
                      <li key={skill.name}>
                        <p className="text-mist font-medium mb-1.5">{skill.name}</p>
                        <div className="flex flex-wrap gap-2">
                          {skill.proof.map(({ label, projectId, href }) =>
                            projectId ? (
                              <button key={label} type="button" onClick={() => onOpenProject(projectId)} className={CHIP}>
                                {label}
                              </button>
                            ) : (
                              <a
                                key={label}
                                href={href}
                                {...(href?.startsWith('#')
                                  ? {
                                      onClick: (e: { preventDefault: () => void }) => {
                                        e.preventDefault();
                                        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
                                      },
                                    }
                                  : { target: '_blank', rel: 'noopener noreferrer' })}
                                className={CHIP}
                              >
                                {label}
                                <ArrowUpRight className="w-3 h-3 text-ember" aria-hidden="true" />
                              </a>
                            )
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

              </SpotlightCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
