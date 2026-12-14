import Image from 'next/image';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import WhatsAppCta from '@/components/WhatsAppCta';

const base = '/assets/images/products/custom-residential-door-signs/';
const gallery = [
  { src: `${base}dark-wave-metal-plaque.webp`, alt: 'Dark textured residential house number plaque with gold dimensional lettering and a warm top light', ratio: 'aspect-[3/4]' },
  { src: `${base}paired-materials.webp`, alt: 'Dark metal and light mother-of-pearl house number plaques shown as two finish directions', ratio: 'aspect-[4/3]' },
  { src: `${base}dark-plaque-in-landscape.webp`, alt: 'Dark residential entrance plaque beside garden planting', ratio: 'aspect-[3/4]' },
  { src: `${base}mother-of-pearl-light-plaque.webp`, alt: 'Light mother-of-pearl residential door plaque with bronze lettering and integrated top light', ratio: 'aspect-[3/4]' },
  { src: `${base}mother-of-pearl-detail.webp`, alt: 'Close-up of mother-of-pearl pieces and dimensional metal numbers on a residential sign', ratio: 'aspect-[4/3]' },
  { src: `${base}dark-plaque-letter-detail.webp`, alt: 'Detail of raised gold house numbers and decorative metal lettering on a dark textured plaque', ratio: 'aspect-square' },
  { src: `${base}light-plaque-close-up.webp`, alt: 'Close-up of a pale mother-of-pearl residential plaque and warm light head', ratio: 'aspect-[4/3]' },
  { src: `${base}dark-plaque-front.webp`, alt: 'Front view of a dark custom house number plaque with a sculpted wave motif', ratio: 'aspect-[3/4]' },
  { src: `${base}paired-residential-plaques.webp`, alt: 'Dark and light residential entrance plaques shown together', ratio: 'aspect-[4/5]' },
];

const concepts = [
  { src: `${base}concept-dark-entry.webp`, alt: 'Concept visualization of a dark illuminated house number plaque beside a landscaped residence' },
  { src: `${base}concept-light-entry.webp`, alt: 'Concept visualization of a light mother-of-pearl entrance plaque in a garden-style residence' },
];

const faqs = [
  {
    question: 'Are these house number signs suitable for exposed residential entrances?',
    answer:
      'They are designed for entrances that may be more exposed than an indoor corridor. The exact metal, stone, finish, lighting and mounting details should be chosen for the site climate, rain or snow exposure, wall condition and maintenance plan. No single material or protection rating is assumed for every project.',
  },
  {
    question: 'What finish options are shown?',
    answer:
      'The dark version pairs a textured metal face with gold dimensional lettering and a pale stone light head. The light version uses a mother-of-pearl mosaic face with bronze-coloured lettering and a matching metal light head. These are reference directions; final materials and colours are confirmed per order.',
  },
  {
    question: 'Can the house number, family name and lighting be customized?',
    answer:
      'Yes. Share the required numbers or names, artwork, preferred finish, light appearance, dimensions, quantity and mounting details. We will review the layout and confirm the construction and quotation scope.',
  },
  {
    question: 'What information should I send for a residential sign quote?',
    answer:
      'Please provide the entrance location, sign size, quantity, house number or property name, finish direction, site or wall photo, electrical and mounting requirements, destination and any local project standards that need to be met.',
  },
];

