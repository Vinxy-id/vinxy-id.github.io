/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { Pause, Play } from 'lucide-react';

// `name` is the file in public/assets/motion; `seconds` is its length
const BUMPERS = [
  { name: 'jurnalistik', title: 'Pelatihan Jurnalistik 16', event: 'Journalism training', seconds: 9 },
  { name: 'ukm-mc', title: 'Workshop dan Diklat', event: 'UKM MC Mahaswara', seconds: 5.7 },
  { name: 'teater-embun', title: 'Orientasi Keanggotaan', event: 'UKM Teater Embun', seconds: 7 },
  { name: 'mc-countdown', title: 'Stage Countdown', event: 'UKM MC Mahaswara', seconds: 5.2 },
  { name: 'aicademy', title: 'AIcademy Goes to Campus', event: 'Universitas Bhinneka PGRI', seconds: 5 },
  { name: 'mc-inaugurasi', title: 'Inagurasi Abirama 27', event: 'UKM MC Mahaswara', seconds: 5.5 },
  { name: 'teater-talkshow', title: 'Talkshow', event: 'UKM Teater Embun', seconds: 5.5 },
  { name: 'infortrix', title: 'Workshop Competition', event: 'Informatics student event', seconds: 3.6 },
];

const file = (name: string) => `./assets/motion/${name}`;
const clock = (seconds: number) => `00:${String(Math.floor(seconds)).padStart(2, '0')}`;

/** One big screen that runs through the event bumpers; picking one keeps it on repeat */
export default function MotionSection() {
  const reducedMotion = useReducedMotion();
  const screenRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const clockRef = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(0);
  const [picked, setPicked] = useState(false);
  const [playing, setPlaying] = useState(!reducedMotion);
  const [inView, setInView] = useState(false);
  const bumper = BUMPERS[active];

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.25 });
    observer.observe(screenRef.current!);
    return () => observer.disconnect();
  }, []);

  // Nothing is downloaded or played until the screen is in view
  useEffect(() => {
    const video = videoRef.current!;
    if (playing && inView) video.play().catch(() => {});
    else video.pause();
  }, [active, playing, inView]);

  // Straight on the elements, so the section does not re-render on every frame
  useEffect(() => {
    if (!playing || !inView) return;
    let frame = 0;
    const tick = () => {
      const time = videoRef.current?.currentTime ?? 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${Math.min(time / bumper.seconds, 1)})`;
      if (clockRef.current) clockRef.current.textContent = clock(time);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [bumper, playing, inView]);

  // Keep the current thumbnail visible in the sideways list, without moving the page
  useEffect(() => {
    const list = listRef.current!;
    const item = list.children[active] as HTMLElement;
    list.scrollTo({
      left: item.offsetLeft - (list.clientWidth - item.clientWidth) / 2,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  }, [active, reducedMotion]);

  const pick = (index: number) => {
    setPicked(true);
    setPlaying(true);
    if (index === active) videoRef.current!.currentTime = 0;
    else setActive(index);
  };

  return (
    <section id="motion" className="bg-ink text-mist py-20 sm:py-24 md:py-32 relative z-10 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12">
        <h2
          className="hero-heading font-black uppercase leading-none mb-8 sm:mb-10"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Motion
        </h2>

        <div className="rounded-3xl border border-mist/15 bg-ink-soft p-3 sm:p-5">
          <div className="grid lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] gap-5 lg:gap-8">
            {/* The screen */}
            <div ref={screenRef} className="aspect-video overflow-hidden rounded-2xl bg-black">
              <video
                key={bumper.name}
                ref={videoRef}
                src={`${file(bumper.name)}.mp4`}
                poster={`${file(bumper.name)}${playing ? '-start' : ''}.webp`}
                aria-label={`${bumper.title}, animated bumper without sound`}
                preload="none"
                loop={picked}
                muted
                playsInline
                onEnded={() => setActive((active + 1) % BUMPERS.length)}
                className="w-full h-full object-cover"
              />
            </div>

            {/* What is on it */}
            <div className="flex flex-col justify-between gap-6 px-2 pb-1 lg:px-0 lg:py-3 lg:pr-3">
              <div>
                <p className="flex items-center gap-2.5 text-sm text-mist/70">
                  <span className={`w-2 h-2 rounded-full ${playing ? 'bg-ember' : 'bg-mist/40'}`} aria-hidden="true" />
                  {playing ? 'Now playing' : 'Paused'}
                </p>
                <h3 className="mt-3 lg:mt-5 min-h-[2em] sm:min-h-[1em] lg:min-h-[2em] font-black uppercase leading-none text-balance text-3xl sm:text-4xl lg:text-3xl xl:text-4xl">
                  {bumper.title}
                </h3>
                <p className="mt-2 lg:mt-3 text-mist/70 sm:text-lg">{bumper.event}</p>
              </div>

              <div>
                <p className="hidden lg:block mb-6 text-mist/70">
                  Opening screens and stage graphics I made for campus events.
                </p>
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setPlaying(!playing)}
                    aria-label={playing ? 'Pause' : 'Play'}
                    className="w-12 h-12 shrink-0 rounded-full bg-ember hover:bg-ember-deep text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    {playing ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current" />}
                  </button>
                  <div className="flex-1" aria-hidden="true">
                    <div className="h-1 rounded-full bg-mist/15 overflow-hidden">
                      <span ref={barRef} className="block h-full bg-ember origin-left" style={{ transform: 'scaleX(0)' }} />
                    </div>
                    <div className="mt-2 flex justify-between font-mono text-xs text-mist/70">
                      <span ref={clockRef}>00:00</span>
                      <span>{clock(Math.round(bumper.seconds))}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* All bumpers: swipe sideways on small screens, one row on large ones */}
          <ul
            ref={listRef}
            className="no-scrollbar relative mt-5 flex lg:grid lg:grid-cols-8 gap-3 overflow-x-auto p-1 -m-1"
          >
            {BUMPERS.map((item, i) => (
              <li key={item.name} className="w-36 sm:w-44 lg:w-auto shrink-0">
                <button
                  type="button"
                  onClick={() => pick(i)}
                  aria-current={i === active}
                  aria-label={`Play ${item.title}, ${item.event}`}
                  className="group block w-full text-left cursor-pointer"
                >
                  <img
                    src={`${file(item.name)}-thumb.webp`}
                    alt=""
                    width={360}
                    height={203}
                    loading="lazy"
                    decoding="async"
                    className={`w-full h-auto rounded-lg transition-opacity ${
                      i === active ? 'ring-2 ring-ember' : 'opacity-65 group-hover:opacity-100'
                    }`}
                  />
                  <span className={`block mt-2 text-sm leading-snug ${i === active ? 'text-mist font-medium' : 'text-mist/70'}`}>
                    {item.title}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
