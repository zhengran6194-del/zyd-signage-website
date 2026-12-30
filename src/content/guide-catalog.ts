const entries = [
  { tag: 'Buying Guide', title: 'Lobby Signs: Materials, Sizing and Cost Guide', desc: 'Compare acrylic, metal and halo-lit reception signs. Work out logo size and check what each quote includes.', published: '2026-12-30', href: '/guides/lobby-signs-materials-sizing-cost' },
  {"tag":"Saudi Arabia","title":"Arabic and English Signage for Saudi Arabia","desc":"Compare bilingual layouts for hospitals, hotels and malls. Download a sample sign schedule and prepare a freight quote.",published: '2026-12-15', "href":"/guides/saudi-arabia-signage"},
  {"tag":"Wayfinding Planning","title":"Wayfinding Sign Installation Height: Practical Reference Lines","desc":"Plan eye-level, overhead, freestanding and accessible sign heights using practical references, viewing distance and local-code checks.",published: '2026-12-09', "href":"/guides/signage-installation-height"},
{"tag":"Procurement","title":"Pylon Sign Cost: What Affects Your Project Quote?","desc":"Understand custom pylon sign cost: dimensions, single or double faces, tenant panels, lighting, steel framing, wooden crating and freight. Get a project quote.",published: '2026-11-06', "href":"/guides/pylon-sign-cost"},
{"tag":"Procurement","title":"Ordering Channel Letters from a Manufacturer: What to Send","desc":"Get free channel letter design support from Aaron. Prepare artwork, dimensions, lighting, mounting details and destination to confirm drawings, timing and freight.",published: '2026-11-06', "href":"/guides/ordering-channel-letters-from-manufacturer"},
{"tag":"Architectural Wayfinding","title":"Wayfinding Signage Levels: Level 1, 2 & 3 Explained","desc":"Learn how site identification, route directions and room signs connect into one clear visitor journey through an office, hospital, school, campus or industrial park.",published: '2026-11-12', "href":"/guides/wayfinding-signage-levels"},
{"tag":"Healthcare Wayfinding","title":"Hospital Wayfinding Signage Planning Guide for Contractors","desc":"Plan hospital arrival signs, directories, department identification and room signs from one visitor journey, with a practical sign-schedule and quotation checklist.",published: '2026-11-19', "href":"/guides/hospital-wayfinding-signage"},
{"tag":"Architectural Signage","title":"Four Landmarks, Four Lessons in Metal Sign Design","desc":"What Las Vegas, Hollywood, MIKIMOTO Ginza 2 and Louvre Abu Dhabi teach about landmark signage, architectural metalwork, building identity and light.",published: '2026-11-12', "href":"/guides/metal-landmark-sign-design-lessons"},
  {"tag":"Pylon Sign Planning","title":"What Site Information Do You Need Before Ordering a Pylon Sign?","desc":"Prepare a pylon sign site brief with photos, dimensions, utilities, electrical supply, foundation interfaces and delivery access before production.",published: '2026-10-24', "href":"/guides/pylon-sign-site-information-checklist"},
  {
    tag: 'Buying Guide',
    title: 'How Much Do Custom Channel Letters Cost?',
    desc: 'The project inputs that shape a channel letter quotation, from artwork and dimensions to lighting, finish, mounting, and delivery scope.',
    published: '2026-09-07', href: '/guides/how-much-do-custom-channel-letters-cost',
  },
  {
    tag: 'Comparison',
    title: 'Front-Lit vs. Halo-Lit Channel Letters: Which Suits Your Storefront?',
    desc: 'Compare front-lit and halo-lit channel letters by visibility, wall effect, installation and upkeep, then choose the right specification for your storefront.',
    published: '2026-09-07', href: '/guides/front-lit-vs-halo-lit-channel-letters',
  },
  {
    tag: 'Buying Guide',
    title: 'Illuminated Signage Buying Guide',
    desc: 'Compare front-lit, halo-lit, LED light box and neon signs. Review specifications, installation and maintenance before requesting a project quote.',
    published: '2026-10-12', href: '/guides/illuminated-signage-buying-guide',
  },
  {
    tag: 'Buying Guide',
    title: 'How to Choose the Right Sign for Your Business',
    desc: 'A practical framework for choosing pylon, monument, building, wayfinding, or illuminated signage around the real site and message.',
    published: '2026-09-07', href: '/guides/how-to-choose-the-right-sign-for-your-business',
  },
  {
    tag: 'Materials',
    title: '304 Stainless Steel vs Galvanized Steel',
    desc: 'Material-selection logic for outdoor signs, comparing 304 stainless steel and galvanized steel by exposure, finish, and fabrication.',
    published: '2026-09-07', href: '/guides/304-stainless-steel-vs-galvanized-steel-outdoor-signs',
  },
  {
    tag: 'Materials & Corrosion',
    title: '201, 304, and 316 Stainless Steel for Signage',
    desc: 'How grade, environment, fabrication, and installation controls work together to reduce corrosion risk in stainless-steel signage.',
    published: '2026-10-15', href: '/guides/stainless-steel-grades-for-signage',
  },
  {
    tag: 'Manufacturing Guide',
    title: 'How Custom Signage Is Made: 7 Manufacturing Steps',
    desc: 'A buyer-focused guide to design development, fabrication, finishing, illumination, quality control, packing and delivery.',
    published: '2026-07-22', href: '/guides/custom-signage-manufacturing-process',
  },
  {
    tag: 'Materials & Finishes',
    title: 'How to Choose Materials and Finishes for Illuminated Signage',
    desc: 'A project-based guide to illuminated letters, sheet materials, surface finishes, light-source checks, and scenario-specific selection.',
    published: '2026-09-22', href: '/guides/signage-material-selection-guide',
  },
  {
    tag: 'Surface Finishes',
    title: 'Outdoor Sign Finishes: Liquid Paint, Powder Coating or Electroplating?',
    desc: 'How liquid paint, powder coating and electroplating differ for outdoor signs, and what to specify for substrate, exposure, sample approval and repair.',
    published: '2026-10-21', href: '/guides/outdoor-sign-finishes-liquid-paint-powder-coating-electroplating',
  },
  {
    tag: 'Outdoor Signage Protection',
    title: 'What Does IP65 Mean for Outdoor Channel Letters? Protection Ratings and Installation Conditions',
    desc: 'What IP65 dust-tight and water-jet protection means, why component ratings do not rate the complete sign, and which installation evidence buyers should request.',
    published: '2026-10-22', href: '/guides/what-does-ip65-mean-outdoor-channel-letters',
  },
  {
    tag: 'Cold-Climate Signage',
    title: 'Outdoor Signs for Cold Climates: Materials, Power Supplies and Structural Considerations',
    desc: 'How site temperatures, metal and acrylic selection, low-temperature LED power supplies, drainage and structural review fit together when specifying signage for freezing conditions.',
    published: '2026-10-23', href: '/guides/outdoor-signs-for-cold-climates',
  },
  {
    tag: 'Procurement',
    title: 'Low-Bid Signage Tenders: Why the Cheapest Quote Fails at Acceptance',
    desc: 'Where a signage price difference hides, the defects that surface at acceptance, the real cost of rework, and the technical requirements to write into the tender.',
    published: '2026-09-23', href: '/guides/signage-procurement-low-bid-pitfalls',
  },
  {
    tag: 'Procurement Checklist',
    title: 'Complete Site Signage Procurement Checklist',
    desc: 'A stage-by-stage checklist for a complete site package, from brief and site survey through drawings, specification, materials, lighting, mounting, acceptance and handover.',
    published: '2026-10-12', href: '/guides/complete-site-signage-procurement-checklist',
  },
  {
    tag: 'Accessibility Planning',
    title: 'ADA & Braille Signage: How to Plan an Accessible System',
    desc: 'How tactile, Braille, and wayfinding signage is planned, which inputs an accessibility review asks for, and what the project team and authority must confirm.',
    published: '2026-10-07', href: '/guides/ada-braille-signage-planning-guide',
  },
  {
    tag: 'Accessibility & Braille Signage',
    title: 'Custom Braille Door Signs: Thoughtful Design Within Reach',
    desc: 'Braille door signs and tactile room identification signs for hotels, offices, healthcare, education, and public buildings, with materials, customization scope, and accessibility requirements confirmed per project.',
    published: '2026-10-14', href: '/guides/custom-braille-door-signs',
  },
  {
    tag: 'Commercial Complex Signage',
    title: 'Mall Wayfinding Signage for Commercial Complexes',
    desc: 'A buyer-focused route for shopping malls and commercial complexes that need exterior identification, parking and arrival guidance, directories, tenant branding, and functional signs to work as one system.',
    published: '2026-09-21', href: '/guides/mall-wayfinding-signage',
  },
  {
    tag: 'Industrial Park Signage',
    title: 'Industrial Park Signage and Wayfinding Systems',
    desc: 'A practical signage route for industrial parks that need gateways, road and building identification, production-zone directions, functional signs, and consistent materials across a large site.',
    published: '2026-09-21', href: '/guides/industrial-park-signage',
  },
  {
    tag: 'Hospitality Signage',
    title: 'Hotel Signage Systems for Guest Arrival and Navigation',
    desc: 'A project-focused route for hotel owners, designers, and contractors planning arrival identification, illuminated branding, directories, guest navigation, room and facility signs, and back-of-house functional signage.',
    published: '2026-09-21', href: '/guides/hotel-signage',
  },
  {
    tag: 'Signage Glossary',
    title: 'Signage Glossary: Common Terms for Buyers and Project Teams',
    desc: 'Plain-English definitions of sign types, illumination, materials, accessibility, and delivery terms, paired with the project details buyers should confirm.',
    published: '2026-10-15', href: '/guides/signage-glossary',
  },
  {
    tag: 'Hotel Room Signage',
    title: 'Hotel Room Number Sign Buying Guide: Materials, Readability and Mounting',
    desc: 'How to specify hotel room number signs: material routes, readability at real size, accessibility planning, mounting methods, illumination decisions, and the information a manufacturer needs.',
    published: '2026-10-17', href: '/guides/hotel-room-number-signs',
  },
  {
    tag: 'Office Signage Materials',
    title: 'Office Door Sign Materials: Wood, Acrylic or Metal?',
    desc: 'How wood, acrylic and metal office door signs compare by appearance, customization, readability, maintenance and mounting surface.',
    published: '2026-10-19', href: '/guides/office-door-sign-materials',
  },
  {
    tag: 'Illuminated Signs',
    title: 'Trimless vs. Trim Cap Channel Letters',
    desc: 'How trimless and trim cap channel letters differ in face attachment, edge appearance, logo detail, servicing and outdoor specification.',
    published: '2026-10-19', href: '/guides/trimless-vs-trim-cap-channel-letters',
  },
  {
    tag: 'Installation Guide',
    title: 'Raceway vs. Individually Mounted Channel Letters',
    desc: 'How raceway and individually mounted channel letters differ in wiring, wall penetrations, appearance, installation and future service access.',
    published: '2026-10-21', href: '/guides/raceway-vs-individually-mounted-channel-letters',
  },
  {
    tag: 'Signage Procurement & Import',
    title: 'Importing Custom Signage from China: Costs, Installation and Supplier Responsibilities',
    desc: 'What importing custom signage from China really involves: landed and installed cost, Incoterms, duty, local installation and responsibility after delivery.',
    published: '2026-10-20', href: '/guides/importing-custom-signage-from-china',
  },
];

const dateFormat = new Intl.DateTimeFormat('en-US', {
  month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC',
});

export const guides = entries
  .sort((a, b) => b.published.localeCompare(a.published))
  .map(entry => ({ ...entry, dateLabel: dateFormat.format(new Date(entry.published)) }));

// Keep each section's own titles and artwork in publication order.
export function sortedSelection<T extends { href: string }>(items: T[]) {
  const byHref = new Map(items.map(item => [item.href, item]));
  return guides.flatMap(({ href, published, dateLabel }) => {
    const item = byHref.get(href);
    return item ? [{ ...item, published, dateLabel }] : [];
  });
}