export default function CustomResidentialDoorSignsPage() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };

  return (
    <>
      <JsonLd data={faqJsonLd} />
      <main id="main">
        <section className="relative overflow-hidden bg-slate-950 py-16 text-white lg:py-24">
          <div className="container grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="reveal visible">
              <p className="eyebrow mb-4 text-sm font-black uppercase tracking-[0.25em] text-emerald-300">Residential Entrance Signage</p>
              <h1 className="mb-6 text-4xl font-black uppercase leading-tight tracking-tight lg:text-5xl">
                Custom Residential <span className="text-emerald-300">House Number Signs</span>
              </h1>
              <p className="mb-8 max-w-xl text-lg font-medium leading-relaxed text-slate-300">
                Exterior entrance plaques for villas and landscaped residential developments, with
                textured metal, dimensional lettering, natural material accents and integrated light options.
              </p>
              <div className="product-inquiry-actions flex flex-col gap-4 sm:flex-row sm:flex-wrap">
                <Link href="/contact?product=residential-door-signs" className="button button-green-base rounded-full px-9 py-5 text-center text-base font-black tracking-wide text-white">REQUEST A QUOTE</Link>
                <WhatsAppCta label="Discuss your entrance sign" message="Hi Aaron, I am planning custom residential house number signs. I can share the entrance photo, dimensions, quantity, finish direction and delivery destination." brief={{ product: 'custom residential house number signs', items: ['Entrance photo and wall or mounting details', 'House number or property-name artwork', 'Sign dimensions and quantity', 'Finish and lighting preference', 'Exposure conditions and ship-to country or postcode'] }} />
              </div>
              <p className="mt-5 text-sm text-slate-400">Made to order <span className="px-2 text-emerald-300">·</span> Single homes or residential programs <span className="px-2 text-emerald-300">·</span> Factory direct from China</p>
            </div>
            <div className="reveal visible relative mx-auto w-full max-w-[560px]">
              <div className="absolute -inset-5 rounded-full bg-emerald-400/10 blur-3xl" />
              <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-white/10 shadow-2xl">
                <Image src={gallery[1].src} alt={gallery[1].alt} fill priority sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
              </div>
              <p className="relative mt-3 text-xs leading-relaxed text-slate-400">Two finish directions shown. Final materials and specifications are confirmed for each project.</p>
            </div>
          </div>
        </section>

        <section className="section bg-slate-100">
          <div className="container max-w-6xl">
            <div className="rounded-[2.5rem] bg-white p-8 shadow-sm sm:p-12 lg:p-14">
              <p className="eyebrow mb-3 text-xs font-black uppercase tracking-[0.22em] text-blue-700">From corridor to garden entrance</p>
              <h2 className="mb-5 text-2xl font-black uppercase tracking-tight text-slate-900 sm:text-3xl">Design residential door plaques for the place they will live</h2>
              <p className="text-base font-medium leading-relaxed text-slate-600 sm:text-lg">
                Some newer garden-style residential developments place the front door beside an
                open-air walkway, planted courtyard or water feature. The entrance number has to
                identify the home in daylight and remain legible after dark, while its materials and
                fixings are selected for the site exposure. The sign should be specified from the
                actual wall, climate and lighting conditions rather than copied from an indoor plaque.
              </p>
            </div>
          </div>
        </section>

        <section className="section bg-white pt-0">
          <div className="container grid gap-8 lg:grid-cols-2">
            <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-8 sm:p-10">
              <p className="mb-3 text-xs font-black uppercase tracking-[0.22em] text-blue-700">Finish direction 01</p>
              <h2 className="mb-4 text-2xl font-black uppercase tracking-tight text-slate-900">Dark metal with warm gold lettering</h2>
              <p className="leading-relaxed text-slate-600">A deep coffee-coloured metal face carries a pressed water-ripple texture. Gold dimensional numbers and a property name sit above the surface, with a sculpted wave motif at the base. A light head with a natural stone face adds a warm note at the top.</p>
            </div>
            <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-8 sm:p-10">
              <p className="mb-3 text-xs font-black uppercase tracking-[0.22em] text-blue-700">Finish direction 02</p>
              <h2 className="mb-4 text-2xl font-black uppercase tracking-tight text-slate-900">Mother-of-pearl with aged bronze</h2>
              <p className="leading-relaxed text-slate-600">Small natural mother-of-pearl pieces create a light, shifting surface. Bronze-coloured letters and a textured bronze light head keep the information legible while adding warmth. Each face has its own natural variation.</p>
            </div>
          </div>
        </section>

        <section className="section bg-slate-100 pt-0">
          <div className="container grid gap-6 md:grid-cols-3">
            {[
              ['One shared structure', 'Both finish directions use a common sign layout for the top light, dimensional number, divider, property name and lower decorative motif.'],
              ['Downward light at the entrance', 'A top-mounted light directs illumination down the sign face. Confirm the light source, wiring route and service access with the site and electrical drawings.'],
              ['Relief and texture, not a flat print', 'The ripple surface is pressed into the metal, the lettering stands proud of the face, and the lower wave motif is sculpted. The mother-of-pearl option is assembled from individual pieces.'],
            ].map(([heading, copy]) => (
              <div key={heading} className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
                <h2 className="mb-4 text-xl font-black uppercase tracking-tight text-slate-900">{heading}</h2>
                <p className="leading-relaxed text-slate-600">{copy}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="section bg-white pt-0">
          <div className="container">
            <div className="mx-auto mb-10 max-w-3xl text-center">
              <p className="eyebrow mb-3 text-xs font-black uppercase tracking-[0.22em] text-blue-700">Materials &amp; product details</p>
              <h2 className="mb-4 text-3xl font-black uppercase tracking-tight text-slate-900">Explore the plaque from face to light head</h2>
              <p className="leading-relaxed text-slate-600">These product photographs show the two sample finish directions and close details. The exact size, materials, colour, lighting and mounting are set against your project brief.</p>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {gallery.filter((_, index) => index !== 1).map((image) => (
                <figure key={image.src} className="group overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-sm">
                  <div className={`relative ${image.ratio} overflow-hidden bg-slate-100`}>
                    <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                  </div>
                  <figcaption className="px-5 py-4 text-sm font-bold leading-relaxed text-slate-800">{image.alt}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="section bg-slate-100 pt-0">
          <div className="container max-w-6xl">
            <div className="mb-8 max-w-3xl">
              <p className="eyebrow mb-3 text-xs font-black uppercase tracking-[0.22em] text-blue-700">Residential entry applications</p>
              <h2 className="mb-4 text-3xl font-black uppercase tracking-tight text-slate-900">Preview the sign in a landscaped setting</h2>
              <p className="leading-relaxed text-slate-600">The following images are concept visualizations to show possible placement and overall mood. They are not photographs of a completed installation.</p>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {concepts.map((image) => (
                <figure key={image.src} className="overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-sm">
                  <div className="relative aspect-[3/2] overflow-hidden bg-slate-200">
                    <Image src={image.src} alt={image.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                    <span className="absolute left-4 top-4 rounded-full bg-slate-950/85 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.15em] text-white">Concept Visualization</span>
                  </div>
                  <figcaption className="px-5 py-4 text-sm font-bold leading-relaxed text-slate-800">{image.alt}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="section bg-white pt-0">
          <div className="container grid items-center gap-10 rounded-[2.5rem] border border-slate-200 bg-slate-50 p-7 sm:p-10 lg:grid-cols-[1fr_0.8fr] lg:p-14">
            <div>
              <p className="eyebrow mb-3 text-xs font-black uppercase tracking-[0.2em] text-blue-700">Project specification</p>
              <h2 className="mb-5 text-3xl font-black uppercase tracking-tight text-slate-900">Get a quote for your residential entrance signs</h2>
              <p className="mb-6 leading-relaxed text-slate-600">Share the house numbers or property names, sign schedule, site photo and delivery destination. We will review the required materials, lighting, mounting and quantities for a project-specific quotation.</p>
              <ul className="list-disc space-y-2 pl-5 leading-relaxed text-slate-600">
                <li>Entrance photo and wall or mounting details</li>
                <li>House number, family name or property branding artwork</li>
                <li>Approximate sign size and quantity</li>
                <li>Finish, lighting and wiring preference</li>
                <li>Site climate, exposure and destination country</li>
              </ul>
            </div>
            <div className="rounded-[2rem] bg-slate-950 p-8 text-white sm:p-10">
              <h3 className="mb-4 text-xl font-black uppercase tracking-tight text-emerald-300">Specified for the site</h3>
              <p className="mb-7 leading-relaxed text-slate-300">Material selection, dimensions, fixing, light source and any required local standards are confirmed with your project information.</p>
              <Link href="/contact?product=residential-door-signs" className="inline-flex w-full justify-center button button-green-base rounded-xl px-6 py-4 text-center font-black text-white">SEND YOUR PROJECT BRIEF</Link>
            </div>
          </div>
        </section>

        <section className="section bg-slate-100 pt-0">
          <div className="container max-w-5xl">
            <h2 className="mb-8 text-3xl font-black uppercase tracking-tight text-slate-900">Frequently asked questions</h2>
            <div className="space-y-5">
              {faqs.map((faq) => (
                <div key={faq.question} className="rounded-[1.5rem] border border-slate-200 bg-white p-7 shadow-sm sm:p-8">
                  <h3 className="mb-3 text-lg font-black text-slate-900">{faq.question}</h3>
                  <p className="leading-relaxed text-slate-600">{faq.answer}</p>
                </div>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap gap-5 text-sm font-bold text-blue-700">
              <Link href="/products/outdoor-pylon-monument-sign" className="hover:text-blue-900">Outdoor Monument Signs</Link>
              <Link href="/products/metal-acrylic-logo-sign" className="hover:text-blue-900">Metal &amp; Acrylic Signs</Link>
              <Link href="/products" className="hover:text-blue-900">All Products</Link>
              <WhatsAppCta label="Ask about residential plaques" message="Hi Aaron, I would like to discuss a custom residential house number plaque." className="text-blue-700 hover:text-blue-900" />
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
