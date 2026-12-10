import Image from 'next/image';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { siteConfig } from '@/config/site';

const route = '/case-studies/kiklart-art-district-signage-place-making';
const title = 'Kiklart Art District | Signage and Wayfinding Case Study';
const imageRoot = '/assets/images/projects/qixili-art-district/';

const projectImages = [
  { src: '17-district-landmark-letters.webp', alt: 'Dimensional Kiklart Art District letters beside a landscaped water feature', caption: 'Dimensional landmark lettering gives visitors a clear place to stop and take photographs.' },
  { src: '01-gateway-installation.webp', alt: 'Sculptural entrance installation with colourful foliage at Kiklart Art District', caption: 'A sculptural entrance feature establishes the district’s playful, European-inspired character.' },
  { src: '04-information-sign.webp', alt: 'Freestanding information sign set among planting at Kiklart Art District', caption: 'Freestanding information signage sits within the landscape rather than appearing as an isolated object.' },
  { src: '15-decorative-wayfinding.webp', alt: 'Ornamental freestanding wayfinding sign among landscaped features', caption: 'Ornamental detailing helps the information signs belong to the district’s visual language.' },
  { src: '08-vintage-food-carts.webp', alt: 'Row of colourful vintage-inspired food carts in the arts district', caption: 'Themed food carts add activity and a recognisable visitor destination along the street.' },
  { src: '06-themed-tram.webp', alt: 'Vintage-inspired tram-shaped food kiosk in the district', caption: 'A tram-inspired kiosk turns a service point into part of the visitor experience.' },
  { src: '13-shopfront-signage.webp', alt: 'Decorative shopfront sign integrated with a themed retail facade', caption: 'Shopfront identity is integrated with lighting and facade details.' },
  { src: '14-pet-friendly-installation.webp', alt: 'Interactive pet-friendly installation in the landscaped district', caption: 'Visitor installations support family visits and a pet-friendly atmosphere.' },
  { src: '16-shell-sculpture.webp', alt: 'Large and small shell sculptures beside a reflecting pool', caption: 'Oversized shell forms create a distinctive photo point beside the water.' },
  { src: '18-art-installation-tree.webp', alt: 'Sculptural tree installation with colourful decorative elements', caption: 'Sculptural planting adds colour and a sense of discovery along the route.' },
];

const imageGroups = [
  { heading: 'A recognisable entrance and district identity', text: 'Dimensional landmark lettering and a sculptural entrance feature establish the district identity and create a visitor photo point.', images: projectImages.slice(1, 2) },
  { heading: 'Wayfinding that belongs to the streetscape', text: 'Freestanding information and ornamental boards bring practical direction into the same visual language as the European-inspired streetscape.', images: projectImages.slice(2, 4) },
  { heading: 'Themed metalwork brings activity to the street', text: 'Vintage-inspired food carts and a tram-shaped kiosk act as retail points as well as visitor attractions, bringing custom metal forms and decorative details into the streetscape.', images: projectImages.slice(4, 6) },
  { heading: 'Storefront details carry the character through', text: 'Decorative shopfront lettering links individual tenants with the wider district identity.', images: projectImages.slice(6, 7) },
  { heading: 'Installations create places to pause and explore', text: 'Oversized shell sculptures, themed displays and pet-friendly interactive features give visitors places to stop, look around and take photographs.', images: projectImages.slice(7) },
];

