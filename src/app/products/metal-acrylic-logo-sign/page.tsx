'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import WhatsAppCta from '@/components/WhatsAppCta';
import JsonLd from '@/components/JsonLd';
import RelatedCaseStudy from '@/components/RelatedCaseStudy';

const faqs = [
  {
    question: 'What is the difference between a metal logo sign and a channel letter sign?',
    answer: 'A metal and acrylic logo sign is usually a flat or layered plaque carrying the brand mark, often for a reception wall or boardroom. Channel letters are individual illuminated or non-illuminated letterforms built as separate volumes for larger identification. The two are frequently specified together for one brand.',
  },
  {
    question: 'Which materials are used for cut metal and acrylic logo signs?',
    answer: 'Common routes are stainless steel, aluminum, or coated sheet for the metal layer, and acrylic for the face or the standoff layer. The finish is chosen to match the interior and the required appearance, from brushed metal to powder-coated color. The material guide compares the outdoor stainless and coated-steel routes.',
  },
  {
    question: 'Can you ship custom logo panels to projects worldwide?',
    answer: 'Yes. ZYD manufactures custom acrylic and metal logo panels in Dalian, China for projects in different markets. We confirm the packing and available freight options against the project destination, quantity, dimensions, and delivery requirements. Share your destination country or postcode with the artwork and approximate size to start a project quote.',
  },
  {
    question: 'Can you supply acrylic and metal logo panels for projects in Riyadh?',
    answer: 'ZYD manufactures custom acrylic and metal logo panels in Dalian, China and can prepare an export quotation for a Riyadh project. Share the artwork, finished dimensions, quantity, wall or mounting details, and delivery address so the panel design, packing, and freight route can be confirmed together.',
  },
  {
    question: 'What is the lead time for a custom logo sign?',
    answer: 'Typical production lead time is 7–15 days depending on artwork complexity, size, quantity, and finish. Multi-site programs are phased according to your schedule.',
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

const signGallery = [
  {
    src: '/assets/images/metal-acrylic/layered-material-detail-concept.png',
    alt: 'Concept visualization of a layered metal and acrylic logo plaque with standoff mounting',
    title: 'Layered material concept',
    note: 'Concept visualization',
    concept: true,
  },
  {
    src: '/assets/images/metal-acrylic/accessible-room-sign-workshop.png',
    alt: 'Custom universal changing room sign panel with tactile symbols and Braille',
    title: 'Accessible room identification',
    note: 'Workshop sample',
  },
  {
    src: '/assets/images/metal-acrylic/hydration-station-braille-sample.jpg',
    alt: 'Hydration station plaque with raised lettering and Braille, photographed in production',
    title: 'Raised lettering and Braille',
    note: 'Workshop sample',
  },
  {
    src: '/assets/images/metal-acrylic/plunge-pool-braille-sample.jpg',
    alt: 'Plunge pool identification plaque with tactile lettering and Braille',
    title: 'Custom pool identification plaque',
    note: 'Workshop sample',
  },
  {
    src: '/assets/images/metal-acrylic/resort-evacuation-plan-sample.jpg',
    alt: 'Framed resort evacuation plan sign photographed before packing',
    title: 'Framed wayfinding and safety display',
    note: 'Project sample',
  },
  {
    src: '/assets/images/metal-acrylic/office-entry-logo-concept.png',
    alt: 'Concept visualization of a dimensional metal and acrylic logo beside a glass office entrance',
    title: 'Office entrance logo application',
    note: 'Concept visualization',
    concept: true,
  },
];

export default function MetalAcrylicLogoSignPage() {
  return (
    <>
      <JsonLd data={faqJsonLd} />
      <main id="main">
        {/* 1. Hero */}
        <section className="bg-slate-900 text-white py-20 lg:py-24 relative overflow-hidden">
          <div className="container grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="reveal visible">
              <div className="eyebrow text-blue-400 font-black tracking-widest uppercase mb-4 text-sm">Cut &amp; Layered Fabrication</div>
              <h1 className="text-4xl lg:text-5xl font-black mb-6 leading-tight tracking-tight uppercase">
                Acrylic &amp; <span className="text-blue-500 italic">Metal</span> <br/>Logo Panels
              </h1>
              <p className="text-lg text-slate-300 mb-8 max-w-xl leading-relaxed font-medium">
                ZYD manufactures custom acrylic and metal logo panels in Dalian, China for reception walls, boardrooms, storefronts, and commercial interiors, with project-specific finishes and mounting details.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/contact?product=metal"
                  className="button button-green-base px-10 py-5 rounded-full text-white font-black text-base tracking-wide"
                >
                  GET A QUOTE
                </Link>
                <WhatsAppCta label="Check Feasibility" message="Hi Aaron, can you check feasibility for a metal and acrylic logo sign?" brief={{ product: 'a metal and acrylic logo sign', items: ['Vector artwork or logo file', 'Overall dimensions and quantity', 'Metal/acrylic finish direction', 'Wall/mounting photo and ship-to country'] }} />
              </div>
              <p className="mt-5 text-sm text-slate-300">
                MOQ 1 set <span className="px-2 text-blue-400">·</span> Free design mockup <span className="px-2 text-blue-400">·</span> Typical production 7–15 days after specification approval
              </p>
            </div>
            <div className="reveal visible relative mx-auto w-full max-w-[500px]">
              <div className="absolute -inset-4 bg-blue-500/20 blur-3xl rounded-full"></div>
              <Image src="/assets/images/cat-metal.jpg" alt="Black metal and acrylic accessible restroom sign with raised lettering and Braille" width={1080} height={1080} priority sizes="(min-width: 1024px) 500px, calc(100vw - 48px)" className="relative aspect-square w-full rounded-[2.5rem] border-4 border-white/5 object-cover shadow-2xl" />
            </div>
          </div>
        </section>

        {/* Direct buyer answer placed near the top for people and text-first crawlers. */}
        <section className="section bg-slate-100">
          <div className="container max-w-6xl">
            <div className="bg-slate-950 text-white rounded-[3rem] p-10 lg:p-14 relative overflow-hidden">
              <div className="absolute -top-16 -right-16 w-64 h-64 bg-blue-500/10 blur-3xl rounded-full"></div>
              <h2 className="text-blue-400 font-black uppercase tracking-[0.12em] text-xl lg:text-2xl mb-5">What are custom acrylic and metal logo panels?</h2>
              <p className="text-lg lg:text-xl text-slate-200 leading-relaxed font-semibold max-w-4xl">
                They are made-to-order dimensional brand signs that combine metal parts with acrylic faces or layers for reception walls, boardrooms, storefronts and commercial interiors. ZYD manufactures them in Dalian, China. Minimum order is 1 set; typical production takes 7–15 days after artwork and specifications are approved. Final price depends on dimensions, material, finish, mounting and quantity, so each project is quoted to its scope.
              </p>
              <p className="mt-5 text-xs font-semibold text-slate-400"><time dateTime="2026-12-02">Reviewed 2 December 2026</time></p>
            </div>
          </div>
        </section>

        {/* 2. Product imagery: clearly separate real samples from visual concepts */}
        <section className="section bg-white">
          <div className="container">
            <div className="mx-auto mb-10 max-w-3xl text-center">
              <p className="eyebrow mb-3 font-black uppercase tracking-[0.24em] text-blue-700">Materials, details &amp; applications</p>
              <h2 className="mb-4 text-3xl font-black uppercase tracking-tight text-slate-900 lg:text-4xl">See the sign details up close</h2>
              <p className="leading-relaxed text-slate-600">Explore workshop and project samples alongside clearly labelled concept visuals. Share your artwork and wall photo to develop a finish and mounting direction for your own logo panel.</p>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {signGallery.map((item) => (
                <figure key={item.src} className="group overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-xl">
                  <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                    <Image src={item.src} alt={item.alt} fill sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                    <span className={`absolute left-4 top-4 rounded-full px-3 py-1.5 text-[9px] font-black uppercase tracking-[0.15em] shadow-sm ${item.concept ? 'bg-slate-950/85 text-white' : 'bg-white/95 text-slate-800'}`}>{item.note}</span>
                  </div>
                  <figcaption className="px-5 py-4 text-sm font-bold text-slate-900">{item.title}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Buyer-question sections */}
        <section className="section bg-slate-100 pt-0">
          <div className="container grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-[2.5rem] border border-slate-200 p-10 shadow-sm flex flex-col">
              <h2 className="text-2xl lg:text-3xl font-black uppercase tracking-tight text-slate-900 mb-5">When should a brand choose a metal logo sign over printed graphics?</h2>
              <p className="text-slate-600 leading-relaxed mb-6">
                Choose fabricated metal when the logo is viewed at close range and the space calls for a tactile, dimensional finish: reception desks, boardroom walls, and flagship interiors. Printed graphics remain efficient for large-format or temporary use. Our selection guide explains how to match the sign format to the space and viewing distance.
              </p>
              <div className="mt-auto">
                <Link href="/guides/how-to-choose-the-right-sign-for-your-business" className="text-sm font-black uppercase tracking-widest text-blue-700 hover:text-blue-900">Read the sign-selection guide</Link>
              </div>
            </div>

            <div className="bg-white rounded-[2.5rem] border border-slate-200 p-10 shadow-sm flex flex-col">
              <h2 className="text-2xl lg:text-3xl font-black uppercase tracking-tight text-slate-900 mb-5">Which finishes work for interior and exterior logo signs?</h2>
              <p className="text-slate-600 leading-relaxed mb-6">
                Interior marks often use brushed or mirror stainless, anodized-look aluminum, or powder-coated color with an acrylic face layer. Exterior plaques need a finish route suited to weather and cleaning, so the material choice follows the exposure. The outdoor material guide covers the stainless and coated-steel trade-offs.
              </p>
              <div className="mt-auto flex flex-wrap gap-x-4 gap-y-2">
                <Link href="/guides/304-stainless-steel-vs-galvanized-steel-outdoor-signs" className="text-sm font-black uppercase tracking-widest text-blue-700 hover:text-blue-900">Review outdoor material options</Link>
                <Link href="/guides/metal-landmark-sign-design-lessons" className="text-sm font-black uppercase tracking-widest text-blue-700 hover:text-blue-900">See landmark sign design lessons</Link>
              </div>
            </div>

            <div className="bg-white rounded-[2.5rem] border border-slate-200 p-10 shadow-sm flex flex-col">
              <h2 className="text-2xl lg:text-3xl font-black uppercase tracking-tight text-slate-900 mb-5">What artwork is needed for a fabricated logo sign?</h2>
              <p className="text-slate-600 leading-relaxed mb-6">
                Vector artwork is the reliable starting point because the mark is cut and layered rather than printed, and very fine strokes may need adjustment for the material. Include the intended size, the wall surface, and any brand color references. The review confirms layer build-up and mounting before production.
              </p>
              <div className="mt-auto">
                <Link href="/contact?product=metal" className="text-sm font-black uppercase tracking-widest text-blue-700 hover:text-blue-900">Send your project brief</Link>
              </div>
            </div>

            <div className="bg-white rounded-[2.5rem] border border-slate-200 p-10 shadow-sm flex flex-col">
              <h2 className="text-2xl lg:text-3xl font-black uppercase tracking-tight text-slate-900 mb-5">Can logo signs be matched across multiple locations?</h2>
              <p className="text-slate-600 leading-relaxed mb-6">
                Yes. For rollouts, the same artwork, material, and finish specification is held for every site so each installation matches. Grouping the elements with the rest of the interior signage in one order keeps the finish and hardware consistent from location to location.
              </p>
              <div className="mt-auto">
                <Link href="/products/custom-led-neon-sign" className="text-sm font-black uppercase tracking-widest text-blue-700 hover:text-blue-900">See LED neon features</Link>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Specification selection guide */}
        <section className="section bg-slate-100 pt-0">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-14">
              <div className="lg:col-span-2">
                <h2 className="text-3xl font-black text-slate-900 mb-3 uppercase tracking-tight">Specifications with selection logic</h2>
                <p className="text-slate-600 leading-relaxed mb-10 max-w-2xl font-medium">Each item is a decision input for a fabricated logo sign. Confirm the artwork, wall, and finish before production.</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                  <div className="p-8 bg-white rounded-[2rem] border border-slate-200 shadow-sm">
                    <h3 className="text-lg font-black text-blue-600 mb-4 uppercase italic">Metal layer</h3>
                    <ul className="space-y-3 text-slate-600 font-medium">
                      <li>&bull; 304 stainless steel for exposed applications</li>
                      <li>&bull; Aluminum for lighter panels</li>
                      <li>&bull; Coated sheet where a painted finish is specified</li>
                    </ul>
                  </div>
                  <div className="p-8 bg-white rounded-[2rem] border border-slate-200 shadow-sm">
                    <h3 className="text-lg font-black text-blue-600 mb-4 uppercase italic">Face &amp; finish</h3>
                    <ul className="space-y-3 text-slate-600 font-medium">
                      <li>&bull; Brushed or mirror stainless faces</li>
                      <li>&bull; Acrylic face layer for color and depth</li>
                      <li>&bull; Powder coating in specified RAL colors</li>
                    </ul>
                  </div>
                  <div className="p-8 bg-white rounded-[2rem] border border-slate-200 shadow-sm">
                    <h3 className="text-lg font-black text-blue-600 mb-4 uppercase italic">Mounting</h3>
                    <ul className="space-y-3 text-slate-600 font-medium">
                      <li>&bull; Standoff mounting for a shadow-line effect</li>
                      <li>&bull; Flush mounting where the wall requires it</li>
                      <li>&bull; Template and fixing layout confirmed from the wall survey</li>
                    </ul>
                  </div>
                  <div className="p-8 bg-white rounded-[2rem] border border-slate-200 shadow-sm">
                    <h3 className="text-lg font-black text-blue-600 mb-4 uppercase italic">Illumination &amp; durability</h3>
                    <ul className="space-y-3 text-slate-600 font-medium">
                      <li>&bull; Optional LED backlighting selected for the project specification</li>
                      <li>&bull; Power supplies selected for the project specification where lit</li>
                      <li>&bull; Environmental rating reviewed for the exterior application</li>
                      <li>&bull; Warranty terms confirmed in the project quotation</li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="bg-slate-950 p-10 rounded-[3rem] text-white flex flex-col justify-center shadow-2xl">
                <h3 className="text-2xl font-black mb-6 italic text-blue-400 uppercase tracking-tighter">Factory Advantage</h3>
                <p className="text-slate-300 mb-8 leading-relaxed font-medium">Direct manufacturing from our 20,000sqm base in Dalian, established in 2006, keeps cutting, finishing, and assembly under one quality-control process.</p>
                <div className="space-y-5">
                  <div className="flex items-center gap-4"><span className="w-4 h-4 bg-green-500 rounded-full"></span><span className="font-bold">DDP Shipping by Quotation</span></div>
                  <div className="flex items-center gap-4"><span className="w-4 h-4 bg-green-500 rounded-full"></span><span className="font-bold">MOQ: 1 set</span></div>
                  <div className="flex items-center gap-4"><span className="w-4 h-4 bg-green-500 rounded-full"></span><span className="font-bold">Lead Time: 7–15 days</span></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Quote preparation */}
        <section className="section bg-slate-100 pt-0">
          <div className="container max-w-6xl">
            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] gap-10 items-center rounded-[2.5rem] border border-slate-200 bg-white p-8 sm:p-10 lg:p-14 shadow-sm">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.25em] text-blue-700 mb-4">Custom acrylic and metal logo panels</p>
                <h2 className="text-3xl lg:text-4xl font-black tracking-tight text-slate-900 mb-5">Get a project-specific quote</h2>
                <p className="text-slate-600 leading-relaxed mb-6">Send the logo artwork, approximate finished size, quantity, preferred metal and acrylic finish, mounting-surface photo, and delivery city or postcode. Our designer can recommend dimensions and prepare a free design mockup for review.</p>
                <p className="text-slate-600 leading-relaxed">We reply by WhatsApp or email within 8 hours to confirm your requirements, identify missing information, or outline the next step toward a design and quotation.</p>
              </div>
              <div className="rounded-3xl bg-slate-950 p-8 text-white">
                <ul className="space-y-4 text-sm font-semibold text-slate-200">
                  <li><span className="text-blue-300">MOQ</span><br/>1 set</li>
                  <li><span className="text-blue-300">Typical production</span><br/>7–15 days after design and specification confirmation</li>
                  <li><span className="text-blue-300">Warranty</span><br/>1 year</li>
                </ul>
                <Link href="/contact?product=metal" className="mt-8 inline-flex w-full justify-center button button-green-base rounded-xl px-6 py-4 text-center font-black text-white">REQUEST A LOGO PANEL QUOTE</Link>
              </div>
            </div>
          </div>
        </section>

        {/* 7. FAQ */}
        <section className="section bg-slate-100 pt-0">
          <div className="container max-w-5xl">
            <h2 className="text-3xl font-black text-slate-900 mb-10 uppercase tracking-tight">Frequently asked questions</h2>
            <div className="space-y-6">
              {faqs.map((faq) => (
                <div key={faq.question} className="bg-white rounded-[2rem] border border-slate-200 p-8 shadow-sm">
                  <h3 className="text-xl font-black text-blue-700 mb-3">{faq.question}</h3>
                  <p className="text-slate-600 leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. CTA */}
        <section className="bg-slate-50 py-20">
          <div className="container text-center">
            <h2 className="text-3xl font-black uppercase tracking-tight text-slate-900 mb-4">Planning a fabricated logo sign?</h2>
            <p className="text-slate-500 font-medium mb-8">Send the vector artwork, intended size, wall surface, finish direction, and quantity for a project-specific review.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact?product=metal" className="button button-green-base px-10 py-5 rounded-full text-white font-black text-base tracking-wide">DISCUSS YOUR PROJECT</Link>
              <Link href="/products" className="px-10 py-5 rounded-full border-2 border-slate-300 text-slate-700 font-black uppercase tracking-widest text-sm hover:border-blue-600 hover:text-blue-700 transition-all">All Products</Link>
            </div>
            <RelatedCaseStudy href="/case-studies/dalian-water-plaza-wayfinding-signage" name="Water Fashion Plaza, Dalian" context="layered metal and acrylic branding on the facade, brand wall and information desk." />
          </div>
        </section>
      </main>
    </>
  );
}
