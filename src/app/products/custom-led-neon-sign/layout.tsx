import type { Metadata } from "next";
import { buildPageMetadata, ogImages } from "@/config/site";
import ProductJsonLd from "@/components/ProductJsonLd";

export const metadata: Metadata = buildPageMetadata({
  title: "Custom LED Neon Signs for Retail & Wholesale",
  description: "Compare acrylic and coated backings for custom LED neon signs. See how to request a wholesale quote for multiple sizes, stores and delivery locations.",
  path: "/products/custom-led-neon-sign",
  image: ogImages.neon,
});

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <ProductJsonLd
        name="Custom LED Neon Signs for Retail & Hospitality"
        description="Custom LED neon flex signs for branding, interiors, hospitality, retail, and commercial spaces."
        path="/products/custom-led-neon-sign"
         image="/assets/images/cat-neon.webp"
         category="LED neon signs"
         material="LED neon flex and project-specified backing materials"
       />
      {children}
    </>
  );
}
