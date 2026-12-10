import type { Metadata } from 'next';
import { buildPageMetadata, type OgImageSpec } from '@/config/site';

const title = 'Restaurant Door Signage Case Study | ZYD Signage';
const description =
  'A nine-piece restaurant signage project combining raised Chinese calligraphy, translucent cloud-pattern panels, solid wood frames and concealed warm lighting.';
const shareImage: OgImageSpec = {
  path: '/assets/images/projects/new-chinese-style-door-signage/eight-plaque-set.webp',
  width: 1280,
  height: 1083,
  alt: 'Coordinated restaurant door plaques with raised calligraphy and solid wood frames',
};

export const metadata: Metadata = {
  ...buildPageMetadata({
    title,
    description,
    path: '/case-studies/new-chinese-style-restaurant-door-signage',
    image: shareImage,
    type: 'article',
  }),
  title: { absolute: title },
};

export default function RestaurantDoorSignageLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
