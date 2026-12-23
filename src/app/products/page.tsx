'use client';
import React, { useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import ProductsBreadcrumbJsonLd from '@/components/ProductsBreadcrumbJsonLd';

export default function ProductsPage() {
  useEffect(() => {
    const observerOptions = { threshold: 0.1 };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
      });
    }, observerOptions);
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const products = [
    { title: 'Architectural Wayfinding', desc: 'Directories, directional signs and room markers for airports, campuses and mixed-use sites.', img: 'hero-wayfinding.jpg', id: 'architectural-wayfinding-system' },
    { title: 'Healthcare & Specialty Signage', desc: 'Department directories, room signs and wayfinding for hospitals and clinics.', img: 'hero-medical.jpg', id: 'medical-care-signage' },
    { title: 'Landscape & Furniture', desc: 'Bespoke outdoor landscape branding and seating.', img: 'landscape-bench.jpg', id: 'custom-landscape-furniture' },
    { title: 'Front-Lit Channel Letters', desc: 'Illuminated acrylic faces with concealed LED modules inside a formed letter body.', img: 'cat-illuminated.jpg', id: 'custom-channel-letters' },
    { title: 'Halo-Lit Metal Letters', desc: 'Rear-glow metal letters that light the wall behind them rather than the face.', img: 'halo-lit-blue-letters-workshop.webp', id: 'custom-halo-lit-letters' },
    { title: 'LED Light Boxes', desc: 'Custom LED box signs and ultra-slim light boxes for retail, hospitality, mall directories, and multi-site projects.', img: 'cat-lightbox.jpg', id: 'ultra-slim-led-light-box' },
    { title: 'Custom Restaurant Door Signs', desc: 'Coordinated entrance, room and feature signs with raised lettering, project-specific panels and concealed lighting options.', img: 'projects/new-chinese-style-door-signage/entrance-plaque.webp', id: 'custom-restaurant-door-signs' },
    { title: 'Custom Residential House Number Signs', desc: 'Exterior house number plaques with dimensional lettering, textured metal or stone details, and integrated downward lighting options.', img: 'products/custom-residential-door-signs/paired-materials.webp', id: 'custom-residential-door-signs' },
    { title: 'Monument Signs', desc: 'Large-scale pylon signs and entry identification.', img: 'cat-outdoor.webp', id: 'outdoor-pylon-monument-sign' },
    { title: 'LED Neon Signs', desc: 'Vibrant custom neon flex for branding and interior decor.', img: 'cat-neon.webp', id: 'custom-led-neon-sign' },
    { title: 'Acrylic & Metal Logo Panels', desc: 'Layered plaques and raised logos for reception walls and storefronts.', img: 'guides/zyd-3d-metal-logo-sign.webp', id: 'metal-acrylic-logo-sign' },
    { title: 'Complete Systems', desc: 'One-partner coordinated signage programs for global rollouts.', img: 'cat-system.jpg', id: 'complete-signage-system' },
    { title: 'Outdoor Waste Bin', desc: 'Custom waste bins for hospitality, commercial, and public-space projects.', img: 'outdoor-waste-bin.jpg', id: 'outdoor-waste-bin' },
    { title: 'Custom Planter Box', desc: 'Architectural planter solutions for commercial entrances and public spaces.', img: 'custom-planter-box.jpg', id: 'custom-planter-box' },
    { title: 'Acrylic Desk Sign', desc: 'Free-standing counter and desk signs for reception and front-of-house.', img: 'acrylic-desk-sign.jpg', id: 'acrylic-desk-sign' },
    { title: 'Metal A-Frame Signs', desc: 'Portable, double-sided sidewalk signs for shops and events. Choose the same or different artwork on each side.', img: 'a-frame-sign.webp', id: 'portable-metal-a-frame-sign' },
  ];

  return (
    <>
      <ProductsBreadcrumbJsonLd />
      <main id="main" className="bg-slate-100 min-h-screen">
        <section className="py-24 bg-slate-900 text-white">
          <div className="max-w-[1600px] w-[95%] mx-auto text-center reveal">
            <div className="eyebrow text-blue-400 font-bold tracking-[0.3em] uppercase mb-4 text-xs">Manufacturing Excellence</div>
            <h1 className="mb-6 uppercase">Signage Solutions</h1>
            <p className="text-lg text-slate-300 max-w-2xl mx-auto font-medium">Factory-direct specialized manufacturing for global architectural projects.</p>
          </div>
        </section>

        <section className="py-20 bg-white">
          <div className="max-w-[1600px] w-[95%] mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="reveal">
              <h2 className="text-2xl font-black mb-4 text-slate-900 uppercase tracking-tight">Sixteen product families from one factory</h2>
              <p className="text-slate-600 leading-relaxed font-medium text-sm">
                The range covers architectural wayfinding and Braille signage, medical care signage, custom restaurant door signs, residential house number plaques, halo-lit metal letters, ultra-slim LED light boxes, LED neon, metal and acrylic logo signs, outdoor pylon and monument signs, landscape furniture, and street furniture such as waste bins, planter boxes, desk signs and A-frame signs. They are listed together because a project usually buys several at once and can take them from one factory under one drawing set and one delivery scope.
                {' '}For buyers comparing dimensional lettering and logo options, see our <Link href="/products/3d-signs" className="font-black text-blue-700 underline decoration-blue-300 underline-offset-4 hover:text-blue-900">custom 3D signs overview</Link>.
              </p>
            </div>
            <div className="reveal">
              <h2 className="text-2xl font-black mb-4 text-slate-900 uppercase tracking-tight">Start from the site, not the product name</h2>
              <p className="text-slate-600 leading-relaxed font-medium text-sm">
                Whether a sign stands indoors or outdoors, mounts on a wall or on the ground, and how far away it has to be read decides more of the specification than the product name does. The material routes used across the range are 304 stainless steel, galvanized steel and aluminium, and illumination can be front-lit, halo-lit or left out altogether. The guide to{' '}
                <Link href="/guides/how-to-choose-the-right-sign-for-your-business" className="font-black text-blue-700 underline decoration-blue-300 underline-offset-4 hover:text-blue-900">choosing the right sign for a business</Link>{' '}
                works through that comparison against the real site.
              </p>
            </div>
            <div className="reveal">
              <h2 className="text-2xl font-black mb-4 text-slate-900 uppercase tracking-tight">What ordering looks like</h2>
              <p className="text-slate-600 leading-relaxed font-medium text-sm">
                Minimum order is 1 set, so a single sign and a multi-site rollout are both accepted, and typical production lead time is 7–15 days depending on scope and quantity. DDP may be quoted as a door-to-door scope once the destination and the cargo details are confirmed. Where the work is going out to tender, the guide to{' '}
                <Link href="/guides/signage-procurement-low-bid-pitfalls" className="font-black text-blue-700 underline decoration-blue-300 underline-offset-4 hover:text-blue-900">low-bid signage tenders</Link>{' '}
                explains why two prices for the same sign are rarely the same scope.
              </p>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="max-w-[1600px] w-[95%] mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {products.map((p, i) => (
              <div key={i} className="reveal group flex flex-col bg-white border border-slate-100 p-6 rounded-[1.5rem] shadow-sm hover:shadow-xl transition-all duration-300">
                <div className="relative overflow-hidden rounded-[1rem] mb-6 h-72 bg-slate-100 border border-slate-50">
                  <Link href={`/products/${p.id}`} className="absolute inset-0 block rounded-[1rem] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600" aria-label={`View ${p.title} details`}>
                    <Image src={`/assets/images/${p.img}`} alt={p.title} unoptimized={p.id === 'metal-acrylic-logo-sign'} fill sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  </Link>
                </div>
                <h3 className="text-xl font-black mb-3 text-slate-900 uppercase">{p.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-8 font-medium">{p.desc}</p>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-[10px] font-bold uppercase tracking-widest text-slate-600 mb-6">
                  <span>MOQ: 1 set</span>
                  <span>Lead Time: 7–15 days</span>
                </div>
                <Link href={`/products/${p.id}`} className="button button-green-base w-full py-3 mt-auto text-white font-bold rounded-md text-center block">
                  View Details
                </Link>
              </div>
            ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

