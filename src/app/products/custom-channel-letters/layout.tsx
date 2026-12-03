import type { Metadata } from "next";
import { buildPageMetadata } from "@/config/site";
import ProductJsonLd from "@/components/ProductJsonLd";

// No `languages` here on purpose: this product has no Japanese page, so an
// alternate pointing at /ja/products/custom-channel-letters would advertise a
// URL that does not exist. The pair is added when the Japanese page is built.
const title = "Front-Lit LED Channel Letter Signs | Custom Manufacturer";
const description =
  "Custom front-lit LED channel letter signs for commercial projects. ZYD manufactures acrylic-face and metal-return letters; send artwork, size, quantity and destination for a free design review.";

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  path: "/products/custom-channel-letters",
  image: { path: "/assets/images/channel-letters-white-lighting-check.jpg", width: 1706, height: 1279, alt: "White front-lit channel letters illuminated on a workshop bench, with red illuminated letters behind" },
});

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <ProductJsonLd
        name={title}
        description={description}
        path="/products/custom-channel-letters"
         image="/assets/images/channel-letters-white-lighting-check.jpg"
         category="Illuminated channel letters"
         material="Acrylic, formed metal and LED modules"
       />
      {children}
    </>
  );
}
