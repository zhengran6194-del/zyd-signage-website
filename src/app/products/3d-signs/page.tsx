import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { buildPageMetadata } from '@/config/site';

const pageTitle = 'Custom 3D Signs Manufacturer | Dimensional Letters & Logos';
const pageDescription =
  'Compare custom 3D sign options for commercial projects: front-lit channel letters, halo-lit metal letters, and dimensional acrylic or metal logo panels, made to project drawings by ZYD in Dalian, China.';

export const metadata: Metadata = buildPageMetadata({
  title: pageTitle,
  description: pageDescription,
  path: '/products/3d-signs',
  image: {
    path: '/assets/images/channel-letters-custom-logo-workshop.jpg',
    width: 1440,
    height: 1080,
    alt: 'Custom dimensional letters being checked on a sign fabrication workshop bench',
  },
});

const signTypes = [
  {
    title: 'Front-lit channel letters',
    fit: 'Use when the letter faces need to stay bright and easy to read after dark.',
    build: 'Formed dimensional letters with illuminated faces and LED modules.',
    href: '/products/custom-channel-letters',
    link: 'Explore front-lit letters',
  },
  {
    title: 'Halo-lit metal letters',
    fit: 'Use when a more restrained look is wanted and the wall can carry the glow.',
    build: 'Dimensional metal letters with rear illumination that washes the mounting surface.',
    href: '/products/custom-halo-lit-letters',
    link: 'Explore halo-lit letters',
  },
  {
    title: 'Metal and acrylic logo panels',
    fit: 'Use for reception walls, branded interiors, plaques, and logo compositions.',
    build: 'Project-specific raised or layered logo elements in metal and acrylic.',
    href: '/products/metal-acrylic-logo-sign',
    link: 'Explore logo panels',
  },
];

const faqs = [
  {
    question: 'What is a 3D sign?',
    answer:
      'A 3D sign uses raised, fabricated letters, logos, or panels to create visible depth from the mounting surface. It can be illuminated or non-illuminated, depending on the location, viewing distance, and desired appearance.',
  },
  {
    question: 'Can a custom 3D sign include a logo as well as letters?',
    answer:
      'Yes. A custom 3D sign can combine raised letters, a dimensional logo and separate panel elements. The artwork, overall size, material, finish, lighting direction and mounting surface determine how those parts are fabricated and assembled. Share the vector artwork and a site photo so the factory can review the full composition.',
  },
  {
    question: 'Which 3D sign is right for a storefront or reception wall?',
    answer:
      'For bright, readable storefront lettering, compare front-lit channel letters. For a softer wall glow, compare halo-lit metal letters. For a reception logo or plaque composition, compare metal and acrylic logo panels. The wall, viewing distance, lighting conditions, and artwork help determine the construction.',
  },
  {
    question: 'What information is needed for a 3D sign quotation?',
    answer:
      'Send vector artwork or a clear logo file, overall dimensions or letter height, quantity, preferred material and finish, illumination direction if required, mounting-surface photos, and the destination country. ZYD can review the project scope against those details.',
  },
  {
    question: 'What are the minimum order and typical production lead time?',
    answer:
      'The minimum order is 1 set. Typical production lead time is 7–15 days after the project specifications and drawings are approved; the confirmed schedule depends on scope and quantity.',
  },
];

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollectionPage',
      '@id': 'https://www.zydsign.com/products/3d-signs#webpage',
      url: 'https://www.zydsign.com/products/3d-signs',
      name: pageTitle,
      description: pageDescription,
      isPartOf: { '@id': 'https://www.zydsign.com/#website' },
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: signTypes.map((sign, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: sign.title,
          url: `https://www.zydsign.com${sign.href}`,
        })),
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.zydsign.com/' },
        { '@type': 'ListItem', position: 2, name: 'Products', item: 'https://www.zydsign.com/products' },
        { '@type': 'ListItem', position: 3, name: 'Custom 3D Signs', item: 'https://www.zydsign.com/products/3d-signs' },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    },
  ],
};

