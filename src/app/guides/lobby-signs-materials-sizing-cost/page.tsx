import GuideArticle, { type GuideArticleData } from '@/components/GuideArticle';
import JsonLd from '@/components/JsonLd';
import { buildPageMetadata, ogImages, siteConfig } from '@/config/site';

const slug = 'lobby-signs-materials-sizing-cost';
const path = '/guides/' + slug;
const url = siteConfig.url + path;
const title = 'Lobby Signs: Materials, Sizing and Cost Guide';
const description = 'Compare acrylic panels, metal letters and halo-lit lobby signs. Size a reception wall logo with a worked example and compare itemized quotes.';
export const metadata = buildPageMetadata({ title, description, path, image: ogImages.logoPanel, type: 'article' });

const guide: GuideArticleData = {
  title, description, category: 'Signage Buying Guide', updated: 'Dec 30, 2026',
  byline: 'ZYD Signage Editorial Team', showContents: true,
  directAnswer: 'For a detailed logo with a small tagline, start with an acrylic panel that holds all the pieces in alignment. For a simple wordmark on a feature wall, consider individual metal letters. If you want a glow around the letters, check the wall finish and power access before choosing halo lighting. Price each option at the same overall width.',
  sections: [
    {
      heading: 'Which lobby sign suits your reception wall?',
      paragraphs: [
        'Look at the wall from the entrance first. On patterned stone, a fine letter can disappear against a vein. A solid backing panel gives the whole logo a consistent background. On a plain wall, separate letters let the wall show through and cast a shadow that changes with the lobby lighting.',
      ],
      images: [
        { src: ogImages.logoPanel.path, width: 1080, height: 1440, alt: ogImages.logoPanel.alt,
          caption: 'A bird emblem and bilingual lettering share a plain background. Check the smaller line from the visitor’s approach.' },
        { src: '/assets/images/guides/zyd-3d-metal-logo-sign.webp', width: 413, height: 413,
          alt: 'Gold ZYD lettering raised above the wall with shadows along the edges',
          caption: 'Raised metal lettering creates depth. Check the edge and shadow as well as the face color.' },
      ],
      columns: {
        headers: ['Construction', 'Best fit', 'Ask to see before approval'],
        rows: [
          ['Acrylic logo panel', 'Small lettering or several aligned elements', 'Panel outline, edge finish and visible fixing positions'],
          ['Individual metal letters', 'A clean wordmark on a finished wall', 'Brushed or polished sample under the actual downlights and a mounting template'],
          ['Halo-lit letters', 'A soft outline of light behind each letter', 'A lighting test on a similar surface, the wall gap and the cable route'],
        ],
      },
    },
    {
      heading: 'How wide should the logo be above the desk?',
      paragraphs: [
        'Measure the usable area between the nearest obstacles, including trim, wall lights and screens. Use the proportions of the complete artwork, including any tagline. Divide the proposed width by the artwork’s width-to-height ratio to find the finished height.',
        'For example, a wall has 2,400 mm of clear width and 600 mm of usable height above a monitor. The artwork is three times as wide as it is tall. Two widths fit on paper, but they leave very different margins.',
      ],
      columns: {
        headers: ['Centered logo', 'Space on each side', 'Space above and below'],
        rows: [
          ['1,500 × 500 mm', '450 mm', '50 mm each'],
          ['1,800 × 600 mm', '300 mm', 'None'],
        ],
      },
      closingParagraphs: [
        'Try the smaller outline first. Tape it to the wall and print the tagline at actual size. Check it from the doorway and the waiting chairs. If the tagline is hard to read, try a larger line of text or a simpler version of the logo before enlarging the whole sign.',
      ],
    },
    {
      heading: 'What changes the cost of a lobby sign?',
      paragraphs: [
        'Ask for three options using the same 1,500 × 500 mm artwork, quantity and delivery address. A panel may simplify alignment on site, but its full size affects packing. Individual letters need separate fixing points. Lighting adds components and work at the wall.',
      ],
      bullets: [
        'Panel quote — separate the acrylic backing, applied graphics, edge finishing and mounting hardware.',
        'Metal letter quote — confirm the number of pieces, metal finish, depth, fixings and full-size template.',
        'Halo-lit quote — identify the LEDs, drivers, spacers and wiring supplied. Ask your installer to price the cable route and access for maintenance.',
      ],
      closingParagraphs: [
        'For each option, add packing, freight, applicable import charges and local installation to the sign price. Ask which items are already included so you count each charge once. ZYD supplies the fabricated sign. Your local team handles installation and site work.',
      ],
    },
  ],
  checklistTitle: 'What to send for a reception sign quote',
  checklistIntro: 'Start with the information you have and mark any unknown dimensions for review.',
  checklist: [
    'Vector logo or a clear reference image, with the final wording and languages.',
    'A straight-on wall photo with the desk in view and a second photo from the entrance.',
    'Usable width and height, wall material, preferred finish and any limits on drilling.',
    'Quantity by size, delivery postcode and country, plus the power location if illuminated.',
  ],
  faqs: [
    { question: 'Can a lobby sign combine acrylic and metal?', answer: 'Yes. A brushed metal face can sit on an acrylic layer. Ask for a side view showing the exposed edge and total thickness, particularly if visitors approach along the wall.' },
    { question: 'How high should the bottom of the logo sit?', answer: 'Check the sightline over the desk and monitors from both standing and seated positions. Once you approve the mockup, record the distance from the finished floor to the bottom of the logo on the drawing.' },
    { question: 'What if the landlord restricts drilling?', answer: 'Ask the landlord for the permitted fixing points. A single panel may allow several letters to share those points. Have the installer confirm the wall and fixing method before fabrication.' },
  ],
  sources: [],
  relatedLinks: [
    { href: '/products/metal-acrylic-logo-sign', label: 'View acrylic and metal lobby signs' },
    { href: '/logo-sign-quote-brief.csv', label: 'Download the lobby sign quote worksheet (CSV)' },
    { href: '/products/custom-halo-lit-letters', label: 'Explore halo-lit letters and mounting options' },
  ],
  asideTitle: 'Planning a reception wall?',
  asideText: 'Share your logo and usable wall dimensions. Tell us which finishes you want to compare.',
  contactHref: '/contact?product=metal', asideButtonLabel: 'GET A LOBBY SIGN QUOTE',
  whatsappLabel: 'DISCUSS MY LOBBY SIGN',
  whatsappMessage: 'Hi Aaron, I would like to compare lobby sign options for a reception wall. Can I send my logo and wall photo?',
};

export default function LobbySignsGuide() {
  return <>
    <JsonLd data={{
      '@context': 'https://schema.org', '@type': 'Article', headline: title, description,
      mainEntityOfPage: url, image: siteConfig.url + ogImages.logoPanel.path, datePublished: '2026-12-30',
      author: { '@type': 'Organization', name: guide.byline }, publisher: { '@id': siteConfig.url + '/#organization' },
    }} />
    <GuideArticle slug={slug} {...guide} />
  </>;
}
