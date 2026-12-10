import type { Metadata } from 'next';
import { buildPageMetadata, type OgImageSpec } from '@/config/site';
import ProductJsonLd from '@/components/ProductJsonLd';

const title = 'Custom Residential House Number Signs | ZYD Signage';
const description =
  'Custom exterior house number plaques for villas and landscaped residential developments, with textured metal, dimensional lettering and integrated lighting options.';
const image: OgImageSpec = {
  path: '/assets/images/products/custom-residential-door-signs/paired-materials.webp',
  width: 1366,
  height: 1025,
  alt: 'Dark metal and light mother-of-pearl residential entrance plaques shown together',
};

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  path: '/products/custom-residential-door-signs',
  image,
});

export default function CustomResidentialDoorSignsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <ProductJsonLd
        name="Custom Residential House Number Signs"
        description="Made-to-order residential entrance and house number plaques with dimensional lettering, textured metal or mother-of-pearl finishes, and project-specific lighting."
        path="/products/custom-residential-door-signs"
        image={image.path}
        category="Custom exterior residential door signs and house number plaques"
        material="Metal, natural stone and mother-of-pearl finishes shown; final material selection is project-specific"
      />
      {children}
    </>
  );
}
