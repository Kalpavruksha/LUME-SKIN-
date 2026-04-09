import React from "react";
import HeroSection from "@/components/home/HeroSection";
import ProductScrollShowcase from "@/components/home/ProductScrollShowcase";
import LampShowcase from "@/components/home/LampShowcase";
import TrustBar from "@/components/home/TrustBar";
import Marquee from "@/components/home/Marquee";
import FeaturedCollections from "@/components/home/FeaturedCollections";
import BestSellers from "@/components/home/BestSellers";
import IngredientStory from "@/components/home/IngredientStory";
import RealResults from "@/components/home/RealResults";
import Testimonials from "@/components/home/Testimonials";
import PressSection from "@/components/home/PressSection";
import BuildRoutine from "@/components/home/BuildRoutine";
import Newsletter from "@/components/home/Newsletter";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "LUMÉ SKIN — Premium Clean Beauty | Skin Science, Simplified",
  description:
    "Discover LUMÉ SKIN — science-backed, cruelty-free skincare formulated with clinically proven ingredients. Free shipping over $65. Shop our best-selling Vitamin C Serum, Retinol Night Cream & more.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProductScrollShowcase />
      <LampShowcase />
      <TrustBar />
      <Marquee />
      <FeaturedCollections />
      <BestSellers />
      <IngredientStory />
      <RealResults />
      <Testimonials />
      <PressSection />
      <BuildRoutine />
      <Newsletter />
    </>
  );
}
