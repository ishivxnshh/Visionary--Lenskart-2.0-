import { Metadata } from "next";
import HeroSection from "@/components/home/HeroSection";
import CategoriesGrid from "@/components/home/CategoriesGrid";
import BestSellers from "@/components/home/BestSellers";
import EditorialSection from "@/components/home/EditorialSection";
import Testimonials from "@/components/home/Testimonials";
import Newsletter from "@/components/home/Newsletter";

export const metadata: Metadata = {
  title: "Visionary | Precision in Every Frame",
  description:
    "Experience the pinnacle of eyewear engineering. Where high-tech performance meets the heritage of premium craftsmanship.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CategoriesGrid />
      <BestSellers />
      <EditorialSection />
      <Testimonials />
      <Newsletter />
    </>
  );
}
