import Image from 'next/image';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import WhatsAppCta from '@/components/WhatsAppCta';

const base = 'https://www.zydsign.com';
const path = '/case-studies/new-chinese-style-restaurant-door-signage';

const photos = {
  entrance: {
    src: '/assets/images/projects/new-chinese-style-door-signage/entrance-plaque.webp',
    alt: 'Tall restaurant entrance plaque with raised black calligraphy, a pale cloud-textured face and a warm metal frame',
  },
  set: {
    src: '/assets/images/projects/new-chinese-style-door-signage/eight-plaque-set.webp',
    alt: 'Eight square restaurant plaques arranged as a coordinated set with calligraphy and solid wood frames',
  },
  depth: {
    src: '/assets/images/projects/new-chinese-style-door-signage/raised-calligraphy-detail.webp',
    alt: 'Close detail showing the raised calligraphy lettering and its cast shadow on the sign face',
  },
  panel: {
    src: '/assets/images/projects/new-chinese-style-door-signage/translucent-cloud-panel.webp',
    alt: 'Warm light revealing the uneven cloud-like texture in a translucent sign panel',
  },
  glow: {
    src: '/assets/images/projects/new-chinese-style-door-signage/concealed-warm-light.webp',
    alt: 'Illuminated square plaque with light concealed inside the wood frame',
  },
  frame: {
    src: '/assets/images/projects/new-chinese-style-door-signage/wood-frame-and-letter-depth.webp',
    alt: 'Low-angle view of the wooden frame and dimensional lettering on a restaurant plaque',
  },
  name: {
    src: '/assets/images/projects/new-chinese-style-door-signage/entrance-name-cutout.webp',
    alt: 'Cut-out KINRO SHUNAN lettering in the lower rail of the entrance sign',
  },
  installed: {
    src: '/assets/images/projects/new-chinese-style-door-signage/plaque-installation.webp',
    alt: 'Coordinated restaurant plaques installed together among greenery',
  },
};

const faqs = [
  {
    question: 'What is included in this restaurant signage set?',
    answer:
      'The set contains one tall entrance plaque and eight square plaques. The entrance piece is unlit and uses daylight; the square plaques have concealed warm lighting in their wooden frames.',
  },
  {
    question: 'How is the lettering made to look dimensional?',
    answer:
      'The main calligraphy is formed as raised lettering and mounted on the panel. Smaller Japanese and English labels remain flat, creating a clear hierarchy through depth and shadow.',
  },
  {
    question: 'Can the sign materials and dimensions be specified for another project?',
    answer:
      'Yes. Panel material, frame species and finish, lighting, dimensions, mounting and electrical requirements should be confirmed against the design drawings and installation conditions before production. Share the drawings or site photos for a project-specific review.',
  },
];

function Photo({
  photo,
  className = 'aspect-[4/3]',
  priority = false,
}: {
  photo: (typeof photos)[keyof typeof photos];
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={photo.src}
      alt={photo.alt}
      fill
      priority={priority}
      sizes="(min-width: 1024px) 58vw, 100vw"
      className="object-cover"
    />
  );
}

