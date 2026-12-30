import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { siteConfig } from '@/config/site';

const path = '/guides';
const title = 'Signage Guides';
const description = 'Buying and planning guides for building wayfinding systems, illuminated signage, materials and commercial sign procurement.';

const guides = [
  { tag: 'Buying Guide', title: 'Lobby Signs: Materials, Sizing and Cost Guide', desc: 'Compare acrylic, metal and halo-lit reception signs. Work out logo size and check what each quote includes.', href: '/guides/lobby-signs-materials-sizing-cost' },
  {"tag":"Saudi Arabia","title":"Arabic and English Signage for Saudi Arabia","desc":"Compare bilingual layouts for hospitals, hotels and malls. Download a sample sign schedule and prepare a freight quote.","href":"/guides/saudi-arabia-signage"},
  {"tag":"Wayfinding Planning","title":"Wayfinding Sign Installation Height: Practical Reference Lines","desc":"Plan eye-level, overhead, freestanding and accessible sign heights using practical references, viewing distance and local-code checks.","href":"/guides/signage-installation-height"},
{"tag":"Procurement","title":"Pylon Sign Cost: What Affects Your Project Quote?","desc":"Understand custom pylon sign cost: dimensions, single or double faces, tenant panels, lighting, steel framing, wooden crating and freight. Get a project quote.","href":"/guides/pylon-sign-cost"},
{"tag":"Procurement","title":"Ordering Channel Letters from a Manufacturer: What to Send","desc":"Get free channel letter design support from Aaron. Prepare artwork, dimensions, lighting, mounting details and destination to confirm drawings, timing and freight.","href":"/guides/ordering-channel-letters-from-manufacturer"},
{"tag":"Architectural Wayfinding","title":"Wayfinding Signage Levels: Level 1, 2 & 3 Explained","desc":"Learn how site identification, route directions and room signs connect into one clear visitor journey through an office, hospital, school, campus or industrial park.","href":"/guides/wayfinding-signage-levels"},
{"tag":"Healthcare Wayfinding","title":"Hospital Wayfinding Signage Planning Guide for Contractors","desc":"Plan hospital arrival signs, directories, department identification and room signs from one visitor journey, with a practical sign-schedule and quotation checklist.","href":"/guides/hospital-wayfinding-signage"},
{"tag":"Architectural Signage","title":"Four Landmarks, Four Lessons in Metal Sign Design","desc":"What Las Vegas, Hollywood, MIKIMOTO Ginza 2 and Louvre Abu Dhabi teach about landmark signage, architectural metalwork, building identity and light.","href":"/guides/metal-landmark-sign-design-lessons"},
  {"tag":"Pylon Sign Planning","title":"What Site Information Do You Need Before Ordering a Pylon Sign?","desc":"Prepare a pylon sign site brief with photos, dimensions, utilities, electrical supply, foundation interfaces and delivery access before production.","href":"/guides/pylon-sign-site-information-checklist"},
  {
    tag: 'Buying Guide',
    title: 'How Much Do Custom Channel Letters Cost?',
    desc: 'The project inputs that shape a channel letter quotation, from artwork and dimensions to lighting, finish, mounting, and delivery scope.',
    href: '/guides/how-much-do-custom-channel-letters-cost',
  },
  {
    tag: 'Comparison',
    title: 'Front-Lit vs. Halo-Lit Channel Letters: Which Suits Your Storefront?',
    desc: 'Compare front-lit and halo-lit channel letters by visibility, wall effect, installation and upkeep, then choose the right specification for your storefront.',
    href: '/guides/front-lit-vs-halo-lit-channel-letters',
  },
  {
    tag: 'Buying Guide',
    title: 'Illuminated Signage Buying Guide',
    desc: 'Compare front-lit, halo-lit, LED light box and neon signs. Review specifications, installation and maintenance before requesting a project quote.',
    href: '/guides/illuminated-signage-buying-guide',
  },
  {
    tag: 'Buying Guide',
    title: 'How to Choose the Right Sign for Your Business',
    desc: 'A practical framework for choosing pylon, monument, building, wayfinding, or illuminated signage around the real site and message.',
    href: '/guides/how-to-choose-the-right-sign-for-your-business',
  },
  {
    tag: 'Materials',
    title: '304 Stainless Steel vs Galvanized Steel',
    desc: 'Material-selection logic for outdoor signs, comparing 304 stainless steel and galvanized steel by exposure, finish, and fabrication.',
    href: '/guides/304-stainless-steel-vs-galvanized-steel-outdoor-signs',
  },
  {
    tag: 'Materials & Corrosion',
    title: '201, 304, and 316 Stainless Steel for Signage',
    desc: 'How grade, environment, fabrication, and installation controls work together to reduce corrosion risk in stainless-steel signage.',
    href: '/guides/stainless-steel-grades-for-signage',
  },
  {
    tag: 'Manufacturing Guide',
    title: 'How Custom Signage Is Made: 7 Manufacturing Steps',
    desc: 'A buyer-focused guide to design development, fabrication, finishing, illumination, quality control, packing and delivery.',
    href: '/guides/custom-signage-manufacturing-process',
  },
  {
    tag: 'Materials & Finishes',
    title: 'How to Choose Materials and Finishes for Illuminated Signage',
    desc: 'A project-based guide to illuminated letters, sheet materials, surface finishes, light-source checks, and scenario-specific selection.',
    href: '/guides/signage-material-selection-guide',
  },
  {
    tag: 'Surface Finishes',
    title: 'Outdoor Sign Finishes: Liquid Paint, Powder Coating or Electroplating?',
    desc: 'How liquid paint, powder coating and electroplating differ for outdoor signs, and what to specify for substrate, exposure, sample approval and repair.',
    href: '/guides/outdoor-sign-finishes-liquid-paint-powder-coating-electroplating',
  },
  {
    tag: 'Outdoor Signage Protection',
    title: 'What Does IP65 Mean for Outdoor Channel Letters? Protection Ratings and Installation Conditions',
    desc: 'What IP65 dust-tight and water-jet protection means, why component ratings do not rate the complete sign, and which installation evidence buyers should request.',
    href: '/guides/what-does-ip65-mean-outdoor-channel-letters',
  },
  {
    tag: 'Cold-Climate Signage',
    title: 'Outdoor Signs for Cold Climates: Materials, Power Supplies and Structural Considerations',
    desc: 'How site temperatures, metal and acrylic selection, low-temperature LED power supplies, drainage and structural review fit together when specifying signage for freezing conditions.',
    href: '/guides/outdoor-signs-for-cold-climates',
  },
  {
    tag: 'Procurement',
    title: 'Low-Bid Signage Tenders: Why the Cheapest Quote Fails at Acceptance',
    desc: 'Where a signage price difference hides, the defects that surface at acceptance, the real cost of rework, and the technical requirements to write into the tender.',
    href: '/guides/signage-procurement-low-bid-pitfalls',
  },
  {
    tag: 'Procurement Checklist',
    title: 'Complete Site Signage Procurement Checklist',
    desc: 'A stage-by-stage checklist for a complete site package, from brief and site survey through drawings, specification, materials, lighting, mounting, acceptance and handover.',
    href: '/guides/complete-site-signage-procurement-checklist',
  },
  {
    tag: 'Accessibility Planning',
    title: 'ADA & Braille Signage: How to Plan an Accessible System',
    desc: 'How tactile, Braille, and wayfinding signage is planned, which inputs an accessibility review asks for, and what the project team and authority must confirm.',
    href: '/guides/ada-braille-signage-planning-guide',
  },
  {
    tag: 'Accessibility & Braille Signage',
    title: 'Custom Braille Door Signs: Thoughtful Design Within Reach',
    desc: 'Braille door signs and tactile room identification signs for hotels, offices, healthcare, education, and public buildings, with materials, customization scope, and accessibility requirements confirmed per project.',
    href: '/guides/custom-braille-door-signs',
  },
  {
    tag: 'Commercial Complex Signage',
    title: 'Mall Wayfinding Signage for Commercial Complexes',
    desc: 'A buyer-focused route for shopping malls and commercial complexes that need exterior identification, parking and arrival guidance, directories, tenant branding, and functional signs to work as one system.',
    href: '/guides/mall-wayfinding-signage',
  },
  {
    tag: 'Industrial Park Signage',
    title: 'Industrial Park Signage and Wayfinding Systems',
    desc: 'A practical signage route for industrial parks that need gateways, road and building identification, production-zone directions, functional signs, and consistent materials across a large site.',
    href: '/guides/industrial-park-signage',
  },
  {
    tag: 'Hospitality Signage',
    title: 'Hotel Signage Systems for Guest Arrival and Navigation',
    desc: 'A project-focused route for hotel owners, designers, and contractors planning arrival identification, illuminated branding, directories, guest navigation, room and facility signs, and back-of-house functional signage.',
    href: '/guides/hotel-signage',
  },
  {
    tag: 'Signage Glossary',
    title: 'Signage Glossary: Common Terms for Buyers and Project Teams',
    desc: 'Plain-English definitions of sign types, illumination, materials, accessibility, and delivery terms, paired with the project details buyers should confirm.',
    href: '/guides/signage-glossary',
  },
  {
    tag: 'Hotel Room Signage',
    title: 'Hotel Room Number Sign Buying Guide: Materials, Readability and Mounting',
    desc: 'How to specify hotel room number signs: material routes, readability at real size, accessibility planning, mounting methods, illumination decisions, and the information a manufacturer needs.',
    href: '/guides/hotel-room-number-signs',
  },
  {
    tag: 'Office Signage Materials',
    title: 'Office Door Sign Materials: Wood, Acrylic or Metal?',
    desc: 'How wood, acrylic and metal office door signs compare by appearance, customization, readability, maintenance and mounting surface.',
    href: '/guides/office-door-sign-materials',
  },
  {
    tag: 'Illuminated Signs',
    title: 'Trimless vs. Trim Cap Channel Letters',
    desc: 'How trimless and trim cap channel letters differ in face attachment, edge appearance, logo detail, servicing and outdoor specification.',
    href: '/guides/trimless-vs-trim-cap-channel-letters',
  },
  {
    tag: 'Installation Guide',
    title: 'Raceway vs. Individually Mounted Channel Letters',
    desc: 'How raceway and individually mounted channel letters differ in wiring, wall penetrations, appearance, installation and future service access.',
    href: '/guides/raceway-vs-individually-mounted-channel-letters',
  },
  {
    tag: 'Signage Procurement & Import',
    title: 'Importing Custom Signage from China: Costs, Installation and Supplier Responsibilities',
    desc: 'What importing custom signage from China really involves: landed and installed cost, Incoterms, duty, local installation and responsibility after delivery.',
    href: '/guides/importing-custom-signage-from-china',
  },
];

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
            {guides.map((g, i) => (
              <Link href={g.href} key={i} className="group flex h-full min-h-[240px] min-w-0 flex-col bg-white border border-slate-100 rounded-xl p-6 shadow-sm hover:shadow-xl transition-all duration-300">
                <div className="text-[11px] font-black text-blue-600 uppercase tracking-widest mb-3">{g.tag}</div>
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
