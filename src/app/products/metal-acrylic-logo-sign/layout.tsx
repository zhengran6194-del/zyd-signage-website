import type { Metadata } from "next";
import { buildPageMetadata, ogImages } from "@/config/site";
import ProductJsonLd from "@/components/ProductJsonLd";

export const metadata: Metadata = buildPageMetadata({
  title: "Custom Acrylic & Metal Logo Panels | Lobby Signs | ZYD",
  description: "Custom acrylic and metal logo panels for reception walls and office entrances, made in China. Compare finishes and mounting options. Get a free mockup and quote.",
  path: "/products/metal-acrylic-logo-sign",
  image: ogImages.logoPanel,
});

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <ProductJsonLd
        name="Custom Acrylic & Metal Logo Panels"
        description="Factory-direct acrylic and metal logo panels and dimensional signs for reception areas, branded interiors, and commercial projects."
        path="/products/metal-acrylic-logo-sign"
         image={ogImages.logoPanel.path}
         category="Custom metal and acrylic logo panels and logo signs"
         material="Stainless steel, aluminum, coated sheet and acrylic"
       />
      {children}
    </>
  );
}
