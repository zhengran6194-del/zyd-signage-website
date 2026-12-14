import Image from 'next/image';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import WhatsAppCta from '@/components/WhatsAppCta';

const root = '/assets/images/projects/new-chinese-style-door-signage/';
const gallery = [
  { src: `${root}entrance-plaque.webp`, alt: 'Custom restaurant entrance plaque with raised black calligraphy and a warm metal frame', shape: 'aspect-[3/4]' },
  { src: `${root}eight-plaque-set.webp`, alt: 'Coordinated collection of eight square restaurant signs with dimensional lettering and wood frames', shape: 'aspect-[4/3]' },
  { src: `${root}raised-calligraphy-detail.webp`, alt: 'Close-up of raised calligraphy on a translucent restaurant sign panel', shape: 'aspect-[3/4]' },
  { src: `${root}translucent-cloud-panel.webp`, alt: 'Warm illumination through the cloud-like texture of a translucent sign panel', shape: 'aspect-[4/3]' },
  { src: `${root}concealed-warm-light.webp`, alt: 'Restaurant feature sign with concealed warm lighting inside a wood frame', shape: 'aspect-[4/3]' },
  { src: `${root}wood-frame-and-letter-depth.webp`, alt: 'Low-angle detail of a wooden sign frame and dimensional lettering', shape: 'aspect-[4/3]' },
  { src: `${root}entrance-name-cutout.webp`, alt: 'Cut-out restaurant name lettering in the lower rail of a tall entrance sign', shape: 'aspect-[5/2]' },
  { src: `${root}plaque-installation.webp`, alt: 'A group of coordinated square restaurant plaques displayed together', shape: 'aspect-[3/4]' },
];

const faqs = [
  {
    question: 'What restaurant signs can be made as a coordinated set?',
    answer:
      'A project can combine an entrance sign with room, feature or decorative plaques. Quantity, size, artwork and mounting are planned from the restaurant layout and the sign schedule.',
  },
  {
    question: 'Can the lettering be raised while translations stay flat?',
    answer:
      'Yes. Dimensional lettering can be combined with flat Japanese, English or other secondary text. The exact construction depends on the artwork, viewing distance and requested finish.',
  },
  {
    question: 'Can restaurant door signs be illuminated?',
    answer:
      'Illumination can be considered for selected signs. In the example shown, light is concealed in the wood frame and diffused through the translucent panel. Lighting, power and access requirements are confirmed for each project.',
  },
  {
    question: 'What do you need to quote custom hospitality signs?',
    answer:
      'Send the sign locations and quantities, approximate dimensions, artwork and translations, preferred materials and finishes, mounting details, any lighting requirements, and the delivery destination. Drawings or clear site photos help us review the scope.',
  },
];

