import { ogImages } from '@/config/site';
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
    answer: 'Yes. We manufacture in Dalian, China and can quote delivery to Riyadh, Saudi Arabia. Send the panel size, quantity, wall photo and delivery postcode. For a bilingual sign, include approved Arabic and English artwork so we can check the smallest details at the proposed size. Your local team arranges installation.',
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
    src: '/assets/images/guides/zyd-3d-metal-logo-sign.webp',
    alt: 'Gold ZYD logo with raised lettering and a shadow behind the strokes',
    title: 'Raised metal lettering on a feature wall',
    note: 'ZYD Signage',
    concept: false,
  },
  {
    src: '/assets/images/metal-acrylic/layered-material-detail-concept.png',
    alt: 'Concept visualization of a layered metal and acrylic logo plaque with standoff mounting',
    title: 'Metal and acrylic layers with standoffs',
    note: 'Concept visualization',
    concept: true,
  },
  {
    src: '/assets/images/projects/dalian-water-plaza-tenant-brand-wall.jpg',
    alt: 'Illuminated tenant logos above the entrance to Water Fashion Plaza at night',
    title: 'A row of storefront logos behind glass',
    note: 'Water Fashion Plaza',
    concept: false,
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
  const hero = ogImages.logoPanel;
  return (
    <>
      <JsonLd data={faqJsonLd} />
      <main id="main">
        {/* 1. Hero */}
        <section className="bg-slate-900 text-white py-10 lg:py-16 relative overflow-hidden">
          <div className="container grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="reveal visible">
              <div className="eyebrow text-blue-300 font-black tracking-widest uppercase mb-4 text-sm">Sign manufacturer · Dalian, China</div>
              <h1 className="text-4xl lg:text-5xl font-black mb-6 leading-tight tracking-tight uppercase">
                Acrylic &amp; <span className="text-blue-300 italic">Metal</span> <br/>Logo Signs
              </h1>
              <p className="text-lg text-slate-300 mb-8 max-w-xl leading-relaxed font-medium">
                Custom lobby signs and logo panels for reception walls, office entrances and storefronts, made in Dalian, China. Send your logo and the available wall width for a free mockup and a quote.
              </p>
              <div className="product-inquiry-actions flex flex-col gap-4 sm:flex-row sm:flex-wrap">
                <Link
                  href="/contact?product=metal"
                  className="button button-green-base px-10 py-5 rounded-full text-white font-black text-base tracking-wide"
                >
                  Get a logo panel quote
                </Link>
                <WhatsAppCta label="Ask on WhatsApp" message="Hi Aaron, I’d like a quote for a custom logo panel. Can you help me choose a finish and mounting method?" className="inline-flex min-h-12 items-center justify-center rounded-full border border-emerald-300 bg-emerald-950 px-6 py-4 text-sm font-bold text-white transition-colors hover:bg-emerald-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-300" />
              </div>
              <p className="mt-5 text-sm text-slate-300">
                Order from 1 set <span className="px-2 text-blue-400">·</span> Typical production takes 7–15 days after design approval.
              </p>
            </div>
            <div className="reveal visible relative mx-auto w-full max-w-[500px]">
              <div className="absolute -inset-4 bg-blue-500/20 blur-3xl rounded-full"></div>
              <Image src={hero.path} alt={hero.alt} width={hero.width} height={hero.height} preload sizes="(min-width: 560px) 500px, 92vw" className="relative aspect-square w-full rounded-3xl object-cover object-[50%_65%] shadow-2xl" />
            </div>
          </div>
        </section>

        <section className="bg-slate-100 py-12 lg:py-16">
          <div className="container">
            <h2 className="text-3xl font-black tracking-tight text-slate-950">Choose a lobby sign for your reception wall</h2>
            <div className="mt-7 grid gap-6 md:grid-cols-3 md:gap-10">
              <div className="border-t-2 border-blue-600 pt-4">
                <h3 className="text-lg font-bold text-slate-950">Acrylic backing panel</h3>
                <p className="mt-2 leading-relaxed text-slate-700">For a logo with fine lettering or a tagline, mount the pieces on one panel to keep the spacing consistent. A colored backing can help small text stand out against patterned walls.</p>
              </div>
              <div className="border-t-2 border-blue-600 pt-4">
                <h3 className="text-lg font-bold text-slate-950">Individual metal letters</h3>
                <p className="mt-2 leading-relaxed text-slate-700">Choose individual <Link href="/products/3d-signs" className="font-bold text-blue-800 underline underline-offset-4">3D letters and logos</Link> to leave the wall visible between strokes. Send a close-up of the wall so we can review fixing points and prepare a mounting template.</p>
              </div>
              <div className="border-t-2 border-blue-600 pt-4">
                <h3 className="text-lg font-bold text-slate-950">Layered metal and acrylic</h3>
                <p className="mt-2 leading-relaxed text-slate-700">Pair a brushed metal face with an acrylic layer for a contrasting edge. For a glow on the wall, compare <Link href="/products/custom-halo-lit-letters" className="font-bold text-blue-800 underline underline-offset-4">halo-lit letters</Link> and confirm where the power cable can exit.</p>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Product imagery: clearly separate real samples from visual concepts */}
        <section className="section bg-white">
          <div className="container">
            <div className="mx-auto mb-10 max-w-3xl text-center">
              <h2 className="mb-4 text-3xl font-black uppercase tracking-tight text-slate-900 lg:text-4xl">Logo signs in use</h2>
              <p className="leading-relaxed text-slate-600">Compare the depth of raised letters up close with the scale of a storefront logo in the <Link href="/case-studies/dalian-water-plaza-wayfinding-signage" className="font-bold text-blue-800 underline underline-offset-4">Water Fashion Plaza project</Link>.</p>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
              {signGallery.map((item) => (
                <figure key={item.src} className="group overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-xl">
                  <div className="relative aspect-square overflow-hidden bg-slate-100">
                    <Image src={item.src} alt={item.alt} unoptimized={item.src.endsWith('zyd-3d-metal-logo-sign.webp')} fill sizes="(min-width: 1280px) 285px, (min-width: 640px) 46vw, 92vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                  </div>
                  <figcaption className="px-5 py-4 text-sm font-bold text-slate-900">
                    <span className={`mb-1 block text-xs uppercase tracking-wide ${item.concept ? 'text-slate-600' : 'text-blue-800'}`}>{item.note}</span>{' '}
                    {item.title}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white pb-12 lg:pb-16" aria-labelledby="lobby-sign-brief">
          <div className="container">
            <div className="grid gap-8 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8 lg:grid-cols-2">
              <div>
                <h2 id="lobby-sign-brief" className="scroll-mt-40 text-2xl font-black text-slate-950">How high should a logo sit above a reception desk?</h2>
                <p className="mt-4 leading-relaxed text-slate-700">Mark the proposed logo outline on the wall with removable tape. Check it from the entrance and the waiting area. If the desk or monitors hide the bottom of the logo, move the outline up or reduce its size. Record the distance from the finished floor to the bottom edge for your installer.</p>
                <p className="mt-4 leading-relaxed text-slate-700">Photograph the whole wall with the desk in view, then measure the usable width and height. Mark sockets, joints and other obstructions. Tell us where visitors first see the logo so the mockup reflects the intended viewing position.</p>
                <Link href="/guides/lobby-signs-materials-sizing-cost" className="mt-5 inline-block font-bold text-blue-800 underline underline-offset-4">Compare lobby sign materials, sizes and costs</Link>
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-950">Choose the appearance before approving the quote</h3>
                <p className="mt-4 leading-relaxed text-slate-700">For acrylic logo signs, confirm clear or colored material and whether a backing panel is needed. For metal logo signs, compare brushed, mirror or painted finishes under the lobby lighting. If lighting is required, confirm the cable exit and service access with your installer.</p>
                <a href="/logo-sign-quote-brief.csv" download className="mt-5 inline-block font-bold text-blue-800 underline underline-offset-4">Download the lobby logo sign brief (CSV)</a>
              </div>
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
                <Link href="/products/complete-signage-system" className="text-sm font-black uppercase tracking-widest text-blue-700 hover:text-blue-900">Plan a coordinated sign package</Link>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Specification selection guide */}
        <section className="section bg-slate-100 pt-0">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-14">
              <div className="lg:col-span-2">
                <h2 className="text-3xl font-black text-slate-900 mb-3 uppercase tracking-tight">Logo panel specifications</h2>
                <p className="text-slate-600 leading-relaxed mb-10 max-w-2xl font-medium">For comparable quotes, use the same artwork, dimensions and quantity. Check whether each price includes the backing panel, fixings, lighting, packing and freight.</p>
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
            <RelatedCaseStudy href="/case-studies/dalian-water-plaza-wayfinding-signage" name="Water Fashion Plaza, Dalian" context="illuminated tenant logos on the facade and raised lettering at the information desk." />
          </div>
        </section>
      </main>
    </>
  );
}
