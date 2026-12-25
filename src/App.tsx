/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, type MouseEvent } from 'react';
import { Menu, X } from 'lucide-react';
import { PROJECTS } from './constants';
import { Project } from './types';
import Hero from './components/Hero';
import TechMarquee from './components/TechMarquee';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import ProjectGrid from './components/ProjectGrid';
import FilmsSection from './components/FilmsSection';
import MotionSection from './components/MotionSection';
import DesignSection from './components/DesignSection';
import JourneyTimeline from './components/JourneyTimeline';
import CertificatesSection from './components/CertificatesSection';
import SkillGalaxy from './components/SkillGalaxy';
import ContactSection from './components/ContactSection';
import ContactAgent from './components/ContactAgent';
import CustomCursor from './components/CustomCursor';
import ThemeToggle from './components/ThemeToggle';
import SectionReveal from './components/SectionReveal';
import { motion, MotionConfig, useScroll, useSpring } from 'motion/react';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  const [activeSection, setActiveSection] = useState('hero');
  const [menuOpen, setMenuOpen] = useState(false);
  const [caseStudy, setCaseStudy] = useState<Project | null>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    // Prevent browser from restoring scroll position to bottom on page reload
    if (typeof window !== 'undefined' && 'scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    window.scrollTo(0, 0);

    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -60% 0px',
      threshold: 0,
    };

    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);
    const sections = ['hero', 'about', 'services', 'projects', 'films', 'motion', 'design', 'journey', 'certificates', 'skills', 'contact'];
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    const targetId = href.replace('#', '');
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleLogoClick = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { href: '#about', label: 'About' },
    { href: '#services', label: 'Services' },
    { href: '#projects', label: 'Work' },
    { href: '#films', label: 'Films' },
    { href: '#design', label: 'Design' },
    { href: '#journey', label: 'Journey' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <MotionConfig reducedMotion="user">
      <main className="grain bg-ink text-mist selection:bg-ember selection:text-white min-h-screen lg:cursor-none transition-colors duration-300 relative overflow-x-clip font-sans">
        <CustomCursor />

        {/* Spring Progress Bar */}
        <motion.div
          className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-ember via-amber-400 to-brand-primary z-[1000] origin-left shadow-[0_0_12px_rgba(255,90,31,0.6)] overflow-hidden"
          style={{ scaleX }}
        />

        {/* Codecuy-Style Floating Top Navigation Header */}
        <header className="fixed top-0 left-0 right-0 z-[900] px-5 sm:px-8 md:px-12 py-4 sm:py-5 bg-ink/80 backdrop-blur-xl border-b border-mist/10 flex items-center justify-between transition-colors duration-300">
          {/* Brand Wordmark */}
          <a
            href="#"
            onClick={handleLogoClick}
            className="font-black text-xl tracking-tight text-mist flex items-center gap-1 group font-editorial uppercase transition-colors cursor-pointer"
          >
            <span>VINXY</span>
            <span className="text-ember">ID</span>
          </a>

          {/* Center Pill Badge */}
          <div className="hidden xl:inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-ink-soft border border-mist/15 text-[11px] font-mono uppercase tracking-widest text-mist/80 transition-colors">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>Web Developer &bull; Designer &bull; Filmmaker</span>
          </div>

          {/* Right Navigation & Integrated Theme Switcher */}
          <div className="flex items-center gap-4 sm:gap-6 md:gap-8">
            <nav className="hidden lg:flex items-center gap-6 sm:gap-8">
              {navLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="py-3 font-medium text-xs uppercase tracking-widest text-mist/60 hover:text-mist transition-colors font-mono cursor-pointer"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* Editorial Capsule Theme Switcher */}
            <ThemeToggle />

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              className="lg:hidden w-10 h-10 rounded-full border border-mist/20 bg-ink-soft flex items-center justify-center text-mist hover:border-ember/60 transition-colors cursor-pointer"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          {/* Mobile Navigation Panel */}
          {menuOpen && (
            <nav
              id="mobile-menu"
              aria-label="Mobile"
              className="lg:hidden absolute top-full inset-x-0 max-h-[calc(100dvh-5rem)] overflow-y-auto bg-ink border-b border-mist/10 px-5 sm:px-8 pb-4 shadow-2xl"
            >
              {navLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`block py-4 border-b border-mist/10 last:border-b-0 font-mono text-sm uppercase tracking-widest transition-colors ${
                    activeSection === item.href.slice(1) ? 'text-ember-ink' : 'text-mist/80 hover:text-mist'
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          )}
        </header>

        {/* 1. Hero Section (Codecuy Signature Headline & 3D Canvas) */}
        <Hero />

        {/* 2. Infinite Tech Squircle Marquee (Codecuy 2-row brand tiles) */}
        <TechMarquee />

        {/* 3. About Me Section (Codecuy Char-by-Char Scroll Reveal & 3 Giant Ember Stats) */}
        <AboutSection />

        {/* 4. Services Section (Codecuy Warm Paper Sheet with clamp numerals 01-05) */}
        <ServicesSection />

        {/* 5. Projects Section (Codecuy Sticky Stacking Cards + Interactive Chapter Switcher) */}
        <ProjectGrid selectedProject={caseStudy} onSelectProject={setCaseStudy} />

        {/* 6. Short Films (featured poster + film strip) */}
        <FilmsSection />

        {/* Event bumpers on one big screen */}
        <MotionSection />

        {/* Graphic design: event identity, posters, social media */}
        <DesignSection />

        {/* 7. Career & Academic Journey */}
        <SectionReveal>
          <JourneyTimeline />
        </SectionReveal>

        {/* Certificates */}
        <CertificatesSection />

        {/* 8. Competency Architecture / Logical Matrix */}
        <SectionReveal>
          <SkillGalaxy onOpenProject={(id) => setCaseStudy(PROJECTS.find((p) => p.id === id) ?? null)} />
        </SectionReveal>

        {/* 9. Let's Connect / Collaboration */}
        <SectionReveal>
          <ContactSection />
        </SectionReveal>

        {/* Editorial Footer */}
        <footer className="py-20 px-6 md:px-12 text-center border-t border-mist/10 bg-[var(--footer-bg)] relative z-30">
          <div className="max-w-7xl mx-auto flex flex-col items-center">
            <div className="w-14 h-14 rounded-2xl bg-ink-soft flex items-center justify-center mb-6 border border-mist/15 shadow-md">
              <span className="font-editorial font-black text-2xl text-ember">A</span>
            </div>

            <h3 className="font-editorial text-2xl md:text-3xl font-black uppercase tracking-tight mb-3 px-4 text-mist">
              Precision in Logic. Clarity in Design.
            </h3>

            <p className="text-mist/65 font-mono text-[11px] md:text-xs uppercase tracking-widest max-w-lg mx-auto leading-loose px-4 mb-8">
              Designed & Engineered by Alvin Widiantara<br />
              Creative Visual Competition II, 2nd Place Short Film &bull; Informatics
            </p>

            <div className="flex flex-wrap justify-center gap-4 sm:gap-8 px-4 mb-8">
              {[
                { name: 'LinkedIn', url: 'https://www.linkedin.com/in/alvin-widiantara-041067360/' },
                { name: 'GitHub', url: 'https://github.com/Vinxy-id' },
                { name: 'Instagram', url: 'https://www.instagram.com/vinxy.tsx/' },
                { name: 'TikTok', url: 'https://www.tiktok.com/@vinxy070' },
                { name: 'Email', url: 'mailto:alvinwdntr@gmail.com' },
                { name: 'CV Document', url: 'https://vinxy-id.github.io/assets/cv/Alvin_Widiantara_CV.pdf' },
              ].map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[10px] uppercase tracking-[0.2em] text-mist/65 hover:text-ember transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>

            <div className="text-[10px] font-mono text-mist/65">
              &copy; {new Date().getFullYear()} Alvin Widiantara (Vinxy-ID). Crafted with React 19, Vite, Three.js, Tailwind CSS & Motion.
            </div>
          </div>
        </footer>

        {/* Floating Virtual Collaborator AI Agent */}
        <ContactAgent />
      </main>
    </MotionConfig>
  );
}
