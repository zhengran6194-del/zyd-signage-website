'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';

const photos = [
  {
    src: '/assets/images/packaging/crate-shipping-7b6a2393.webp',
    alt: 'Custom wooden export crate prepared for signage shipment',
    caption: 'Custom wooden export crate',
  },
  {
    src: '/assets/images/packaging/wooden-crates-dispatch.webp',
    alt: 'Branded wooden crates loaded for dispatch from the factory',
    caption: 'Branded crates ready for dispatch',
  },
  {
    src: '/assets/images/packaging/branded-crate-packaging.webp',
    alt: 'Protective wooden packaging built around a large signage order',
    caption: 'Protective export packaging',
  },
  {
    src: '/assets/images/packaging/crated-signage-loading.webp',
    alt: 'Crated signage prepared for forklift loading and shipment',
    caption: 'Crated signage prepared for loading',
  },
  {
    src: '/assets/images/packaging/crate-detail-7b6a2396.webp',
    alt: 'Close view of a branded wooden crate for international delivery',
    caption: 'Wooden crate construction detail',
  },
];

export default function HomePackagingCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % photos.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [paused]);

  const move = (direction: -1 | 1) => {
    setActiveIndex((current) => (current + direction + photos.length) % photos.length);
  };

  const visiblePhotos = [0, 1, 2].map((offset) => photos[(activeIndex + offset) % photos.length]);

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false);
      }}
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
        {visiblePhotos.map((photo, index) => (
          <figure key={`${photo.src}-${activeIndex}`} className={`${index === 1 ? 'hidden sm:block' : ''} ${index === 2 ? 'hidden lg:block' : ''} overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm`}>
            <div className="relative aspect-[4/3] bg-slate-100">
              <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 92vw" className="object-cover transition-transform duration-500 hover:scale-[1.03] motion-reduce:transition-none" />
            </div>
            <figcaption className="px-4 py-3 text-sm font-semibold text-slate-700">{photo.caption}</figcaption>
          </figure>
        ))}
      </div>

      <button type="button" aria-label="Previous packaging photos" onClick={() => move(-1)} className="absolute -left-3 top-[38%] grid h-11 w-11 -translate-x-full place-items-center rounded-full border border-slate-200 bg-white text-3xl leading-none text-slate-500 shadow-sm transition hover:text-slate-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 max-lg:left-0 max-lg:translate-x-0">‹</button>
      <button type="button" aria-label="Next packaging photos" onClick={() => move(1)} className="absolute -right-3 top-[38%] grid h-11 w-11 translate-x-full place-items-center rounded-full border border-slate-200 bg-white text-3xl leading-none text-slate-500 shadow-sm transition hover:text-slate-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 max-lg:right-0 max-lg:translate-x-0">›</button>

      <div className="mt-5 flex justify-center gap-2" role="group" aria-label="Choose packaging photo set">
        {photos.map((photo, index) => (
          <button key={photo.src} type="button" aria-label={`Show packaging photo set ${index + 1}`} aria-pressed={activeIndex === index} onClick={() => setActiveIndex(index)} className={`h-2.5 rounded-full transition-all ${activeIndex === index ? 'w-7 bg-emerald-700' : 'w-2.5 bg-slate-300 hover:bg-slate-500'}`} />
        ))}
      </div>
    </div>
  );
}
