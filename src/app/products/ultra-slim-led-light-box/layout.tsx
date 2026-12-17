import type { Metadata } from "next";
import { buildPageMetadata, ogImages } from "@/config/site";
import ProductJsonLd from "@/components/ProductJsonLd";

export const metadata: Metadata = buildPageMetadata({
  title: "Custom LED Box Signs & Light Boxes for Business | ZYD",
  description: "Custom LED box signs and ultra-slim light boxes for retail displays, hotels and mall directories. Send dimensions and artwork for a quote.",
  path: "/products/ultra-slim-led-light-box",
  image: ogImages.lightBox,
});

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <ProductJsonLd
        name="Custom LED Box Signs & Light Boxes for Business | ZYD"
        description="Custom LED box signs and ultra-slim light boxes for retail displays, hotels and mall directories. Send dimensions and artwork for a quote."
        path="/products/ultra-slim-led-light-box"
         image="/assets/images/cat-lightbox.jpg"
         category="LED light boxes"
         material="Aluminum, acrylic and LED modules"
       />
      {children}
    </>
  );
}
