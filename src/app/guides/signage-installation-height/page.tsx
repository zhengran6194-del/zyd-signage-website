import GuideArticle, { type GuideArticleData } from '@/components/GuideArticle';

const guide: GuideArticleData = {
  title: 'Sign Installation Height Guide: Wall & Overhead Signs',
  category: 'Wayfinding Signage Planning',
  description: 'Compare mounting heights for wall, overhead and freestanding wayfinding signs in a practical reference table. Check viewing position, accessibility and local requirements before installation.',
  updated: 'Dec 10, 2026',
  byline: 'ZYD Signage Editorial Team',
  directAnswer: 'There is no single installation height for every wayfinding sign. As a planning reference drawn from China’s GB/T 38655-2020, consider an eye-level zone around 1.5–1.6 m for close-reading information, keep the bottom of overhead signs at least 2.2 m above the floor, place many freestanding directories around a 1.6 m top edge, and provide a separate accessible reading or tactile zone where the project requires it. Confirm every dimension against local codes, accessibility rules, ceiling conditions and the approved sign schedule.',
  introParagraphs: [
    'In one corridor, a wall directory may be read straight ahead while an overhead sign is meant to be seen from farther away. They serve different viewing distances, so their heights should not be forced onto one line.',
    'The figures below summarize guidance discussed in GB/T 38655-2020 and related Chinese public information sign-setting guidance. They are useful early design references, not a substitute for the applicable local standard or an accessibility review in the project market.',
  ],
  heroImage: {
    src: '/assets/images/guides/installation-height/wayfinding-directory-standing-view.webp',
    alt: 'A visitor standing beside a public wayfinding directory, showing the relationship between sign height and eye level',
    caption: 'Check close-reading signs from the actual approach and standing position.',
    width: 1280,
    height: 853,
  },
  showContents: true,
  contactHref: '/contact?product=wayfinding',
  asideButtonLabel: 'DISCUSS A WAYFINDING PROJECT',
  whatsappLabel: 'ASK ABOUT SIGN HEIGHTS',
  whatsappMessage: 'Hi Aaron, I am planning wayfinding signs and would like to review sign types, viewing distances, mounting heights and accessible information for my project.',
  sections: [
    {
      heading: '1. Start with the viewing position',
      paragraphs: [
        'For a wall-mounted sign that people read nearby, start by checking the information at a comfortable standing eye level. Around 1.5–1.6 m to the sign centreline is a useful design reference in the source guidance, but the best position depends on the sign’s purpose, reader, mounting surface and local requirements.',
        'A sign that is too low can make a standing visitor look down; one mounted too high can be uncomfortable to read at close range. Review the full message at its installed size and from the route people will actually take.',
      ],
      image: {
        src: '/assets/images/guides/installation-height/wall-mounted-directory-reading-distance.webp',
        alt: 'A visitor reading a wall-mounted wayfinding directory in a public building',
        caption: 'Evaluate the whole information panel from its expected reading position.',
        width: 1280,
        height: 853,
      },
    },
    {
      heading: '2. Keep overhead signs clear and visible',
      paragraphs: [
        'The Chinese ergonomic guidance gives 2.2 m as a minimum clearance reference for the bottom edge of suspended signs. Clearance helps people, luggage and carts pass safely, and can keep the sign visible above nearby activity. Confirm the required clearance with the building, fire, structural and accessibility teams before fixing the sign position.',
        'Where ceiling height is limited, an angled sign may be considered if the design, sight distance and local requirements allow it. Do not solve a low ceiling by reducing safe clearance; review the route, viewing distance and mounting detail together.',
      ],
      image: {
        src: '/assets/images/guides/installation-height/suspended-parking-wayfinding-sign.webp',
        alt: 'Suspended directional signs installed above a parking garage drive aisle',
        caption: 'Overhead signs need both clear passage below and a clear sightline from the approach.',
        width: 1280,
        height: 853,
      },
      bullets: [
        'Measure from finished floor level to the lowest edge of the complete sign assembly.',
        'Check the sign from the farthest decision point, including likely obstructions.',
        'Coordinate supports and fixings with the ceiling structure and required access for maintenance.',
      ],
    },
    {
      heading: '3. Match the reference height to the sign type',
      paragraphs: [
        'A signage system often combines wall-mounted, suspended, freestanding and floor-level signs. Each type has a different job and a different reference edge. The table summarizes the figures discussed in the Chinese source guidance; local rules and the project’s approved drawings take precedence.',
      ],
      columns: {
        headers: ['Sign type', 'Planning reference from the source guidance', 'What to verify on site'],
        rows: [
          ['Suspended / overhead', 'Bottom edge at or above 2.2 m', 'Finished-floor clearance, viewing distance, ceiling and structure'],
          ['Wall-mounted', 'Around 1.5–1.6 m to the centreline for close reading; some sign conditions use higher edges', 'Information purpose, approach, accessible reach and local mounting rules'],
          ['Freestanding directory', 'Top edge around 1.6 m as a reference', 'Stability, viewing distance, circulation space and accessible approach'],
          ['Floor-level information', 'Within the lower 0.6 m zone in the cited guidance', 'Slip/trip risk, cleaning, contrast and whether another sign is needed'],
        ],
      },
      image: {
        src: '/assets/images/guides/installation-height/freestanding-campus-map-sign.webp',
        alt: 'Freestanding campus map directory located along a pedestrian route',
        caption: 'A freestanding directory should be visible without narrowing the walking route.',
        width: 1280,
        height: 853,
      },
    },
    {
      heading: '4. Size lettering for distance and viewing angle',
      paragraphs: [
        'Mounting height is only one part of legibility. As a sign is viewed from farther away or at a steeper angle, its text and symbols may need to be larger. The source article gives the following proportional relationships as design references; use the governing standard and a full-size readability review for the actual project.',
      ],
      callout: 'Reference relationships cited in the source: text height D = 3L/1000 for a nominal view, and D = 7.5L/1000 when the viewing offset is 15°; pictogram height D = 25L/1000 under the stated conditions. D and L must use the same units.',
      bullets: [
        'Confirm the farthest point where a visitor needs to read or act on the sign.',
        'Review viewing angle, contrast, lighting, language count and the amount of information.',
        'Check a full-size mock-up or printed sample from the real approach distance before production.',
      ],
    },
    {
      heading: '5. Include seated users, tactile signs and children',
      paragraphs: [
        'A standing eye-level sign does not automatically work for someone using a wheelchair, a visitor who needs tactile information or a child. The source article describes lower mounting references for tactile and Braille signs, but exact heights and placement must be confirmed against the accessibility standard and code that apply in the destination market.',
        'Where needed, provide a separate, reachable sign or tactile element while keeping the main directional system consistent. In the example photo, the accessible information is approached from a seated position; use this kind of real-user review during design coordination.',
      ],
      image: {
        src: '/assets/images/guides/installation-height/accessible-tactile-sign-wheelchair-user.webp',
        alt: 'A wheelchair user reading an accessible tactile wayfinding sign at close range',
        caption: 'Review reach, approach space and tactile information with the project accessibility requirements.',
        width: 1280,
        height: 853,
      },
      bullets: [
        'Check seated viewing and reach, clear floor space, and unobstructed access to the sign.',
        'Confirm tactile and Braille mounting details with the applicable accessibility code.',
        'Consider a lower information point for children where it supports the building’s use.',
      ],
    },
    {
      heading: '6. Keep each sign family consistent along the route',
      paragraphs: [
        'Once a height is selected for a particular sign family, use it consistently along the same route unless a site condition requires a documented change. Place information at decision points such as entrances, lobbies, lift areas, corridor junctions and stair landings.',
        'A well-positioned sign can still fail if it appears after the visitor has already needed to choose a direction. Walk the route, check the sign at the distance it must first be recognized, and coordinate the mounting schedule with architecture, structure, lighting and accessibility reviews.',
      ],
    },
  ],
  checklistTitle: 'Wayfinding sign height review checklist',
  checklistIntro: 'Before approving a sign schedule or installation drawing, check the following project inputs together:',
  checklist: [
    'Destination market, building type and applicable local codes or accessibility standards.',
    'Sign type, intended reader, viewing distance, viewing angle and decision point.',
    'Finished-floor height, ceiling clearance, nearby obstructions and structural fixing conditions.',
    'Letter and pictogram size, contrast, illumination and language requirements.',
    'Accessible approach, reach, tactile content and any separate lower information point.',
    'A consistent mounting reference for each sign family along the route.',
  ],
  faqs: [
    { question: 'What is a good eye-level height for a wayfinding sign?', answer: 'Around 1.5–1.6 m to the centreline is a useful close-reading reference in the Chinese guidance discussed here. Confirm the exact mounting position against the sign purpose, local code, accessibility rules and project drawings.' },
    { question: 'How high should a suspended wayfinding sign be?', answer: 'The cited Chinese guidance uses 2.2 m as a minimum bottom-edge clearance reference. The applicable building and life-safety requirements in the project market must be checked before installation.' },
    { question: 'Should every sign in a building use the same height?', answer: 'Keep the same sign family consistent along a route, but different sign types may use different reference heights. Overhead signs, wall directories, freestanding signs and tactile signs serve different viewing conditions.' },
    { question: 'Do these dimensions apply in the United States or Europe?', answer: 'They are references discussed in Chinese national guidance and are not universal code requirements. For US, European, Middle Eastern or Southeast Asian projects, confirm mounting heights and accessibility details with the local code, authority and design team.' },
    { question: 'How can I check if a sign is readable before production?', answer: 'Review the information at full size from the farthest point where it must be recognized. Include the real viewing angle, lighting, contrast, language count and likely obstructions; use a site mock-up where practical.' },
  ],
  sources: [
    { name: 'GB/T 38655-2020 — Public information guidance systems: Ergonomic guideline for design and setting', url: 'https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=2497BB2CDAE5C1BD30A1916AB1DD5DBA', note: 'Chinese national standard record. The height figures in this guide are presented as project-planning references from the Chinese source article; check the full standard and local requirements for design decisions.' },
    { name: 'GB/T 15566.1-2020 — Public information guidance systems: Setting principles and requirements, Part 1', url: 'https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=FB3C4077069002EA580790FE0677603B', note: 'Official record for the general setting-principles standard. Confirm the applicable clauses and any market-specific requirements with the project design team.' },
  ],
  relatedLinks: [
    { href: '/guides/wayfinding-signage-levels', label: 'Understand wayfinding sign levels' },
    { href: '/guides/ada-braille-signage-planning-guide', label: 'Plan accessible and Braille signage' },
    { href: '/products/architectural-wayfinding-system', label: 'Explore architectural wayfinding systems' },
    { href: '/products/metal-acrylic-logo-sign#lobby-sign-brief', label: 'Check logo height and sightlines above a reception desk' },
  ],
  asideTitle: 'Coordinate sign heights for your project',
  asideText: 'Share the building type, destination market, floor plan and sign schedule. We can help map sign types, viewing positions and mounting details for design coordination.',
};

export default function SignageInstallationHeightGuide() {
  return <GuideArticle slug="signage-installation-height" {...guide} />;
}
