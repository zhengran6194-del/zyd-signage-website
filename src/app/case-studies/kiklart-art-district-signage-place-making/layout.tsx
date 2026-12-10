import type { Metadata } from 'next';
import { buildPageMetadata } from '@/config/site';

const title = 'Kiklart Art District | Signage and Wayfinding Case Study';
const description = 'See how cultural district signage, custom wayfinding, metal lettering and themed food carts come together at Kiklart Art District in Dalian, China.';

export const metadata: Metadata = {
  ...buildPageMetadata({
    title,
    description,
    path: '/case-studies/kiklart-art-district-signage-place-making',
    image: { path: '/assets/images/projects/qixili-art-district/17-district-landmark-letters.webp', width: 1280, height: 959, alt: 'Kiklart Art District landmark letters beside the landscaped entrance' },
    type: 'article',
  }),
  title: { absolute: title },
};

export default function KiklartCaseStudyLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
