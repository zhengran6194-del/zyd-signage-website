import type { Metadata } from "next";
import { buildPageMetadata, ogImages } from "@/config/site";
import ProductJsonLd from "@/components/ProductJsonLd";

export const metadata: Metadata = buildPageMetadata({
  title: "Healthcare & Specialty Signage Company | ZYD Signage",
  description: "Custom hospital wayfinding, clinic room signs and directories from our Dalian factory. See Arabic and English layouts and request a quote for delivery to Riyadh.",
  path: "/products/medical-care-signage",
  image: ogImages.medical,
});

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <ProductJsonLd
        name="Healthcare & Specialty Signage Systems"
        description="Healthcare and specialty signage systems for hospitals and clinics, including room identification, directories, and wayfinding."
        path="/products/medical-care-signage"
         image="/assets/images/hero-medical.jpg"
         category="Healthcare and specialty signage"
         material="Project-specified aluminum, acrylic and stainless steel"
       />
      {children}
    </>
  );
}
