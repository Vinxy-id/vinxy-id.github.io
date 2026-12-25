/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useRef, useState, type MouseEvent, type PointerEvent } from 'react';
import { Sparkles } from 'lucide-react';

const SIZES = '(min-width: 1024px) 38vw, 320px';
const REVEAL_MS = 480;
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
  const photoRef = useRef<HTMLImageElement>(null);
  const alternateRef = useRef<HTMLImageElement>(null);
  const pointerType = useRef('');
  const [active, setActive] = useState(false);
  const [touched, setTouched] = useState(false);

  // Runs straight on the two images, so React and the rest of the page do no work per frame
  const play = (on: boolean, clientX?: number, clientY?: number) => {
    setTouched(true);
    setActive(on);
    const box = frameRef.current?.getBoundingClientRect();
    const photo = photoRef.current;
    const alternate = alternateRef.current;
    if (!box || !photo || !alternate) return;

    // Kept inside the picture, so a fast exit does not drag the circle far away
    const percent = (value: number) => Math.min(100, Math.max(0, value * 100));
    const x = clientX === undefined ? 55 : percent((clientX - box.left) / box.width);
    const y = clientY === undefined ? 30 : percent((clientY - box.top) / box.height);
    const at = `at ${x.toFixed(1)}% ${y.toFixed(1)}%`;
    const current = getComputedStyle(alternate).clipPath;
    const hidden = current === 'none' || current.startsWith('circle(0');
    const photoOpacity = Number(getComputedStyle(photo).opacity);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timing: KeyframeAnimationOptions = {
      duration: reduced ? 0 : REVEAL_MS,
      easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
      fill: 'forwards',
    };

    for (const image of [photo, alternate]) image.getAnimations().forEach((a) => a.cancel());
    alternate.animate(
      { clipPath: [hidden ? `circle(0% ${at})` : current, `circle(${on ? 130 : 0}% ${at})`] },
      timing
    );
    // The outlines differ slightly, so the photo fades away underneath
    photo.animate({ opacity: [photoOpacity, on ? 0 : 1] }, { ...timing, duration: reduced ? 0 : REVEAL_MS / 2 });
  };

  const handleHover = (e: PointerEvent, entering: boolean) => {
    if (e.pointerType !== 'mouse') return;
    play(entering, e.clientX, e.clientY);
  };

  const handleClick = (e: MouseEvent) => {
    const fromKeyboard = e.detail === 0;
    if (!fromKeyboard && pointerType.current === 'mouse') return;
    if (fromKeyboard) play(!active);
    else play(!active, e.clientX, e.clientY);
  };

  return (
    <div
      ref={frameRef}
      className={`pointer-events-none aspect-square ${className}`}
    >
      <div className="hero-portrait-glow" aria-hidden="true" />
      <div className="absolute inset-0">
        <img
          ref={photoRef}
          src="./assets/portrait/alvin-photo-960.webp"
          srcSet={srcSet('photo')}
          sizes={SIZES}
          width={960}
          height={960}
          alt="Alvin Widiantara, arms crossed, in a white T-shirt"
          fetchPriority="high"
          draggable={false}
          className="absolute inset-0 w-full h-full will-change-[opacity]"
        />
        {loadAlternate && (
          <img
            ref={alternateRef}
            decoding="sync"
            src="./assets/portrait/alvin-3d-960.webp"
            srcSet={srcSet('3d')}
            sizes={SIZES}
            width={960}
            height={960}
            alt=""
            draggable={false}
            className="absolute inset-0 w-full h-full [clip-path:circle(0%)] will-change-[clip-path]"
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
