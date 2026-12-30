import Link from 'next/link';
import { guides } from '@/content/guide-catalog';
import JsonLd from '@/components/JsonLd';
import { siteConfig } from '@/config/site';

const path = '/guides';
const title = 'Signage Guides';
const description = 'Buying and planning guides for building wayfinding systems, illuminated signage, materials and commercial sign procurement.';


export default function GuidesPage() {
  const url = `${siteConfig.url}${path}`;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
          { "@type": "ListItem", position: 2, name: "Guides", item: url },
        ],
      },
      {
        "@type": "CollectionPage",
        name: title,
        description,
        url,
      },
    ],
  };

  return (
    <main className="bg-slate-100 min-h-screen">
      <JsonLd data={data} />
      <section className="section bg-slate-900 text-white py-24 lg:py-28">
        <div className="container text-center">
          <div className="eyebrow text-blue-400 font-black tracking-[0.3em] uppercase mb-4 text-xs">Knowledge Base</div>
          <h1 className="uppercase tracking-tighter mb-6">Signage Guides</h1>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto font-medium">
            Practical buying and planning guides for wayfinding systems, custom signs and commercial projects.
          </p>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-24">
        <div className="container grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div>
            <h2 className="text-2xl font-black uppercase tracking-tight text-slate-900 mb-4">What these guides cover</h2>
            <p className="text-slate-600 leading-relaxed font-medium">
              Our guides cover the decisions that sit in front of a signage order: how the illuminated routes compare, how wayfinding levels connect a visitor journey, how raceway and individually mounted channel letters differ, what shapes a quotation, how materials and finishes are chosen, how a complete site package is procured, and how projects are planned for accessibility, healthcare, campuses, industrial parks and hotels.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-black uppercase tracking-tight text-slate-900 mb-4">How to read them</h2>
            <p className="text-slate-600 leading-relaxed font-medium">
              Each guide states what belongs to the buyer and what belongs to the supplier. Project-specific items such as dimensions, materials, finishes, illumination and delivery scope are presented as decisions to confirm with a supplier rather than as universal figures, because the same sign type can be specified in several ways for different sites.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-black uppercase tracking-tight text-slate-900 mb-4">Where to go next</h2>
            <p className="text-slate-600 leading-relaxed font-medium">
              Guides answer the buying questions; the{' '}
              <Link href="/products" className="font-black text-blue-700 underline decoration-blue-300 underline-offset-4 hover:text-blue-900">product range</Link>{' '}
              shows what is manufactured for each sign type, and the{' '}
              <Link href="/projects" className="font-black text-blue-700 underline decoration-blue-300 underline-offset-4 hover:text-blue-900">case studies</Link>{' '}
              show how those sign types were coordinated on real sites. When the brief is ready, the technical review starts from the{' '}
              <Link href="/contact" className="font-black text-blue-700 underline decoration-blue-300 underline-offset-4 hover:text-blue-900">contact form</Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-slate-100 py-20 lg:py-24">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
            {guides.map((g) => (
              <Link href={g.href} key={g.href} className="group flex h-full min-h-[240px] min-w-0 flex-col bg-white border border-slate-100 rounded-xl p-6 shadow-sm hover:shadow-xl transition-all duration-300">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                  <span className="text-[11px] font-black text-blue-600 uppercase tracking-widest">{g.tag}</span>
                  <time dateTime={g.published} className="text-xs font-medium text-slate-600">Published {g.dateLabel}</time>
                </div>
                <h2 className="min-w-0 break-words font-black text-slate-900 mb-3 uppercase text-sm leading-snug">{g.title}</h2>
                <p className="text-slate-500 text-sm leading-relaxed font-medium mb-4">{g.desc}</p>
                <span className="mt-auto text-xs font-bold text-slate-600 uppercase tracking-widest group-hover:text-blue-600 transition-colors">Read Guide</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="container text-center">
          <h2 className="text-3xl font-black uppercase tracking-tight text-slate-900 mb-4">Have a project question?</h2>
          <p className="text-slate-500 font-medium mb-8">Send the site details, artwork, and quantities for a project-specific review.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="button button-green-base px-10 py-5 rounded-full text-white font-black text-base tracking-wide">DISCUSS YOUR PROJECT</Link>
            <Link href="/products" className="px-10 py-5 rounded-full border-2 border-slate-300 text-slate-700 font-black uppercase tracking-widest text-sm hover:border-blue-600 hover:text-blue-700 transition-all">All Products</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
