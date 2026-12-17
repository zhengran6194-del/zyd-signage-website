import type { Metadata } from "next";
import { buildPageMetadata, ogImages } from "@/config/site";
import ProductJsonLd from "@/components/ProductJsonLd";

const name = "Outdoor Trash Can Manufacturer | Custom Waste Bins";
const description = "Browse 48 outdoor trash can and commercial waste bin designs for public spaces. Send the model, quantity, finish and destination for a quote.";
const path = "/products/outdoor-waste-bin";
const image = "/assets/images/outdoor-waste-bin.jpg";

export const metadata: Metadata = buildPageMetadata({ title: name, description, path, image: ogImages.wasteBin });

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
       <ProductJsonLd
         name={name}
         description={description}
         path={path}
         image={image}
         category="Outdoor waste bins"
         material="Project-specified metal and outdoor finish materials"
       />
      {children}
    </>
  );
}
