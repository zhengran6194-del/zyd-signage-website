import type { Metadata } from 'next';
import { buildPageMetadata } from '@/config/site';

const title = 'Kiklart Art District | Signage and Place-Making';
const description = 'A Dalian cultural and retail district brought together through landmark signage, wayfinding, themed food carts, dimensional lettering and visitor installations.';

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
