import Link from 'next/link';
import WhatsAppCta from '@/components/WhatsAppCta';
import { buildPageMetadata, ogImages, siteConfig } from '@/config/site';

export const metadata = buildPageMetadata({
  title: 'Arabic & English Signage for Saudi Arabia | ZYD Signage',
  description: 'Plan bilingual signs for Saudi hospitals, hotels and malls. Compare Arabic and English examples, download a sign schedule and request production and freight prices.',
  path: '/guides/saudi-arabia-signage',
  image: ogImages.wayfinding,
});

const examples = [
  { name: 'Hospital', en: 'Radiology', ar: 'قسم الأشعة', arrow: '→', href: '/products/medical-care-signage',
    note: 'Match the department name on the lobby directory, corridor sign and room plate. Flag rooms that need tactile text or Braille.' },
  { name: 'Hotel', en: 'Reception', ar: 'الاستقبال', arrow: '←', href: '/guides/hotel-signage',
    note: 'Mark the approach from the entrance and the lifts separately. Guests coming from opposite sides may need different arrows.' },
  { name: 'Mall', en: 'Parking', ar: 'مواقف السيارات', arrow: '↑', href: '/guides/mall-wayfinding-signage',
    note: 'Add the parking level or zone to the sign list. Specify which tenant names need replaceable panels when leases change.' },
];

export default function SaudiSignage() {
  return (
    <main id="main">
      <section className="bg-slate-950 py-16 text-white lg:py-24">
        <div className="container">
          <Link href="/guides" className="font-bold text-blue-200">← Signage guides</Link>
          <h1 className="mt-6 max-w-4xl text-4xl font-black tracking-tight lg:text-6xl">Arabic and English signage for Saudi Arabia</h1>
          <p className="my-7 max-w-3xl text-lg leading-relaxed text-slate-200">Ordering signs for a hospital, hotel or mall? Start with one floor plan and a list of destinations in both languages. ZYD manufactures in Dalian, China, and can quote delivery to your Saudi project site.</p>
          <div className="product-inquiry-actions flex flex-wrap gap-4">
            <Link className="button-green-base rounded px-6 py-4 font-bold text-white" href="/contact?product=wayfinding">Request a bilingual signage quote</Link>
            <WhatsAppCta label="Share plans on WhatsApp" message="Hi Aaron, I need Arabic and English signs for a Saudi project. Can you quote fabrication and freight separately? I can share a floor plan and sign list." />
          </div>
        </div>
      </section>
      <section className="bg-white py-16">
        <div className="container">
          <h2 className="text-3xl font-black">Three bilingual layout examples</h2>
          <p className="mt-3 max-w-3xl leading-relaxed">The arrow follows the route on the plan, even when the reading direction changes. These examples illustrate the layout. Your team approves the final wording and directions.</p>
          <div className="mt-8 grid gap-8 lg:grid-cols-3">
            {examples.map(item => (
              <article key={item.name}>
                <div className="flex items-center gap-3 rounded-lg border-l-8 border-teal-400 bg-[#103352] px-5 py-7 text-center text-xl font-bold text-white">
                  <div className="flex-1"><div lang="ar" dir="rtl" className="mb-2 text-2xl">{item.ar}</div>{item.en}</div>
                  <span className="text-4xl">{item.arrow}</span>
                </div>
                <h3 className="my-4 text-xl font-bold"><Link className="text-blue-800 underline underline-offset-4" href={item.href}>{item.name} signage</Link></h3>
                <p className="leading-relaxed">{item.note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="container grid gap-10 py-16 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-black">Build a sign schedule</h2>
          <p className="my-4 leading-relaxed">Replace the sample rows with your own locations. Give each physical sign an ID and use a separate row for each face. For a double-sided panel, keep the same ID on both rows so the supplier counts one frame.</p>
          <p className="mb-5 leading-relaxed">Send the longest Arabic and English names first to check line breaks. Include your approved fonts, wall or ceiling photos and any accessibility requirements.</p>
          <a download href="/saudi-sign-schedule.csv" className="font-bold text-blue-800 underline underline-offset-4">Download the bilingual schedule (CSV)</a>
        </div>
        <div>
          <h2 className="text-2xl font-black">Compare production and shipping costs</h2>
          <p className="my-4 leading-relaxed">For Riyadh, Jeddah or another destination, include the site postcode, unloading access and opening date. Ask for separate prices for fabrication, mounting hardware, crating and freight. Your local installer confirms the fixing surfaces and handles site work.</p>
          <p className="mb-5 leading-relaxed">Email your schedule and drawings to <a className="break-all font-bold text-blue-800 underline" href={'mailto:' + siteConfig.salesEmail}>{siteConfig.salesEmail}</a>. If quantities are still open, mark them as estimates.</p>
          <Link className="font-bold text-blue-800 underline underline-offset-4" href="/packaging-shipping">Check packing and delivery options</Link>
        </div>
      </section>
    </main>
  );
}
