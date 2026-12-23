import type { Metadata } from "next";
import { buildPageMetadata, ogImages } from "@/config/site";
import ProductJsonLd from "@/components/ProductJsonLd";

export const metadata: Metadata = buildPageMetadata({
  title: "Architectural Signage Systems & Wayfinding",
  description: "Plan a custom architectural signage system with directories, directional signs and room signs. Download a sample sign schedule and request a project quote.",
  path: "/products/architectural-wayfinding-system",
  image: ogImages.wayfinding,
  languages: { en: "/products/architectural-wayfinding-system", ja: "/ja/products/architectural-wayfinding-system" },
});

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <ProductJsonLd
        name="Architectural Wayfinding Signage Systems"
        description="Custom architectural wayfinding signage for hospitals, airports, campuses and mixed-use sites, including directories, directional signs, tactile and Braille details. Accessibility requirements are confirmed for each project."
        path="/products/architectural-wayfinding-system"
         image="/assets/images/hero-wayfinding.jpg"
         category="Architectural wayfinding signage"
         material="Aluminum, acrylic and 304 stainless steel where specified"
       />
      {children}
    </>
  );
}
