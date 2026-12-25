/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState, type MouseEvent, type PointerEvent } from 'react';
import { Sparkles } from 'lucide-react';
import { createLiquidReveal, type LiquidReveal, type LiquidState } from './liquidReveal';

const SIZES = '(min-width: 1024px) 38vw, 320px';
const srcSet = (name: string) =>
  `./assets/portrait/alvin-${name}-480.webp 480w, ./assets/portrait/alvin-${name}-960.webp 960w`;

interface HeroPortraitProps {
  className?: string;
  /** The 3D picture is fetched only once this is true, so it never delays the photo */
  loadAlternate: boolean;
}

/**
 * Photo with a 3D version underneath. Moving over it opens a liquid blob onto
 * the 3D version; a click, tap or Enter floods the whole picture, and again to undo.
 * Without WebGL, or with reduced motion, it simply swaps the two pictures.
 */
export default function HeroPortrait({ className = '', loadAlternate }: HeroPortraitProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLImageElement>(null);
  const alternateRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const liquid = useRef<LiquidReveal | null>(null);
  const pointerType = useRef('');
  const [alternateReady, setAlternateReady] = useState(false);
  const [active, setActive] = useState(false);
  const [touched, setTouched] = useState(false);

  // Straight on the elements, so React does no work while the liquid moves
  const show = (state: LiquidState) => {
    if (photoRef.current) photoRef.current.style.opacity = state === 'base' ? '1' : '0';
    if (alternateRef.current) alternateRef.current.style.opacity = state === 'alternate' ? '1' : '0';
    if (canvasRef.current) canvasRef.current.style.opacity = state === 'moving' ? '1' : '0';
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const photo = photoRef.current;
    const alternate = alternateRef.current;
    if (!alternateReady || !canvas || !photo || !alternate) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let cancelled = false;
    photo
      .decode()
      .then(() => {
        if (cancelled) return;
        liquid.current = createLiquidReveal(canvas, photo, alternate, show, () => {
          liquid.current = null;
          setActive(false);
          show('base');
        });
      })
      .catch(() => {});
    return () => {
      cancelled = true;
      liquid.current?.destroy();
      liquid.current = null;
    };
  }, [alternateReady]);

  const pointAt = (e: { clientX: number; clientY: number }) => {
    const box = frameRef.current!.getBoundingClientRect();
    return { x: (e.clientX - box.left) / box.width, y: (e.clientY - box.top) / box.height };
  };

  const swap = (on: boolean) => {
    if (!alternateReady) return;
    setActive(on);
    show(on ? 'alternate' : 'base');
  };

  const handleMove = (e: PointerEvent) => {
    setTouched(true);
    if (liquid.current) liquid.current.move(pointAt(e));
    else if (e.pointerType === 'mouse' && !active) swap(true);
  };

  const handleLeave = (e: PointerEvent) => {
    if (liquid.current) liquid.current.leave();
    else if (e.pointerType === 'mouse') swap(false);
  };

  const handleClick = (e: MouseEvent) => {
    const fromKeyboard = e.detail === 0;
    setTouched(true);
    if (liquid.current) {
      setActive(!active);
      liquid.current.fill(!active, fromKeyboard ? { x: 0.52, y: 0.3 } : pointAt(e));
    } else if (fromKeyboard || pointerType.current !== 'mouse') {
      swap(!active);
    }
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
          className="absolute inset-0 w-full h-full"
        />
        {loadAlternate && (
          <img
            ref={alternateRef}
            decoding="sync"
            onLoad={() => setAlternateReady(true)}
            src="./assets/portrait/alvin-3d-960.webp"
            srcSet={srcSet('3d')}
            sizes={SIZES}
            width={960}
            height={960}
            alt=""
            draggable={false}
            className="absolute inset-0 w-full h-full opacity-0"
          />
        )}
        <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 w-full h-full opacity-0" />
      </div>

      {/* Hit area follows the body, so the empty corners stay free for the page behind */}
      <button
        type="button"
        data-cursor="none"
        aria-pressed={active}
        aria-label="Show the 3D version of Alvin's photo"
        onPointerDown={(e) => {
          pointerType.current = e.pointerType;
          if (e.pointerType !== 'mouse') handleMove(e);
        }}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        onPointerCancel={handleLeave}
        onClick={handleClick}
        className="pointer-events-auto absolute left-[21%] right-[21%] top-[10%] bottom-0 rounded-[40%_40%_1rem_1rem] cursor-pointer touch-pan-y"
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
