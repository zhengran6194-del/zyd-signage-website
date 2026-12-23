import type { Metadata } from "next";
import { buildPageMetadata, ogImages } from "@/config/site";
import ProductJsonLd from "@/components/ProductJsonLd";

const title = "Metal A-Frame Signs | Custom Double-Sided Sidewalk Signs";
const description = "Order custom metal A-frame signs for storefronts and events from one set. Compare panel size and open footprint, then request a quote for one or two designs.";
const path = "/products/portable-metal-a-frame-sign";

// Dimensions come from the ogImages registry, so the asset is declared in the
// same place as every other share image.
const shareImage = ogImages.aFrameSign;

export const metadata: Metadata = buildPageMetadata({ title, description, path, image: shareImage });

export default function PortableMetalAFrameSignLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <ProductJsonLd
        name={title}
        description={description}
        path={path}
         image={shareImage.path}
         category="Portable metal A-frame signs"
         material="Metal with project-specified finish"
       />
      {children}
    </>
  );
}