export default function CustomRestaurantDoorSignsPage() {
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
              <p className="eyebrow mb-4 text-sm font-black uppercase tracking-[0.25em] text-emerald-300">Custom Hospitality Signage</p>
              <h1 className="mb-6 text-4xl font-black uppercase leading-tight tracking-tight lg:text-5xl">
                Custom Restaurant <span className="text-emerald-300">Door Signs</span>
              </h1>
              <p className="mb-8 max-w-xl text-lg font-medium leading-relaxed text-slate-300">
                Entrance plaques, room signs and feature panels designed as one coordinated set.
                Choose raised lettering, translucent faces, frame details and lighting to suit the venue.
              </p>
              <div className="product-inquiry-actions flex flex-col gap-4 sm:flex-row sm:flex-wrap">
                <Link href="/contact?product=restaurant-door-signs" className="button button-green-base rounded-full px-9 py-5 text-center text-base font-black tracking-wide text-white">REQUEST A QUOTE</Link>
                <WhatsAppCta label="Discuss your sign set" message="Hi Aaron, I am planning custom restaurant or hospitality door signs. I can share the sign schedule, artwork, site photos and delivery destination." brief={{ product: 'custom restaurant door signs', items: ['Sign locations, quantities and approximate dimensions', 'Artwork and translations', 'Panel, frame and finish preference', 'Lighting and mounting requirements', 'Ship-to country or postcode'] }} />
              </div>
              <p className="mt-5 text-sm text-slate-400">Made to order <span className="px-2 text-emerald-300">·</span> One sign or a coordinated set <span className="px-2 text-emerald-300">·</span> Factory direct from China</p>
            </div>
            <div className="reveal visible relative mx-auto w-full max-w-[540px]">
              <div className="absolute -inset-5 rounded-full bg-emerald-400/10 blur-3xl" />
              <div className="relative aspect-[3/4] overflow-hidden rounded-[2rem] border border-white/10 shadow-2xl">
                <Image src={gallery[0].src} alt={gallery[0].alt} fill priority sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
              </div>
            </div>
          </div>
        </section>

        <section className="section bg-slate-100">
          <div className="container max-w-6xl">
            <div className="rounded-[2.5rem] bg-white p-8 shadow-sm sm:p-12 lg:p-14">
              <p className="eyebrow mb-3 text-xs font-black uppercase tracking-[0.22em] text-blue-700">Made to fit the venue</p>
              <h2 className="mb-5 text-2xl font-black uppercase tracking-tight text-slate-900 sm:text-3xl">A coordinated product family for restaurants and hotels</h2>
              <p className="text-base font-medium leading-relaxed text-slate-600 sm:text-lg">
                Custom hospitality door signs can carry an entrance identity, identify rooms and
                create a consistent visual detail across a dining space. Sign faces, lettering,
                finishes, frames, illumination and fixing details are developed from the artwork
                and site requirements. Materials and construction shown in these photos are examples;
                final specifications are confirmed for each order.
              </p>
            </div>
          </div>
        </section>

        <section className="section bg-white pt-0">
          <div className="container">
            <div className="mx-auto mb-10 max-w-3xl text-center">
              <p className="eyebrow mb-3 text-xs font-black uppercase tracking-[0.22em] text-blue-700">Construction &amp; finish options</p>
              <h2 className="mb-4 text-3xl font-black uppercase tracking-tight text-slate-900">Build the details around your interior</h2>
              <p className="leading-relaxed text-slate-600">Use these project photos as a reference for discussing lettering depth, panel appearance, frames and lighting. Share your own drawings to confirm what can be adapted.</p>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {gallery.slice(1, 7).map((image) => (
                <figure key={image.src} className="group overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-sm">
                  <div className={`relative ${image.shape} overflow-hidden bg-slate-100`}>
                    <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                  </div>
                  <figcaption className="px-5 py-4 text-sm font-bold leading-relaxed text-slate-800">{image.alt}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="section bg-slate-100 pt-0">
          <div className="container grid gap-8 lg:grid-cols-3">
            {[
              ['Entrance & identification', 'Welcome guests with a custom entrance plaque. Consider the viewing distance, wall position, ambient light and the balance between primary lettering and secondary text.'],
              ['Room & feature plaques', 'Use a shared size, frame and typographic system to connect room identifiers, feature areas and decorative signs across a restaurant or hotel.'],
              ['Lighting & mounting', 'Choose an unlit face or explore project-specific illumination. Confirm power access, wall build-up, fixing method and maintenance access before production.'],
            ].map(([title, body]) => (
              <div key={title} className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
                <h2 className="mb-4 text-xl font-black uppercase tracking-tight text-slate-900">{title}</h2>
                <p className="leading-relaxed text-slate-600">{body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="section bg-white pt-0">
          <div className="container max-w-6xl">
            <div className="grid items-center gap-10 rounded-[2.5rem] border border-slate-200 bg-slate-50 p-7 sm:p-10 lg:grid-cols-[1fr_0.8fr] lg:p-14">
              <div>
                <p className="eyebrow mb-3 text-xs font-black uppercase tracking-[0.2em] text-blue-700">Start a project brief</p>
                <h2 className="mb-5 text-3xl font-black uppercase tracking-tight text-slate-900">Get a quote for your restaurant signs</h2>
                <p className="mb-6 leading-relaxed text-slate-600">Send the sign schedule or drawings, artwork and translations, preferred finish, mounting information and destination. We will review the scope and confirm the details needed for a project quotation.</p>
                <ul className="list-disc space-y-2 pl-5 leading-relaxed text-slate-600">
                  <li>Venue layout, sign locations and quantity</li>
                  <li>Finished dimensions and supplied artwork</li>
                  <li>Panel, frame, lighting and finish preference</li>
                  <li>Wall photo or mounting detail</li>
                  <li>Delivery country or postcode</li>
                </ul>
              </div>
              <div className="rounded-[2rem] bg-slate-950 p-8 text-white sm:p-10">
                <h3 className="mb-4 text-xl font-black uppercase tracking-tight text-emerald-300">Project-specific manufacture</h3>
                <p className="mb-7 leading-relaxed text-slate-300">Dimensions, materials, lighting and delivery are confirmed against the approved brief rather than assumed from a sample image.</p>
                <Link href="/contact?product=restaurant-door-signs" className="inline-flex w-full justify-center button button-green-base rounded-xl px-6 py-4 text-center font-black text-white">SEND YOUR PROJECT BRIEF</Link>
              </div>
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
              <Link href="/products/complete-signage-system" className="hover:text-blue-900">Complete Signage Systems</Link>
              <Link href="/products/architectural-wayfinding-system" className="hover:text-blue-900">Architectural Wayfinding</Link>
              <Link href="/products" className="hover:text-blue-900">All Products</Link>
              <WhatsAppCta label="Ask about this product" message="Hi Aaron, I would like a quote for custom restaurant door signs." className="text-blue-700 hover:text-blue-900" />
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
