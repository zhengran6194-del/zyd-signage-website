import type { Metadata } from "next";
import { buildPageMetadata, ogImages } from "@/config/site";
import ProductJsonLd from "@/components/ProductJsonLd";

const name = "Outdoor Trash Can Manufacturer | Custom Waste Bins";
const description = "ZYD manufactures custom outdoor trash cans and commercial waste bins for public spaces. Browse 48 designs, then request a quote with your code, quantity, finish, and destination.";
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
