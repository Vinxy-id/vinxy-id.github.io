/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useRef, useState, type CSSProperties, type MouseEvent, type PointerEvent } from 'react';
import { Sparkles } from 'lucide-react';

const SIZES = '(min-width: 1024px) 38vw, 320px';
const srcSet = (name: string) =>
  `./assets/portrait/alvin-${name}-480.webp 480w, ./assets/portrait/alvin-${name}-960.webp 960w`;

interface HeroPortraitProps {
  className?: string;
  /** The 3D picture is fetched only once this is true, so it never delays the photo */
  loadAlternate: boolean;
}

/**
 * Photo that turns into its 3D version from the point that is touched.
 * Mouse: while hovering. Touch and keyboard: each tap or Enter switches it.
 */
export default function HeroPortrait({ className = '', loadAlternate }: HeroPortraitProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const pointerType = useRef('');
  const [active, setActive] = useState(false);
  const [touched, setTouched] = useState(false);
  const [origin, setOrigin] = useState({ x: 55, y: 30 });

  const revealFrom = (clientX: number, clientY: number) => {
    const box = frameRef.current?.getBoundingClientRect();
    if (!box) return;
    setOrigin({
      x: ((clientX - box.left) / box.width) * 100,
      y: ((clientY - box.top) / box.height) * 100,
    });
  };

  const handleHover = (e: PointerEvent, entering: boolean) => {
    if (e.pointerType !== 'mouse') return;
    revealFrom(e.clientX, e.clientY);
    setTouched(true);
    setActive(entering);
  };

  const handleClick = (e: MouseEvent) => {
    const fromKeyboard = e.detail === 0;
    if (!fromKeyboard && pointerType.current === 'mouse') return;
    if (!fromKeyboard) revealFrom(e.clientX, e.clientY);
    setTouched(true);
    setActive((on) => !on);
  };

  return (
    <div
      ref={frameRef}
      data-active={active}
      className={`hero-portrait pointer-events-none aspect-square ${className}`}
      style={{ '--px': `${origin.x}%`, '--py': `${origin.y}%` } as CSSProperties}
    >
      <div className="hero-portrait-glow" aria-hidden="true" />
      <div className="hero-portrait-fade absolute inset-0">
        <img
          src="./assets/portrait/alvin-photo-960.webp"
          srcSet={srcSet('photo')}
          sizes={SIZES}
          width={960}
          height={960}
          alt="Alvin Widiantara, arms crossed, in a white T-shirt"
          fetchPriority="high"
          draggable={false}
          className="hero-portrait-photo absolute inset-0 w-full h-full"
        />
        {(loadAlternate || touched) && (
          <img
            src="./assets/portrait/alvin-3d-960.webp"
            srcSet={srcSet('3d')}
            sizes={SIZES}
            width={960}
            height={960}
            alt=""
            draggable={false}
            className="hero-portrait-3d absolute inset-0 w-full h-full"
          />
        )}
      </div>

      {/* Hit area follows the body, so the empty corners stay free for the page behind */}
      <button
        type="button"
        aria-pressed={active}
        aria-label="Show the 3D version of Alvin's photo"
        onPointerDown={(e) => {
          pointerType.current = e.pointerType;
        }}
        onPointerEnter={(e) => handleHover(e, true)}
        onPointerLeave={(e) => handleHover(e, false)}
        onClick={handleClick}
        className="pointer-events-auto absolute left-[21%] right-[21%] top-[10%] bottom-0 rounded-[40%_40%_1rem_1rem] cursor-pointer touch-manipulation"
      />

      <span
        aria-hidden="true"
        className={`absolute left-1/2 -translate-x-1/2 bottom-[12%] lg:bottom-[16%] inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-mist/15 bg-ink/85 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-mist/80 transition-opacity duration-500 ${
          touched ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <Sparkles className="w-3 h-3 text-ember" />
        Touch me
      </span>
    </div>
  );
}