export default function Custom3DSignsPage() {
  return (
    <>
      <JsonLd data={structuredData} />
      <main id="main" className="bg-white text-slate-900">
        <section className="bg-slate-950 text-white">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-2 md:items-center md:px-10 md:py-24">
            <div>
              <p className="mb-4 text-xs font-black uppercase tracking-[0.24em] text-blue-400">Dimensional signage · Factory direct</p>
              <h1 className="mb-6 text-4xl font-black uppercase leading-tight tracking-tight md:text-5xl">Custom 3D Signs and Dimensional Logos for Commercial Projects</h1>
              <p className="mb-6 max-w-2xl text-lg leading-relaxed text-slate-300">
                Custom 3D signs add depth with raised letters, logos or panels. For commercial buildings, storefronts and reception walls, choose front-lit channel letters, halo-lit metal letters, or non-illuminated acrylic and metal logo panels according to the site and viewing conditions.
              </p>
              <p className="mb-8 max-w-2xl leading-relaxed text-slate-300">
                ZYD manufactures project-specific signage in Dalian, China. Compare the three common constructions below, then send artwork, dimensions, quantity, finish direction, and site photos for a scope review.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/contact?product=3d-signs" className="button button-green-base rounded-md px-7 py-4 text-center font-black text-white">REQUEST A 3D SIGN QUOTE</Link>
                <Link href="#compare-sign-types" className="rounded-md border border-slate-500 px-7 py-4 text-center font-bold text-white hover:border-blue-400">COMPARE SIGN TYPES</Link>
              </div>
              <p className="mt-6 text-xs font-bold uppercase tracking-widest text-slate-400">MOQ: 1 set <span className="px-2 text-blue-400">·</span> Typical production: 7–15 days after approval</p>
            </div>
            <figure className="overflow-hidden rounded-3xl border border-white/10 bg-slate-900">
              <Image
                src="/assets/images/channel-letters-custom-logo-workshop.jpg"
                alt="Custom dimensional letters being checked on a sign fabrication workshop bench"
                width={1440}
                height={1080}
                priority
                sizes="(min-width: 768px) 50vw, 100vw"
                className="h-full max-h-[560px] w-full object-cover"
              />
              <figcaption className="px-5 py-3 text-sm text-slate-300">Workshop photograph · dimensional lettering during fabrication</figcaption>
            </figure>
          </div>
        </section>

        <section id="compare-sign-types" className="scroll-mt-24 px-6 py-16 md:px-10 md:py-20">
          <div className="mx-auto max-w-7xl">
            <p className="mb-3 text-xs font-black uppercase tracking-[0.22em] text-blue-700">Choose by lighting and application</p>
            <h2 className="mb-5 text-3xl font-black tracking-tight md:text-4xl">Which custom 3D sign construction fits your project?</h2>
            <p className="mb-10 max-w-3xl leading-relaxed text-slate-600">Start with the viewing conditions and the surface where the sign will be mounted. These options cover the main dimensional letter and logo routes; each page shows its construction and project details.</p>
            <div className="grid gap-6 md:grid-cols-3">
              {signTypes.map((sign) => (
                <article key={sign.title} className="flex flex-col rounded-2xl border border-slate-200 bg-slate-50 p-7 shadow-sm">
                  <h3 className="mb-4 text-xl font-black">{sign.title}</h3>
                  <p className="mb-3 leading-relaxed text-slate-700"><strong>Best fit:</strong> {sign.fit}</p>
                  <p className="mb-7 leading-relaxed text-slate-600"><strong>Construction:</strong> {sign.build}</p>
                  <Link href={sign.href} className="mt-auto font-black text-blue-700 underline decoration-blue-300 underline-offset-4 hover:text-blue-900">{sign.link} →</Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-slate-100 px-6 py-16 md:px-10 md:py-20">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
            <div>
              <p className="mb-3 text-xs font-black uppercase tracking-[0.22em] text-blue-700">For project buyers</p>
              <h2 className="mb-5 text-3xl font-black tracking-tight">What to send for a useful quotation</h2>
              <p className="mb-6 leading-relaxed text-slate-600">A few project details let the factory review fabrication, fixing, finish, and packing requirements before confirming the scope.</p>
              <ul className="grid gap-3 text-slate-700 sm:grid-cols-2">
                {['Vector artwork or logo file', 'Overall size or letter height', 'Quantity and project locations', 'Material and finish direction', 'Front-lit, halo-lit, or non-lit', 'Wall or mounting-surface photos', 'Destination country and delivery scope'].map((item) => <li key={item} className="rounded-xl border border-slate-200 bg-white p-4">{item}</li>)}
              </ul>
            </div>
            <div className="rounded-3xl bg-slate-950 p-8 text-white md:p-10">
              <p className="mb-3 text-xs font-black uppercase tracking-[0.22em] text-blue-400">Related buying guides</p>
              <h2 className="mb-6 text-2xl font-black">Compare the details before approving drawings</h2>
              <div className="space-y-5">
                <p className="leading-relaxed text-slate-300">For illuminated letters, read the <Link href="/guides/front-lit-vs-halo-lit-channel-letters" className="font-bold text-white underline decoration-blue-400 underline-offset-4">front-lit vs. halo-lit comparison</Link> and the <Link href="/guides/ordering-channel-letters-from-manufacturer" className="font-bold text-white underline decoration-blue-400 underline-offset-4">manufacturer ordering guide</Link>.</p>
                <p className="leading-relaxed text-slate-300">For brand logos and reception walls, review <Link href="/products/metal-acrylic-logo-sign" className="font-bold text-white underline decoration-blue-400 underline-offset-4">metal and acrylic logo panels</Link>. For a site-wide directional package, see the <Link href="/products/architectural-wayfinding-system" className="font-bold text-white underline decoration-blue-400 underline-offset-4">architectural wayfinding system</Link>.</p>
              </div>
              <Link href="/contact?product=3d-signs" className="button button-green-base mt-8 inline-flex rounded-md px-6 py-4 font-black text-white">SEND PROJECT DETAILS</Link>
            </div>
          </div>
        </section>

        <section className="px-6 py-16 md:px-10 md:py-20">
          <div className="mx-auto max-w-5xl">
            <h2 className="mb-8 text-3xl font-black tracking-tight">Custom 3D sign questions</h2>
            <div className="space-y-5">
              {faqs.map((faq) => <article key={faq.question} className="rounded-2xl border border-slate-200 p-6 md:p-8"><h3 className="mb-3 text-xl font-black">{faq.question}</h3><p className="leading-relaxed text-slate-600">{faq.answer}</p></article>)}
            </div>
            <div className="mt-10 flex flex-wrap items-center justify-between gap-5 rounded-2xl bg-blue-50 p-6 md:p-8">
              <p className="max-w-2xl text-lg font-bold">Have a drawing or a reference photo? Send it with the approximate size and destination for a project review.</p>
              <Link href="/contact?product=3d-signs" className="button button-green-base rounded-md px-7 py-4 text-center font-black text-white">GET A PROJECT QUOTE</Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
