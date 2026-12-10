import type { Metadata } from 'next';
import { buildPageMetadata, type OgImageSpec } from '@/config/site';
import ProductJsonLd from '@/components/ProductJsonLd';

const title = 'Custom Restaurant Door Signs Manufacturer | ZYD Signage';
const description =
  'Custom restaurant door and feature signs with raised lettering, translucent panels, wood frames and concealed lighting options. Factory direct from China.';
const image: OgImageSpec = {
  path: '/assets/images/projects/new-chinese-style-door-signage/entrance-plaque.webp',
  width: 1280,
  height: 1920,
  alt: 'Custom restaurant entrance plaque with dimensional calligraphy and a warm metal frame',
};

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  path: '/products/custom-restaurant-door-signs',
  image,
});

export default function CustomRestaurantDoorSignsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <ProductJsonLd
        name="Custom Restaurant Door Signs"
        description="Made-to-order restaurant entrance, room and feature signs, with raised lettering, translucent panels, frame options and project-specific lighting."
        path="/products/custom-restaurant-door-signs"
        image={image.path}
        category="Custom hospitality and restaurant signage"
        material="Translucent sign panels and solid wood frames shown; final materials are project-specific"
      />
      {children}
    </>
  );
}
