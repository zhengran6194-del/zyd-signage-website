'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import WhatsAppCta from '@/components/WhatsAppCta';
import JsonLd from '@/components/JsonLd';
import RelatedCaseStudy from '@/components/RelatedCaseStudy';

const faqs = [
  {
    question: 'What is custom landscape furniture for commercial projects?',
    answer: 'Custom landscape furniture covers the fabricated street-level elements that carry a brand through a public space: benches, seats, planters, bollards, and litter bins. It is designed around the site layout, the expected use, and the maintenance plan rather than selected from a standard catalogue.',
  },
  {
    question: 'Which finish should outdoor seating and planters use?',
    answer: 'The finish is chosen for the climate and cleaning routine: coated metal, exposed stainless, or a combination where a brand color meets a metal accent. Coastal or high-traffic sites usually need a more protected finish route. The material guide compares the exposed-steel and coated-steel options.',
  },
  {
    question: 'What is the lead time for landscape furniture?',
    answer: 'Typical production lead time is 7–15 days depending on the number of element types, quantity, and finish. Multi-site programs are phased against your construction schedule.',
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

export default function LandscapeFurniturePage() {
  return (
    <>
      <JsonLd data={faqJsonLd} />
      <main id="main">
        {/* 1. Hero */}
        <section className="bg-slate-900 text-white py-20 lg:py-24 relative overflow-hidden">
          <div className="container grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="reveal visible">
              <div className="eyebrow text-blue-400 font-black tracking-widest uppercase mb-4 text-sm">Public Realm Fabrication</div>
              <h1 className="text-4xl lg:text-5xl font-black mb-6 leading-tight tracking-tight uppercase">
                Custom <span className="text-blue-500 italic">Landscape</span> <br/>Furniture
              </h1>
              <p className="text-lg text-slate-300 mb-8 max-w-xl leading-relaxed font-medium">
                Fabricated seating, planters, and street-level brand elements for commercial and public spaces.
              </p>
              <div className="product-inquiry-actions flex flex-col gap-4 sm:flex-row sm:flex-wrap">
                <Link
                  href="/contact?product=landscape"
                  className="button button-green-base px-10 py-5 rounded-full text-white font-black text-base tracking-wide"
                >
                  GET A QUOTE
                </Link>
                <WhatsAppCta label="Ask on WhatsApp" message="Hi Aaron, can you check feasibility for custom landscape furniture?" brief={{ product: 'custom landscape furniture', items: ['Site plan and element list', 'Dimensions and quantities', 'Finish or brand colour direction', 'Ground-fixing/site photos and ship-to country'] }} />
              </div>
            </div>
            <div className="reveal visible relative">
              <div className="absolute -inset-4 bg-blue-500/20 blur-3xl rounded-full"></div>
              <Image src="/assets/images/landscape-bench.jpg" alt="Custom Landscape Furniture" width={1448} height={1086} priority sizes="(min-width: 1334px) 640px, (min-width: 1024px) 45vw, calc(100vw - 48px)" className="relative rounded-[2.5rem] shadow-2xl border-4 border-white/5 object-cover w-full h-[420px] lg:h-[500px]" />
            </div>
          </div>
        </section>

        {/* 2. Direct answer block */}
        <section className="section bg-slate-100">
          <div className="container max-w-6xl">
            <div className="bg-slate-950 text-white rounded-[3rem] p-10 lg:p-14 relative overflow-hidden">
              <div className="absolute -top-16 -right-16 w-64 h-64 bg-blue-500/10 blur-3xl rounded-full"></div>
              <div className="text-blue-400 font-black uppercase tracking-[0.3em] text-xs mb-5">Landscape furniture: the short answer</div>
              <p className="text-xl lg:text-2xl text-slate-200 leading-relaxed font-semibold max-w-4xl">
                Landscape furniture extends the brand beyond the facade by turning benches, planters, and bins into designed elements of the site. Choose a fabricated approach when the layout, finish, or logo treatment has to match the building rather than a catalogue item.
              </p>
            </div>
          </div>
        </section>

        {/* 3. Buyer-question sections */}
        <section className="section bg-slate-100 pt-0">
          <div className="container grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-[2.5rem] border border-slate-200 p-10 shadow-sm flex flex-col">
              <h2 className="text-2xl lg:text-3xl font-black uppercase tracking-tight text-slate-900 mb-5">How is custom landscape furniture planned for a site?</h2>
              <p className="text-slate-600 leading-relaxed mb-6">
                Mark pedestrian routes, gathering points and service access on the site plan. For <Link href="/products/custom-planter-box" className="font-bold text-blue-800 underline underline-offset-4">custom planter boxes</Link>, specify the planting depth and drainage location, then check how much walking space remains beside the seating.
              </p>
              <div className="mt-auto">
                <Link href="/guides/how-to-choose-the-right-sign-for-your-business" className="text-sm font-black uppercase tracking-widest text-blue-700 hover:text-blue-900">Read the selection guide</Link>
              </div>
            </div>

            <div className="bg-white rounded-[2.5rem] border border-slate-200 p-10 shadow-sm flex flex-col">
              <h2 className="text-2xl lg:text-3xl font-black uppercase tracking-tight text-slate-900 mb-5">Which fabrication and finish routes suit public spaces?</h2>
              <p className="text-slate-600 leading-relaxed mb-6">
                Public elements are usually built from coated steel, aluminum, or stainless steel depending on exposure and the required appearance, with finishes specified for the local climate and cleaning routine. Where a brand color dominates, powder coating in specified RAL colors is a common route. The material guide compares the exposed and coated options.
              </p>
              <div className="mt-auto">
                <Link href="/guides/304-stainless-steel-vs-galvanized-steel-outdoor-signs" className="text-sm font-black uppercase tracking-widest text-blue-700 hover:text-blue-900">Review outdoor material options</Link>
              </div>
            </div>

            <div className="bg-white rounded-[2.5rem] border border-slate-200 p-10 shadow-sm flex flex-col">
              <h2 className="text-2xl lg:text-3xl font-black uppercase tracking-tight text-slate-900 mb-5">What information is needed for a landscape furniture quotation?</h2>
              <p className="text-slate-600 leading-relaxed mb-6">
                Send the site plan, the list of element types and quantities, the mounting or ground-fixing condition, the brand color or artwork, and the local exposure. Those items let the fabrication and finish be reviewed in one pass and keep the quotation comparable between suppliers.
              </p>
              <div className="mt-auto">
                <Link href="/contact?product=landscape" className="text-sm font-black uppercase tracking-widest text-blue-700 hover:text-blue-900">Send your project brief</Link>
              </div>
            </div>

            <div className="bg-white rounded-[2.5rem] border border-slate-200 p-10 shadow-sm flex flex-col">
              <h2 className="text-2xl lg:text-3xl font-black uppercase tracking-tight text-slate-900 mb-5">How does street furniture fit into a signage program?</h2>
              <p className="text-slate-600 leading-relaxed mb-6">
                Benches, planters, and bins are often delivered with entry monuments, wayfinding, and litter solutions so the whole public realm shares one finish and brand language. Coordinating them in one order keeps the hardware matched and simplifies installation sequencing on site.
              </p>
              <div className="mt-auto">
                <Link href="/products/outdoor-waste-bin" className="text-sm font-black uppercase tracking-widest text-blue-700 hover:text-blue-900">See outdoor waste bins</Link>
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
                <p className="text-slate-600 leading-relaxed mb-10 max-w-2xl font-medium">Each item is a decision input for fabricated street elements. Confirm the site layout, ground fixing, and finish before production.</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                  <div className="p-8 bg-white rounded-[2rem] border border-slate-200 shadow-sm">
                    <h3 className="text-lg font-black text-blue-600 mb-4 uppercase italic">Element types</h3>
                    <ul className="space-y-3 text-slate-600 font-medium">
                      <li>&bull; Benches and seating units</li>
                      <li>&bull; Planters and planter-and-seat combinations</li>
                      <li>&bull; Bollards and litter bins</li>
                    </ul>
                  </div>
                  <div className="p-8 bg-white rounded-[2rem] border border-slate-200 shadow-sm">
                    <h3 className="text-lg font-black text-blue-600 mb-4 uppercase italic">Material &amp; finish</h3>
                    <ul className="space-y-3 text-slate-600 font-medium">
                      <li>&bull; Coated steel or aluminum for painted elements</li>
                      <li>&bull; 304 stainless steel for exposed metal details</li>
                      <li>&bull; Powder coating in specified RAL colors</li>
                    </ul>
                  </div>
                  <div className="p-8 bg-white rounded-[2rem] border border-slate-200 shadow-sm">
                    <h3 className="text-lg font-black text-blue-600 mb-4 uppercase italic">Ground fixing</h3>
                    <ul className="space-y-3 text-slate-600 font-medium">
                      <li>&bull; Surface-fixed or embedded bases</li>
                      <li>&bull; Fixing detail confirmed from the site drawing</li>
                      <li>&bull; Service access kept clear around each unit</li>
                    </ul>
                  </div>
                  <div className="p-8 bg-white rounded-[2rem] border border-slate-200 shadow-sm">
                    <h3 className="text-lg font-black text-blue-600 mb-4 uppercase italic">Durability</h3>
                    <ul className="space-y-3 text-slate-600 font-medium">
                      <li>&bull; Finish route selected for the local climate</li>
                      <li>&bull; Warranty terms confirmed in the project quotation</li>
                      <li>&bull; Replacement parts planned for high-traffic locations</li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="bg-slate-950 p-10 rounded-[3rem] text-white flex flex-col justify-center shadow-2xl">
                <h3 className="text-2xl font-black mb-6 italic text-blue-400 uppercase tracking-tighter">Factory Advantage</h3>
                <p className="text-slate-300 mb-8 leading-relaxed font-medium">Direct manufacturing from our 20,000sqm base in Dalian, established in 2006, keeps fabrication and finishing under one quality-control process.</p>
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
            <h2 className="text-3xl font-black uppercase tracking-tight text-slate-900 mb-4">Planning street-level furniture?</h2>
            <p className="text-slate-500 font-medium mb-8">Send the site plan, element list, quantities, ground-fixing condition, and finish direction for a project-specific review.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact?product=landscape" className="button button-green-base px-10 py-5 rounded-full text-white font-black text-base tracking-wide">DISCUSS YOUR PROJECT</Link>
              <Link href="/products" className="px-10 py-5 rounded-full border-2 border-slate-300 text-slate-700 font-black uppercase tracking-widest text-sm hover:border-blue-600 hover:text-blue-700 transition-all">All Products</Link>
            </div>
            <RelatedCaseStudy href="/case-studies/hengli-industrial-park-wayfinding-signage" name="Hengli Industrial Park" context="outdoor fabricated elements installed across the landscaped grounds." />
          </div>
        </section>
      </main>
    </>
  );
}
