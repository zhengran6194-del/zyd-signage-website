import type { Metadata } from "next";
import { buildPageMetadata, ogImages } from "@/config/site";
import ProductJsonLd from "@/components/ProductJsonLd";

export const metadata: Metadata = buildPageMetadata({
  title: "Custom LED Light Box Signs for Business | ZYD",
  description: "Custom LED light box signs for business, retail, hospitality, and outdoor applications. Specify panel size, artwork, mounting depth, lighting, finish, and destination for a project quote.",
  path: "/products/ultra-slim-led-light-box",
  image: ogImages.lightBox,
});

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <ProductJsonLd
        name="Custom LED Light Box Signs for Business | ZYD"
        description="Custom LED light box signs for business, retail, hospitality, and outdoor applications. Specify panel size, artwork, mounting depth, lighting, finish, and destination for a project quote."
        path="/products/ultra-slim-led-light-box"
         image="/assets/images/cat-lightbox.jpg"
         category="LED light boxes"
         material="Aluminum, acrylic and LED modules"
       />
      {children}
    </>
  );
}