export default function KiklartArtDistrictCaseStudy() {
  const url = `${siteConfig.url}${route}`;
  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description: 'Cultural district signage and custom wayfinding for Kiklart Art District in Dalian, coordinated with metal lettering, themed food carts and visitor installations.',
    url,
    mainEntityOfPage: url,
    inLanguage: 'en',
    author: { '@type': 'Organization', name: 'Dalian Zhiyudao Signage & Tech. Co., Ltd.' },
    publisher: { '@type': 'Organization', name: 'Dalian Zhiyudao Signage & Tech. Co., Ltd.', url: siteConfig.url },
    articleSection: 'Case Studies',
    image: projectImages.map((image) => `${siteConfig.url}${imageRoot}${image.src}`),
  };
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.url },
      { '@type': 'ListItem', position: 2, name: 'Case Studies', item: `${siteConfig.url}/projects` },
      { '@type': 'ListItem', position: 3, name: 'Kiklart Art District', item: url },
    ],
  };

  return (
      <main id="main" className="min-h-screen bg-slate-100 pt-16 pb-32">
      <JsonLd data={articleJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      <article className="container">
        <header className="mb-10 rounded-[2rem] bg-slate-950 px-6 py-10 text-white sm:px-10 lg:px-14 lg:py-14">
          <p className="mb-4 text-xs font-black uppercase tracking-[0.25em] text-blue-300">Cultural and retail district · Dalian, China</p>
          <h1 className="mb-4 max-w-5xl text-3xl font-black uppercase tracking-tight sm:text-5xl">Kiklart Art District signage and wayfinding</h1>
          <p className="max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">Landmark signage, custom wayfinding and themed metalwork for a cultural district in Dalian.</p>
          <div className="mt-5 flex flex-wrap gap-2 text-xs font-bold text-slate-200 sm:gap-3 sm:text-sm">
            <span className="rounded-full border border-slate-700 px-4 py-2">Signage and wayfinding</span>
            <span className="rounded-full border border-slate-700 px-4 py-2">Custom metalwork</span>
            <span className="rounded-full border border-slate-700 px-4 py-2">Themed installations</span>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-5">
            <Link href="/contact?product=place-making-signage" className="button button-green-base rounded-xl px-6 py-4 text-sm">Discuss a Similar Project</Link>
            <a href="#project-at-a-glance" className="text-sm font-bold text-blue-200 underline underline-offset-4">Review the project scope</a>
          </div>
        </header>

        <section id="project-at-a-glance" className="mb-12 scroll-mt-28 grid gap-6 lg:grid-cols-[1.1fr_.9fr]">
          <figure className="relative min-h-[320px] overflow-hidden rounded-3xl bg-slate-200 sm:min-h-[480px]">
            <Image src={`${imageRoot}17-district-landmark-letters.webp`} alt="Kiklart Art District landmark letters beside the landscaped entrance" fill priority sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 to-transparent px-6 pb-5 pt-16 text-sm font-medium text-white">Landmark lettering anchors the district identity at a visitor photo point.</figcaption>
          </figure>
          <div className="rounded-3xl border border-slate-200 bg-white p-7 sm:p-9">
            <p className="mb-3 text-xs font-black uppercase tracking-[0.2em] text-blue-700">Project at a glance</p>
            <dl className="space-y-5">
              {[
                ['Location', 'Dalian, Liaoning, China'],
                ['Project type', 'Cultural, leisure and retail district'],
                ['Coordinated scope', 'Landmark identity, wayfinding, shopfront elements, themed food carts and visitor installations'],
                ['Design direction', 'European-inspired streetscape with playful, nostalgic details'],
              ].map(([label, value]) => <div key={label}><dt className="mb-1 text-sm text-slate-500">{label}</dt><dd className="font-bold leading-relaxed text-slate-900">{value}</dd></div>)}
            </dl>
            <p className="mt-6 border-t border-slate-100 pt-5 text-sm leading-relaxed text-slate-500">Individual sign types, finishes and installations respond to their location and function, while a shared visual direction connects the visitor journey.</p>
          </div>
        </section>

        <section className="mb-12 rounded-3xl bg-white p-7 sm:p-10">
          <h2 className="mb-4 text-2xl font-black uppercase tracking-tight">A destination built around discovery</h2>
          <p className="max-w-4xl leading-relaxed text-slate-600">Kiklart Art District is a cultural and retail destination on a pedestrian street in Dalian’s Jinpu New Area. The documented project elements include entrance identity, wayfinding, themed food carts, shopfront lettering and outdoor installations for a family and pet-friendly visitor environment.</p>
        </section>

        {imageGroups.map((group, index) => (
          <section key={group.heading} className="mb-12 rounded-3xl border border-slate-200 bg-white p-6 sm:p-9">
            <div className="mb-7 max-w-4xl">
              <p className="mb-2 text-xs font-black uppercase tracking-[0.2em] text-blue-700">District element {String(index + 1).padStart(2, '0')}</p>
              <h2 className="mb-3 text-2xl font-black uppercase tracking-tight sm:text-3xl">{group.heading}</h2>
              <p className="leading-relaxed text-slate-600">{group.text}</p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {group.images.map((image) => (
                <figure key={image.src} className="overflow-hidden rounded-2xl border border-slate-100 bg-slate-50">
                  <div className="relative aspect-[4/3]">
                    <Image src={`${imageRoot}${image.src}`} alt={image.alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                  </div>
                  <figcaption className="p-4 text-sm leading-relaxed text-slate-600">{image.caption}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        ))}

        <section className="mb-12 rounded-3xl bg-blue-50 p-7 sm:p-10">
          <h2 className="mb-4 text-2xl font-black uppercase tracking-tight">One visual language, different roles</h2>
          <div className="grid gap-5 md:grid-cols-3">
            {[
              ['Keep the identity recognisable', 'Repeat key colours, lettering character and decorative cues across the arrival point, wayfinding and tenant frontages.'],
              ['Design for use as well as photographs', 'Make information readable along the route, and give installations enough presence to invite visitors to stop and explore.'],
              ['Coordinate details before fabrication', 'Resolve dimensions, metal forms, lighting, finishes, access and site interfaces as related parts of the same environment.'],
            ].map(([heading, text]) => <div key={heading} className="rounded-2xl bg-white p-5"><h3 className="mb-2 font-black text-slate-950">{heading}</h3><p className="text-sm leading-relaxed text-slate-600">{text}</p></div>)}
          </div>
        </section>

        <section className="mb-12 rounded-3xl border border-slate-200 bg-white p-7 sm:p-9">
          <h2 className="mb-4 text-2xl font-black uppercase tracking-tight">Related signage capabilities</h2>
          <p className="mb-6 max-w-3xl leading-relaxed text-slate-600">Explore the sign types that can support a coordinated commercial or cultural district brief.</p>
          <div className="flex flex-wrap gap-x-7 gap-y-3 font-bold">
            <Link href="/products/architectural-wayfinding-system" className="text-blue-700 underline underline-offset-4">Architectural wayfinding systems</Link>
            <Link href="/products/metal-acrylic-logo-sign" className="text-blue-700 underline underline-offset-4">Custom metal and acrylic lettering</Link>
            <Link href="/products/3d-signs" className="text-blue-700 underline underline-offset-4">Dimensional 3D signs</Link>
          </div>
        </section>

        <section className="rounded-3xl bg-slate-950 p-8 text-white sm:p-10">
          <p className="mb-3 text-xs font-black uppercase tracking-[0.2em] text-blue-300">Planning a cultural or retail destination?</p>
          <h2 className="mb-4 text-3xl font-black uppercase tracking-tight">Coordinate signs, metalwork and themed installations</h2>
          <p className="mb-7 max-w-3xl leading-relaxed text-slate-300">Share your site plan, design direction, sign schedule, reference images and delivery location. We can review the items that need a coordinated design and production scope.</p>
          <div className="flex flex-wrap gap-4">
            <Link href="/contact?product=place-making-signage" className="button button-green-base rounded-xl px-6 py-4 text-sm">Discuss your project</Link>
            <Link href="/products/architectural-wayfinding-system" className="self-center text-blue-300 underline underline-offset-4">Explore architectural wayfinding</Link>
            <Link href="/projects" className="self-center text-blue-300 underline underline-offset-4">View all case studies</Link>
          </div>
        </section>
      </article>
    </main>
  );
}
