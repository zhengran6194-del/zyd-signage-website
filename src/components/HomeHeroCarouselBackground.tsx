'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

const slides = [
  { src: '/assets/images/homepage-hero-campus-wayfinding.png', label: 'Campus wayfinding' },
  { src: '/assets/images/homepage-hero-miami-pylon-v2.png', label: 'Coastal pylon at dusk' },
  { src: '/assets/images/homepage-hero-retail-pylon.png', label: 'Retail display pylon' },
  { src: '/assets/images/homepage-hero-product-display.png', label: 'Product display stand' },
  { src: '/assets/images/homepage-hero-dimensional-letters.png', label: 'Dimensional letters' },
  { src: '/assets/images/home-factory-hero.webp', label: 'Factory aerial' },
];

export default function HomeHeroCarouselBackground() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const renderedSlideIndexes = [activeSlide, (activeSlide + 1) % slides.length];

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [paused]);

  useEffect(() => {
    const hero = document.querySelector<HTMLElement>('[aria-labelledby="home-project-title"]');
    if (!hero) return;

    let startX: number | null = null;
    let startY = 0;
    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType !== 'touch' && event.pointerType !== 'pen') return;
      startX = event.clientX;
      startY = event.clientY;
    };
    const onPointerUp = (event: PointerEvent) => {
      if (startX === null) return;
      const deltaX = event.clientX - startX;
      const deltaY = event.clientY - startY;
      startX = null;
      if (Math.abs(deltaX) < 55 || Math.abs(deltaX) < Math.abs(deltaY) * 1.25) return;
      setActiveSlide((current) => (current + (deltaX < 0 ? 1 : slides.length - 1)) % slides.length);
    };
    const onPointerCancel = () => { startX = null; };

    hero.addEventListener('pointerdown', onPointerDown);
    hero.addEventListener('pointerup', onPointerUp);
    hero.addEventListener('pointercancel', onPointerCancel);
    return () => {
      hero.removeEventListener('pointerdown', onPointerDown);
      hero.removeEventListener('pointerup', onPointerUp);
      hero.removeEventListener('pointercancel', onPointerCancel);
    };
  }, []);

  return (
    <>
      <div className="absolute inset-0 -z-20" aria-hidden="true">
        {renderedSlideIndexes.map((slideIndex, position) => {
          const slide = slides[slideIndex];
          const isActive = position === 0;
          const loadProps = activeSlide === 0 && isActive
            ? { preload: true as const }
            : {
                loading: isActive ? 'eager' as const : 'lazy' as const,
                ...(isActive ? { fetchPriority: 'high' as const } : {}),
              };

          return (
            <Image
              key={slide.src}
              src={slide.src}
              alt=""
              fill
              {...loadProps}
              sizes="100vw"
              className={`object-cover object-center transition-opacity duration-1000 ease-in-out motion-reduce:transition-none ${isActive ? 'opacity-100' : 'opacity-0'}`}
            />
          );
        })}
      </div>
      <div
        className="pointer-events-none absolute inset-y-0 z-10 flex w-full items-center justify-between px-4 sm:px-7 lg:px-10"
        role="group"
        aria-label="Homepage background slides"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false);
        }}
      >
        <button
          type="button"
          aria-label="Previous background image"
          onClick={() => setActiveSlide((current) => (current + slides.length - 1) % slides.length)}
          className="pointer-events-auto grid h-11 w-11 place-items-center rounded-full border border-white/35 bg-slate-950/35 text-2xl text-white shadow-lg backdrop-blur-sm transition hover:scale-105 hover:bg-slate-950/65 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:h-12 sm:w-12"
        >
          ‹
        </button>
        <button
          type="button"
          aria-label="Next background image"
          onClick={() => setActiveSlide((current) => (current + 1) % slides.length)}
          className="pointer-events-auto grid h-11 w-11 place-items-center rounded-full border border-white/35 bg-slate-950/35 text-2xl text-white shadow-lg backdrop-blur-sm transition hover:scale-105 hover:bg-slate-950/65 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:h-12 sm:w-12"
        >
          ›
        </button>
      </div>
    </>
  );
}
