'use client';
import React, { useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import JsonLd from '@/components/JsonLd';
import { siteConfig } from '@/config/site';

type CaseStudy = {
  title: string;
  tag: string;
  desc: string;
  img: string;
  /** Only set once a detail page exists for the project. */
  href?: string;
};

// Append new case studies here by default; only an explicitly requested position
// should place one elsewhere in the list.
const caseStudies: CaseStudy[] = [
  { title: 'THE SETAI SEA OF GALILEE', tag: 'Hospitality', desc: 'Signage and wayfinding for a luxury lakeside resort in Israel, overlooking the Sea of Galilee.', img: 'the-setai-sea-of-galilee.jpg' },
  { title: 'ZIMBABWE NATIONAL SPORTS STADIUM', tag: 'Stadium', desc: 'Architectural signage and visitor wayfinding for a landmark sports stadium in Zimbabwe, Africa.', img: 'zimbabwe-national-sports-stadium.jpg' },
  { title: 'AFREXIMBANK AFRICA TRADE CENTRE', tag: 'Commercial', desc: 'Wayfinding and architectural signage for a landmark trade centre in Harare, Zimbabwe.', img: 'afreximbank-africa-trade-centre.jpg' },
  { title: 'TEL HAZOR NATIONAL PARK', tag: 'Heritage', desc: 'Wayfinding and interpretive signage for an archaeological national park in Israel.', img: 'tel-hazor-national-park.jpg' },
  { title: 'SHELL FUEL STATION PYLON SIGN', tag: 'Fuel Station', desc: 'Pylon signage for a Shell fuel station in Calgary, Alberta, Canada.', img: 'shell-fuel-station-pylon.jpg' },
  { title: 'XIZHONG ISLAND SITE', tag: 'Site Signage', desc: 'Site identification and signage for the Xizhong Island facility in Dalian, Liaoning, China.', img: 'xizhong-island-site.jpg' },
  { title: 'HENGLI INDUSTRIAL PARK MONUMENT', tag: 'Monument', desc: 'Landmark monument signage for Hengli Industrial Park in Dalian, China, delivered for the Davos period.', img: 'hengli-monument.jpg' },
  { title: 'WATER FASHION PLAZA WAYFINDING', tag: 'Retail', desc: 'Wayfinding and architectural signage for a commercial complex in Dalian, China, from the outdoor pylon sign through to the interior floor directories.', img: 'projects/dalian-water-plaza-facade-letters.jpg', href: '/case-studies/dalian-water-plaza-wayfinding-signage' },
  { title: 'HENGLI INDUSTRIAL PARK WAYFINDING', tag: 'Industrial Park', desc: 'A coordinated wayfinding and signage system connecting the gateway, roads, buildings, production zones and functional spaces.', img: 'projects/hengli-industrial-park-entrance-image-wall.jpg', href: '/case-studies/hengli-industrial-park-wayfinding-signage' },
  { title: 'PAVILION DALIAN | FESTIVE INSTALLATIONS DRIVING FOOTFALL', tag: 'Retail', desc: 'Christmas and Lunar New Year atrium installations for a multi-level shopping centre in Dalian, China, built as suspended and floor elements across a tall voided atrium.', img: 'projects/pavilion-dalian-atrium-multi-level-overview.webp', href: '/case-studies/pavilion-dalian-mall-festive-installations' },
  { title: 'DONGGUAN STREET | HERITAGE SIGNAGE AND THEMED INSTALLATIONS', tag: 'Heritage', desc: 'A wayfinding system and a themed installation programme for the renewal of a hundred-year-old street in Dalian, China, from bilingual directory boards to floral, balloon and cultural displays along the heritage frontages.', img: 'projects/dongguan-street-giant-gold-bow-installation.jpg', href: '/case-studies/dongguan-street-dalian-heritage-renewal' },
  { title: 'MULTI-BRAND DEALERSHIP PYLON | DRAWING AND PRODUCTION', tag: 'Pylon Production', desc: 'A dimensioned multi-brand directory pylon shown in unlit and illuminated workshop views, with the design, packing and delivery scope explained.', img: 'pylon-dealership-lighting-check.jpg', href: '/case-studies/multi-brand-dealership-pylon-sign' },
  { title: 'KIKLART ART DISTRICT | SIGNAGE AND PLACE-MAKING', tag: 'Cultural & Retail', desc: 'A coordinated visual environment for a Dalian arts district, bringing landmark signage, wayfinding, themed food carts, metal lettering and visitor installations into one walkable destination.', img: 'projects/qixili-art-district/17-district-landmark-letters.webp', href: '/case-studies/kiklart-art-district-signage-place-making' },
];

const CARD_CLASS =
  'reveal relative flex flex-col bg-slate-50 rounded-[2rem] overflow-hidden border border-slate-100 group hover:shadow-2xl transition-all';

export default function ProjectsPage() {
  const url = `${siteConfig.url}/projects`;
  const caseStudyItems = caseStudies
    .filter((project): project is CaseStudy & { href: string } => Boolean(project.href))
    .map((project, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: project.title,
      url: `${siteConfig.url}${project.href}`,
    }));
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.url },
          { '@type': 'ListItem', position: 2, name: 'Case Studies', item: url },
        ],
      },
      {
        '@type': 'CollectionPage',
        name: 'Case Studies',
        description: 'Explore ZYD signage case studies across wayfinding, healthcare, illuminated branding, and landscape projects.',
        url,
        mainEntity: { '@id': `${url}#case-studies` },
      },
      {
        '@id': `${url}#case-studies`,
        '@type': 'ItemList',
        name: 'ZYD Signage case studies with detail pages',
        itemListElement: caseStudyItems,
      },
    ],
  };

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

  return (
    <>
      <JsonLd data={structuredData} />
      <main className="bg-slate-100 min-h-screen pt-32 pb-40">
        <div className="w-full max-w-[110rem] px-4 sm:px-6 lg:px-10 mx-auto">
          <h1 className="text-7xl font-black uppercase tracking-tighter mb-12">Case Studies</h1>

          <section className="mb-20 max-w-4xl">
            <h2 className="text-3xl font-black uppercase tracking-tight mb-5">Where the signage work has been delivered</h2>
            <p className="text-slate-600 leading-relaxed font-medium mb-5">
              The case studies published here cover commercial complexes, industrial parks and retail sites. The factory work is broader than the projects that can be shown: medical care signage for hospitals, clinics and other healthcare facilities is produced alongside landscape and site furniture — benches, planters, waste bins and other coordinated outdoor elements — for public and private developments.
            </p>
            <p className="text-slate-600 leading-relaxed font-medium">
              A project page is published once the client release allows the photographs and the scope to be shown, so medical and landscape projects are described here as coverage rather than named individually. The work itself follows the same route as the projects below: the sign types are planned together, the material and finish are settled against the site, and the delivery scope is confirmed before production.
            </p>
          </section>

          <section className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-20">
            <div className="reveal">
              <h2 className="text-2xl font-black uppercase tracking-tight mb-4">What these projects have in common</h2>
              <p className="text-slate-600 leading-relaxed font-medium">
                Each case study describes a signage system rather than a single sign: a commercial complex that needed exterior identification through to interior floor directories, an industrial park that needed gateways, road and building identification coordinated across one large site, and a shopping centre that needed festive atrium installations built, lit and installed overnight. The pattern they share is that the sign types were planned together before anything was fabricated.
              </p>
            </div>
            <div className="reveal">
              <h2 className="text-2xl font-black uppercase tracking-tight mb-4">What a case study lets you check</h2>
              <p className="text-slate-600 leading-relaxed font-medium">
                Read one as a checklist of scope: the site type and its constraints, the sign types that were coordinated, the material and finish direction, the structural and installation conditions, the delivery arrangement, and who was responsible for each stage. If a comparable situation appears in your own brief, it tells you which questions to settle before requesting a quotation.
              </p>
            </div>
            <div className="reveal">
              <h2 className="text-2xl font-black uppercase tracking-tight mb-4">How to use them in a brief</h2>
              <p className="text-slate-600 leading-relaxed font-medium">
                A case study is evidence of scope, not a specification to copy, because dimensions, materials and finishes are settled per project. Point to the closest comparable situation in your inquiry and it becomes a shortcut to the right questions. The{' '}
                <Link href="/guides/how-to-choose-the-right-sign-for-your-business" className="font-black text-blue-700 underline decoration-blue-300 underline-offset-4 hover:text-blue-900">guide to choosing the right sign</Link>{' '}
                covers the rest of the decision, and the{' '}
                <Link href="/contact" className="font-black text-blue-700 underline decoration-blue-300 underline-offset-4 hover:text-blue-900">contact form</Link>{' '}
                is where a comparable project gets reviewed.
              </p>
            </div>
          </section>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 mb-20">
            {caseStudies.map((proj, idx) => (
              <div key={idx} id={proj.img === 'the-setai-sea-of-galilee.jpg' ? 'the-setai-sea-of-galilee' : undefined} className={CARD_CLASS + ' scroll-mt-40'}>
                <div className="relative h-[26rem] overflow-hidden">
                  {proj.img ? (
                    <Image src={`/assets/images/${proj.img}`} alt={proj.title} fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover group-hover:scale-105 transition-transform duration-700" />
                  ) : (
                    <div className="w-full h-full bg-slate-200 flex flex-col items-center justify-center gap-4">
                      <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-slate-600"><rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="8.5" cy="8.5" r="1.5" /><path d="M21 15l-5-5L5 21" /></svg>
                      <span className="text-sm font-black uppercase tracking-widest text-slate-600">Image Coming Soon</span>
                    </div>
                  )}
                </div>
                <div className="p-12 flex flex-col flex-1">
                  <div className="text-blue-600 font-black text-[11px] uppercase tracking-[0.3em] mb-4 italic">{proj.tag}</div>
                  <h3 className="text-[1.7rem] leading-tight font-black mb-5 uppercase tracking-tighter">{proj.title}</h3>
                  <p className="text-slate-500 text-base leading-relaxed font-medium">{proj.desc}</p>
                  {proj.href && (
                    <span className="mt-6 text-sm font-black uppercase tracking-widest text-blue-700 group-hover:text-blue-900 transition-colors">
                      View case study &rarr;
                    </span>
                  )}
                </div>
                {proj.href && (
                  <Link
                    href={proj.href}
                    className="absolute inset-0"
                    aria-label={`Read the ${proj.title} case study`}
                  />
                )}
              </div>
            ))}
          </div>

          <div className="bg-slate-950 p-16 lg:p-20 rounded-[4rem] shadow-2xl text-center">
            <p className="text-3xl text-blue-400 font-black italic mb-6 uppercase tracking-tighter">Your Project Next?</p>
            <p className="text-slate-300 text-xl mb-10 max-w-2xl mx-auto leading-relaxed">We coordinate design, manufacturing, and DDP delivery scope for large-scale architectural projects when destination and cargo details are confirmed.</p>
            <Link href="/#contact" className="button button-green-base px-16 py-8 rounded-full text-white font-black text-2xl shadow-2xl">
              CONSULT AN ENGINEER
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
