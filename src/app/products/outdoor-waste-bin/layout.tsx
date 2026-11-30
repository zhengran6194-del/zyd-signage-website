import type { Metadata } from "next";
import { buildPageMetadata, ogImages } from "@/config/site";
import ProductJsonLd from "@/components/ProductJsonLd";

const name = "Custom Outdoor Waste Bins for Public Spaces";
const description = "Explore 28 custom outdoor waste bin models for hospitality, commercial, and public spaces. Compare catalogue designs, then confirm dimensions, finish, quantity, and delivery for your project.";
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