export default function RestaurantDoorSignageCaseStudy() {
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: base },
      { '@type': 'ListItem', position: 2, name: 'Case Studies', item: `${base}/projects` },
      { '@type': 'ListItem', position: 3, name: 'Restaurant Door Signage', item: `${base}${path}` },
    ],
  };
  const article = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'New Chinese-Style Restaurant Door Signs: Light and Lettering in Balance',
    description:
      'A nine-piece hospitality signage project combining raised calligraphy, translucent cloud-pattern panels, solid wood frames and concealed warm lighting.',
    url: `${base}${path}`,
    mainEntityOfPage: `${base}${path}`,
    author: { '@type': 'Organization', name: 'ZYD Signage Editorial Team' },
    datePublished: '2026-12-10',
    dateModified: '2026-12-10',
    image: Object.values(photos).map((photo) => `${base}${photo.src}`),
    articleSection: 'Hospitality Signage Case Studies',
    publisher: {
      '@type': 'Organization',
      name: 'Dalian Zhiyudao Signage & Tech. Co., Ltd.',
      url: base,
    },
  };
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };

  return (
    <main id="main" className="min-h-screen bg-slate-100 pb-28 pt-28 sm:pt-32">
      <JsonLd data={breadcrumb} />
      <JsonLd data={article} />
      <JsonLd data={faqSchema} />
      <article className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        <header className="mb-8 overflow-hidden rounded-[2.5rem] bg-slate-950 text-white shadow-xl lg:rounded-[3rem]">
          <div className="grid lg:grid-cols-[1fr_0.92fr]">
            <div className="flex flex-col justify-center px-7 py-10 sm:px-12 lg:px-16 lg:py-16">
              <p className="mb-5 text-xs font-black uppercase tracking-[0.28em] text-emerald-300">
                Hospitality &bull; Restaurant Signage Case Study
              </p>
              <h1 className="mb-6 text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
                New Chinese-Style Door Signs: Light and Lettering in Balance
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Nine signs for a Japanese restaurant: one daylight-lit entrance plaque and eight
                illuminated panels pairing sculpted calligraphy with a quiet, warm glow.
              </p>
              <div className="mt-8 flex flex-wrap gap-x-3 gap-y-2 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-300 sm:text-xs">
                <span>Restaurant &amp; Hospitality</span><span className="text-emerald-300">/</span>
                <span>9 Custom Signs</span><span className="text-emerald-300">/</span>
                <span>Raised Lettering</span>
              </div>
            </div>
            <figure className="relative min-h-[22rem] bg-slate-800 lg:min-h-[34rem]">
              <Photo photo={photos.entrance} className="absolute inset-0" priority />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 to-transparent px-6 pb-5 pt-14 text-sm text-white sm:px-8">
                A vertical entrance plaque designed to work with natural daylight.
              </figcaption>
            </figure>
          </div>
        </header>

        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-10">
          <div className="min-w-0 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-10 lg:rounded-[2.5rem] lg:p-14">
            <p className="mb-10 text-lg font-medium leading-relaxed text-slate-700 sm:text-xl">
              This restaurant sign package is built around one deliberate contrast: raised black
              calligraphy catches daylight and casts a physical shadow, while concealed warm LEDs
              bring out the cloud-like texture in the eight translucent square panels. The signs
              share one visual language without looking like identical labels.
            </p>

            <section className="mb-12">
              <h2 className="mb-5 text-2xl font-black uppercase tracking-tight text-slate-900 sm:text-3xl">Project at a glance</h2>
              <dl className="divide-y divide-slate-200 border-y border-slate-200">
                {[
                  ['Project', 'Custom door and feature signage for a Japanese restaurant'],
                  ['Package', 'One vertical entrance plaque and eight square plaques'],
                  ['Lettering', 'Raised calligraphy with flat Japanese and English labels'],
                  ['Lighting', 'Natural daylight at the entrance; concealed warm lighting in the square signs'],
                  ['Materials shown', 'Translucent sign panels and solid wood frames; final specifications are project-dependent'],
                ].map(([label, value]) => (
                  <div key={label} className="grid gap-1 py-4 sm:grid-cols-[170px_minmax(0,1fr)] sm:gap-6">
                    <dt className="text-xs font-black uppercase tracking-[0.17em] text-slate-500">{label}</dt>
                    <dd className="font-medium leading-relaxed text-slate-700">{value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section className="mb-14">
              <h2 className="mb-4 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">One entrance sign, shaped by daylight</h2>
              <p className="mb-4 leading-relaxed text-slate-600">
                The tall plaque marks the restaurant entrance. Four large calligraphic characters
                sit in a vertical line on a pale, cloud-textured panel. Smaller Japanese lettering
                is kept flat and discreet, leaving the main name to carry the visual weight.
              </p>
              <p className="mb-7 leading-relaxed text-slate-600">
                No lighting is built into this piece. As daylight moves across the face, the raised
                strokes cast their own shadows. A cut-out English name in the lower rail completes
                the composition.
              </p>
              <figure>
                <div className="relative mx-auto aspect-[5/2] max-w-3xl overflow-hidden rounded-3xl bg-slate-100">
                  <Photo photo={photos.name} />
                </div>
                <figcaption className="mt-3 text-sm leading-relaxed text-slate-500">The KINRO SHUNAN name is cut through the lower rail, with angled details visible behind the lettering.</figcaption>
              </figure>
            </section>

            <section className="mb-14">
              <h2 className="mb-4 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">Eight plaques, one consistent frame</h2>
              <p className="mb-7 leading-relaxed text-slate-600">
                The square plaques form two groups: the four seasons and the four plants plum,
                orchid, bamboo and chrysanthemum. Each carries one calligraphic character with a
                smaller English label. Matching dimensions, wood frames and lettering treatment
                hold the set together; the character and cloud pattern give each plaque its own identity.
              </p>
              <figure>
                <div className="relative aspect-[6/5] overflow-hidden rounded-3xl bg-slate-100 sm:aspect-[4/3]">
                  <Photo photo={photos.set} className="absolute inset-0" />
                </div>
                <figcaption className="mt-3 text-sm text-slate-500">The individual plaques read as one family when displayed together.</figcaption>
              </figure>
            </section>

            <section className="mb-14">
              <h2 className="mb-4 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">Give the main lettering real depth</h2>
              <p className="mb-7 leading-relaxed text-slate-600">
                The calligraphy is made as raised lettering with visible sides and softened edges.
                The Japanese and English text stays on the panel surface. This difference in depth
                creates hierarchy without making every line compete in size. Side light reveals
                the edges and the shadow of each stroke.
              </p>
              <div className="grid gap-5 sm:grid-cols-2">
                {[photos.depth, photos.frame].map((photo) => (
                  <figure key={photo.src}>
                    <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-slate-100 sm:aspect-[3/4]">
                      <Photo photo={photo} className="absolute inset-0" />
                    </div>
                    <figcaption className="mt-3 text-sm leading-relaxed text-slate-500">{photo.alt}</figcaption>
                  </figure>
                ))}
              </div>
            </section>

            <section className="mb-14">
              <h2 className="mb-4 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">Conceal the light source; keep the glow soft</h2>
              <p className="mb-7 leading-relaxed text-slate-600">
                Each square plaque holds lighting inside a groove on the inner edge of its solid
                wood frame. Light enters through the panel edge, keeping the LEDs out of direct
                view. The translucent cloud texture diffuses the warm illumination across the face,
                while the opaque black calligraphy stays crisp and dark.
              </p>
              <div className="grid gap-5 sm:grid-cols-2">
                {[photos.panel, photos.glow].map((photo) => (
                  <figure key={photo.src}>
                    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-100">
                      <Photo photo={photo} className="absolute inset-0" />
                    </div>
                    <figcaption className="mt-3 text-sm leading-relaxed text-slate-500">{photo.alt}</figcaption>
                  </figure>
                ))}
              </div>
            </section>

            <section className="mb-14">
              <h2 className="mb-4 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">Plan the full sign set as one system</h2>
              <p className="mb-7 leading-relaxed text-slate-600">
                Nine separate signs can still feel coordinated when the lettering, proportions,
                frame details and lighting logic are decided together. Here, the entrance plaque
                stays unlit and relies on daylight; the square plaques use concealed light to reveal
                their textured faces. Each piece is considered for its position and role in the restaurant.
              </p>
              <figure>
                <div className="relative mx-auto aspect-[3/4] max-w-xl overflow-hidden rounded-3xl bg-slate-100">
                  <Photo photo={photos.installed} className="absolute inset-0" />
                </div>
                <figcaption className="mt-3 text-sm text-slate-500">The related plaques share a format while carrying different characters and surface patterns.</figcaption>
              </figure>
            </section>

            <section className="mb-12 rounded-3xl bg-slate-50 p-6 sm:p-8">
              <h2 className="mb-4 text-2xl font-black tracking-tight text-slate-900">What to prepare for a restaurant sign quotation</h2>
              <p className="mb-4 leading-relaxed text-slate-600">For a comparable project, send the sign schedule or concept drawings along with:</p>
              <ul className="list-disc space-y-2 pl-5 leading-relaxed text-slate-600">
                <li>Sign locations, quantities and approximate dimensions</li>
                <li>Artwork, scripts and translations for each sign face</li>
                <li>Preferred panel, frame, finish and lighting appearance</li>
                <li>Wall condition, mounting approach and any wiring constraints</li>
                <li>Destination city and required delivery terms</li>
              </ul>
            </section>

            <section className="mb-4 border-t border-slate-200 pt-9">
              <h2 className="mb-6 text-2xl font-black tracking-tight text-slate-900">Frequently asked questions</h2>
              <div className="space-y-6">
                {faqs.map((faq) => (
                  <div key={faq.question}>
                    <h3 className="mb-2 text-lg font-black text-slate-800">{faq.question}</h3>
                    <p className="leading-relaxed text-slate-600">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>

            <div className="mt-10 flex flex-wrap gap-x-5 gap-y-3 border-t border-slate-200 pt-7 text-sm font-bold text-blue-700">
              <Link href="/products/complete-signage-system" className="hover:text-blue-900">Complete Signage Systems</Link>
              <Link href="/products/architectural-wayfinding-system" className="hover:text-blue-900">Architectural Wayfinding</Link>
              <Link href="/projects" className="hover:text-blue-900">All Case Studies</Link>
              <WhatsAppCta label="Ask about restaurant signage" message="Hi Aaron, I am planning restaurant signage and would like to discuss a project similar to the new Chinese-style door sign case study." className="text-blue-700 hover:text-blue-900" />
            </div>
          </div>

          <aside className="space-y-5 lg:sticky lg:top-28">
            <div className="rounded-[2rem] bg-slate-950 p-8 text-white">
              <p className="mb-4 text-xs font-black uppercase tracking-[0.24em] text-emerald-300">Planning hospitality signage?</p>
              <h2 className="mb-4 text-2xl font-black tracking-tight">Share your drawings or site photos</h2>
              <p className="mb-6 leading-relaxed text-slate-300">Tell us the venue, sign locations, quantity and preferred finish. We can review the brief and discuss a suitable production and delivery scope.</p>
              <Link href="/contact" className="inline-flex rounded-full button-green-base px-6 py-4 text-sm font-black text-white">DISCUSS YOUR PROJECT</Link>
            </div>
            <div className="rounded-[2rem] border border-slate-200 bg-white p-8">
              <p className="mb-3 text-xs font-black uppercase tracking-[0.22em] text-slate-500">ZYD Signage</p>
              <p className="font-semibold leading-relaxed text-slate-800">Factory-direct signage manufacture in Dalian, China</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">Hospitality, architectural and wayfinding signage. Materials, dimensions and lighting are confirmed for each project.</p>
            </div>
          </aside>
        </div>
      </article>
    </main>
  );
}
