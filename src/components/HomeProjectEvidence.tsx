import Image from 'next/image';
import Link from 'next/link';

const examples = [
  {
    title: 'Channel letter lighting test',
    image: 'home-workshop-letters.webp',
    label: 'Product visualization',
    alt: 'Visualization of white illuminated RUTING letters on a green workshop floor',
    text: 'Check the brightness of the faces and the depth of the sidewalls. Compare finishes in the original workshop photos.',
    details: '/products/custom-channel-letters',
    detailLabel: 'See letter options and workshop photos',
    product: 'letters',
    quoteLabel: 'Get a channel letter quote',
  },
  {
    label: 'Product visualization',
    title: 'Multi-brand pylon assembly',
    image: 'pylon-workshop-landscape.webp',
    alt: 'Visualization of an illuminated dealership pylon on a green workshop floor',
    text: 'Compare this product visualization with the original workshop photos and dimensioned drawing in the case study.',
    details: '/case-studies/multi-brand-dealership-pylon-sign',
    detailLabel: 'View the drawing and production case',
    product: 'pylon',
    quoteLabel: 'Get a pylon sign quote',
  },
  {
    title: 'Welding the metal frame',
    label: 'Workshop photo',
    image: 'home-workshop-welding.webp',
    alt: 'A fabricator welding a metal frame at a workbench',
    text: 'A front view shows the logo. A side view helps us check the frame depth, joints and mounting points before welding.',
    details: '/guides/custom-signage-manufacturing-process',
    detailLabel: 'Follow the fabrication process',
    product: 'metal-sign',
    quoteLabel: 'Get a metal sign quote',
  },
  {
    title: 'Wooden crates for export',
    label: 'Workshop photo',
    image: 'home-workshop-crate.webp',
    alt: 'ZYD shipping crate with reinforced corners and a raised base',
    text: 'Tell us where the signs will arrive and how your team will unload them. We can review crate sizes and freight options with your order.',
    details: '/packaging-shipping',
    detailLabel: 'See how we pack signs',
    product: 'complete',
    quoteLabel: 'Ask about packing and freight',
  },
];

export default function HomeProjectEvidence() {
  return (
    <section className="bg-slate-100 py-10 lg:py-14" aria-labelledby="home-production-evidence">
      <div className="w-[92%] max-w-[1440px] mx-auto">
        <p className="text-xs font-black uppercase tracking-widest text-blue-700 mb-2">Inside the workshop</p>
        <h2 id="home-production-evidence" className="text-2xl lg:text-3xl font-black text-slate-950 mb-3">See what goes into your sign</h2>
        <p className="max-w-3xl text-sm leading-relaxed text-slate-600 mb-6">Explore lighting, metalwork and packing through product visualizations, workshop photos and project drawings.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {examples.map(example => (
            <article key={example.product} className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white flex flex-col">
              <Link href={example.details} className="relative block aspect-[16/10] bg-slate-200">
                <Image src={'/assets/images/' + example.image} alt={example.alt} fill unoptimized className="object-cover" />
              </Link>
              <div className="p-5 lg:p-6 flex flex-col flex-1">
                <p className="mb-2 text-xs font-bold uppercase tracking-widest text-blue-800">{example.label}</p>
                <h3 className="text-xl font-black leading-snug text-slate-950 mb-3">{example.title}</h3>
                <p className="text-sm leading-relaxed text-slate-600 mb-5">{example.text}</p>
                <Link href={example.details} className="text-sm font-bold text-blue-700 underline underline-offset-4 mb-5">{example.detailLabel} →</Link>
                <Link href={'/contact?product=' + example.product} className="mt-auto button-green-base text-white text-sm font-black rounded-lg px-4 py-3 text-center">{example.quoteLabel}</Link>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 lg:p-6 flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-8">
          <div className="min-w-0 flex-1">
            <h3 className="text-lg font-black text-slate-950 mb-2">Planning and design → fabrication → packing and delivery</h3>
            <p className="text-sm leading-relaxed text-slate-600">EXW, FOB, CIF and DDP options are available by quotation. On-site installation is not included; your local team arranges installation and site works.</p>
          </div>
          <Link href="/guides/saudi-arabia-signage" className="shrink-0 text-sm font-bold text-blue-700 underline underline-offset-4">Planning a project in Saudi Arabia? →</Link>
        </div>
      </div>
    </section>
  );
}
