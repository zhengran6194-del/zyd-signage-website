'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import WhatsAppCta from '@/components/WhatsAppCta';
import JsonLd from '@/components/JsonLd';
import RelatedCaseStudy from '@/components/RelatedCaseStudy';

const faqs = [
  {
    question: 'Can you make custom LED light box signs for businesses?',
    answer: 'Yes. Custom LED light box signs can be specified for retail, hospitality, transport, and commercial interiors or exteriors. Share the panel dimensions, artwork, mounting depth, lighting direction, site exposure, quantity, and ship-to country so the frame, face, sealing, and fixing can be reviewed for the project.',
  },
  {
    question: 'What makes a light box "ultra-slim"?',
    answer: 'The profile depth comes from edge-lighting the graphic panel instead of placing modules behind it. A slimmer box suits shallow fascias, framed walls, and interior applications where a deep cabinet would sit proud of the surface. The achievable depth depends on the panel size and the required brightness.',
  },
  {
    question: 'Can an ultra-slim light box be used outdoors?',
    answer: 'Yes, provided the construction and sealing are specified for the location. Outdoor installations need an enclosure and power route suited to rain, wind, and temperature movement, while interior boxes can use lighter construction. Confirm the mounting surface and exposure with the brief so the right build is quoted.',
  },
  {
    question: 'What is the lead time for custom LED light boxes?',
    answer: 'Typical production lead time is 7–15 days depending on panel size, quantity, artwork, and lighting configuration. Rollout programs are phased according to your schedule.',
  },
  {
    question: 'Can sign companies and distributors request project pricing for custom box signs?',
    answer: 'Yes. Sign companies, distributors, and multi-location buyers can request project pricing for custom LED box signs and light boxes. Pricing is prepared against the approved size, artwork, construction, quantity, finish, packing, and destination rather than a fixed public wholesale list. Send a project schedule or a sample specification to start the review.',
  },
  {
    question: 'What affects the price of a custom LED box sign?',
    answer: 'The quote depends on panel dimensions, edge-lit or projecting construction, face and graphic requirements, quantity, finish, mounting details, indoor or outdoor exposure, packing, and destination. Send a drawing or approximate size, artwork, site photos, quantity, and ship-to location for a project-specific quotation.',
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

export default function UltraSlimLightBoxPage() {
  return (
    <>
      <JsonLd data={faqJsonLd} />
      <main id="main">
        {/* 1. Hero */}
        <section className="bg-slate-900 text-white py-20 lg:py-24 relative overflow-hidden">
          <div className="container grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="reveal visible">
              <div className="eyebrow text-blue-400 font-black tracking-widest uppercase mb-4 text-sm">Edge-Lit Panel Fabrication</div>
              <h1 className="text-4xl lg:text-5xl font-black mb-6 leading-tight tracking-tight uppercase">
                Custom LED <span className="text-blue-500 italic">Box Signs</span> <br/> &amp; Ultra-Slim Light Boxes
              </h1>
              <p className="text-lg text-slate-300 mb-8 max-w-xl leading-relaxed font-medium">
                Custom LED box signs and light boxes for retail fascias, restaurant menu boards, shopping-mall directories, transport interiors, and corporate lobbies. Choose an ultra-slim edge-lit panel or a projecting sign to suit the mounting depth and viewing direction.
              </p>
              <div className="product-inquiry-actions flex flex-col gap-4 sm:flex-row sm:flex-wrap">
                <Link
                  href="/contact?product=lightbox"
                  className="button button-green-base px-10 py-5 rounded-full text-white font-black text-base tracking-wide"
                >
                  GET A QUOTE
                </Link>
                <WhatsAppCta label="Ask on WhatsApp" message="Hi Aaron, can you check feasibility for an ultra-slim LED light box?" brief={{ product: 'an ultra-slim LED light box', items: ['Artwork or panel file', 'Panel dimensions and quantity', 'Finish, colour and lighting direction', 'Mounting/site photos and ship-to country'] }} />
              </div>
            </div>
            <div className="reveal visible relative">
              <div className="absolute -inset-4 bg-blue-500/20 blur-3xl rounded-full"></div>
              <Image src="/assets/images/cat-lightbox.jpg" alt="Ultra-Slim LED Light Box" width={736} height={736} priority sizes="(min-width: 1334px) 640px, (min-width: 1024px) 45vw, calc(100vw - 48px)" className="relative rounded-[2.5rem] shadow-2xl border-4 border-white/5 object-cover w-full h-[420px] lg:h-[500px]" />
            </div>
          </div>
        </section>

        {/* 2. Direct answer block */}
        <section className="section bg-slate-100">
          <div className="container max-w-6xl">
            <div className="bg-slate-950 text-white rounded-[3rem] p-10 lg:p-14 relative overflow-hidden">
              <div className="absolute -top-16 -right-16 w-64 h-64 bg-blue-500/10 blur-3xl rounded-full"></div>
              <div className="text-blue-400 font-black uppercase tracking-[0.3em] text-xs mb-5">Ultra-slim light boxes: the short answer</div>
              <p className="text-xl lg:text-2xl text-slate-200 leading-relaxed font-semibold max-w-4xl">
                An ultra-slim light box lights a printed or translucent graphic from its edges rather than from modules behind the panel, which keeps the profile shallow and the face evenly lit. Choose this format when mounting depth is limited or when a clean, close-to-the-wall illuminated panel fits the space better than a deep cabinet.
              </p>
            </div>
          </div>
        </section>

        {/* 3. Buyer-question sections */}
        <section className="section bg-slate-100 pt-0">
          <div className="container grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-[2.5rem] border border-slate-200 p-10 shadow-sm flex flex-col">
              <h2 className="text-2xl lg:text-3xl font-black uppercase tracking-tight text-slate-900 mb-5">Can a light box work for a menu board or directory?</h2>
              <p className="text-slate-600 leading-relaxed mb-6">
                Custom LED light boxes can be specified for restaurant menu boards, shopping-mall directories, shallow fascias, and framed wall recesses. An edge-lit panel can suit a shallow mounting depth; a projecting format may work when the sign needs to face approaching visitors. Share the panel size, viewing direction, artwork, and mounting depth so the format can be reviewed for the site.
              </p>
              <div className="mt-auto">
                <Link href="/contact?product=lightbox" className="text-sm font-black uppercase tracking-widest text-blue-700 hover:text-blue-900">Get a menu-board or directory quote</Link>
              </div>
            </div>

            <div className="bg-white rounded-[2.5rem] border border-slate-200 p-10 shadow-sm flex flex-col">
              <h2 className="text-2xl lg:text-3xl font-black uppercase tracking-tight text-slate-900 mb-5">Which graphics and materials work best in a light box?</h2>
              <p className="text-slate-600 leading-relaxed mb-6">
                The graphic has to transmit light evenly, so the substrate and print method are chosen together with the panel. Metal or coated frames handle exposed locations, while acrylic faces are common for interior applications. The material guide explains how the finish route affects durability outdoors.
              </p>
              <div className="mt-auto">
                <Link href="/guides/304-stainless-steel-vs-galvanized-steel-outdoor-signs" className="text-sm font-black uppercase tracking-widest text-blue-700 hover:text-blue-900">Review outdoor material options</Link>
              </div>
            </div>

            <div className="bg-white rounded-[2.5rem] border border-slate-200 p-10 shadow-sm flex flex-col">
              <h2 className="text-2xl lg:text-3xl font-black uppercase tracking-tight text-slate-900 mb-5">What information is needed for a light box quotation?</h2>
              <p className="text-slate-600 leading-relaxed mb-6">
                Send the panel dimensions, quantity, artwork, mounting surface and depth, indoor or outdoor exposure, and the required finish. Where the box replaces an existing unit, a photo and the fixing layout speed up the review. Those details make the quotation comparable and the installation plan reliable.
              </p>
              <div className="mt-auto">
                <Link href="/contact?product=lightbox" className="text-sm font-black uppercase tracking-widest text-blue-700 hover:text-blue-900">Send your project brief</Link>
              </div>
            </div>

            <div className="bg-white rounded-[2.5rem] border border-slate-200 p-10 shadow-sm flex flex-col">
              <h2 className="text-2xl lg:text-3xl font-black uppercase tracking-tight text-slate-900 mb-5">Which signs support a retail or shopping-mall light-box project?</h2>
              <p className="text-slate-600 leading-relaxed mb-6">
                A light-box package can sit alongside storefront channel letters, tenant directories, and entrance monuments. Connecting each sign type to the same artwork standards, finish direction, and project schedule helps keep a multi-location brand consistent. Review our <Link href="/products/custom-channel-letters" className="font-bold text-blue-700 underline underline-offset-4">front-lit channel letters</Link>, <Link href="/products/architectural-wayfinding-system" className="font-bold text-blue-700 underline underline-offset-4">architectural wayfinding systems</Link>, and <Link href="/products/outdoor-pylon-monument-sign" className="font-bold text-blue-700 underline underline-offset-4">pylon and monument signs</Link> for coordinated project scopes.
              </p>
              <div className="mt-auto flex flex-col items-start gap-3">
                <Link href="/contact?product=lightbox" className="text-sm font-black uppercase tracking-widest text-blue-700 hover:text-blue-900">Request a multi-sign project quote</Link>
                <Link href="/products/custom-halo-lit-letters" className="text-sm font-black uppercase tracking-widest text-blue-700 hover:text-blue-900">See matching dimensional letters</Link>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Specification selection guide */}
        <section className="section bg-slate-100 pt-0">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-14">
              <div className="lg:col-span-2">
                <h2 className="text-3xl font-black text-slate-900 mb-3 uppercase tracking-tight">Specifications with selection logic</h2>
                <p className="text-slate-600 leading-relaxed mb-10 max-w-2xl font-medium">Each item is a decision input for illuminated panel construction. Confirm the panel size, exposure, and artwork before production.</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                  <div className="p-8 bg-white rounded-[2rem] border border-slate-200 shadow-sm">
                    <h3 className="text-lg font-black text-blue-600 mb-4 uppercase italic">Frame &amp; face</h3>
                    <ul className="space-y-3 text-slate-600 font-medium">
                      <li>&bull; Coated metal frame for exposed locations</li>
                      <li>&bull; 304 stainless steel where a stainless finish is specified</li>
                      <li>&bull; Acrylic face matched to the print method</li>
                    </ul>
                  </div>
                  <div className="p-8 bg-white rounded-[2rem] border border-slate-200 shadow-sm">
                    <h3 className="text-lg font-black text-blue-600 mb-4 uppercase italic">Mounting direction</h3>
                    <ul className="space-y-3 text-slate-600 font-medium">
                      <li>&bull; Flush mounting where depth is limited</li>
                      <li>&bull; Projecting or bracket mounting for signage visibility</li>
                      <li>&bull; Fixing layout confirmed from the site survey</li>
                    </ul>
                  </div>
                  <div className="p-8 bg-white rounded-[2rem] border border-slate-200 shadow-sm">
                    <h3 className="text-lg font-black text-blue-600 mb-4 uppercase italic">Lighting</h3>
                    <ul className="space-y-3 text-slate-600 font-medium">
                      <li>&bull; LED modules selected for the project specification</li>
                      <li>&bull; Power supplies selected for the project specification</li>
                      <li>&bull; Service access agreed for driver replacement</li>
                    </ul>
                  </div>
                  <div className="p-8 bg-white rounded-[2rem] border border-slate-200 shadow-sm">
                    <h3 className="text-lg font-black text-blue-600 mb-4 uppercase italic">Durability</h3>
                    <ul className="space-y-3 text-slate-600 font-medium">
                      <li>&bull; Environmental rating reviewed for the exterior application</li>
                      <li>&bull; Warranty terms confirmed in the project quotation</li>
                      <li>&bull; Sealing specified for the installation environment</li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="bg-slate-950 p-10 rounded-[3rem] text-white flex flex-col justify-center shadow-2xl">
                <h3 className="text-2xl font-black mb-6 italic text-blue-400 uppercase tracking-tighter">Factory Advantage</h3>
                <p className="text-slate-300 mb-8 leading-relaxed font-medium">Direct manufacturing from our 20,000sqm base in Dalian, established in 2006, keeps panel fabrication and finishing under one quality-control process.</p>
                <div className="space-y-5">
                  <div className="flex items-center gap-4"><span className="w-4 h-4 bg-green-500 rounded-full"></span><span className="font-bold">DDP Shipping by Quotation</span></div>
                  <div className="flex items-center gap-4"><span className="w-4 h-4 bg-green-500 rounded-full"></span><span className="font-bold">MOQ: 1 set</span></div>
                  <div className="flex items-center gap-4"><span className="w-4 h-4 bg-green-500 rounded-full"></span><span className="font-bold">Lead Time: 7–15 days</span></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. FAQ */}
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

        {/* 6. CTA */}
        <section className="bg-slate-50 py-20">
          <div className="container text-center">
            <h2 className="text-3xl font-black uppercase tracking-tight text-slate-900 mb-4">Planning an illuminated panel?</h2>
            <p className="text-slate-500 font-medium mb-8">Send the panel size, quantity, artwork, mounting depth, and exposure for a project-specific review.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact?product=lightbox" className="button button-green-base px-10 py-5 rounded-full text-white font-black text-base tracking-wide">DISCUSS YOUR PROJECT</Link>
              <Link href="/products" className="px-10 py-5 rounded-full border-2 border-slate-300 text-slate-700 font-black uppercase tracking-widest text-sm hover:border-blue-600 hover:text-blue-700 transition-all">All Products</Link>
            </div>
            <RelatedCaseStudy href="/case-studies/dalian-water-plaza-wayfinding-signage" name="Water Fashion Plaza, Dalian" context="the illuminated tenant brand wall and panel signage on the facade." />
          </div>
        </section>
      </main>
    </>
  );
}
