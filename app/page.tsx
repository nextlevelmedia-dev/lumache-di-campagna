import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { ProblemSolution } from "@/components/sections/ProblemSolution";
import { BenefitsShowcase } from "@/components/sections/BenefitsShowcase";
import { DifferentiatorsOrbit } from "@/components/sections/DifferentiatorsOrbit";
import { CinematicSnail } from "@/components/sections/CinematicSnail";
import { ZoomGallery } from "@/components/sections/ZoomGallery";
import { ProductsGrid } from "@/components/sections/ProductsGrid";
import { Allevamento } from "@/components/sections/Allevamento";
import { ChiSiamo } from "@/components/sections/ChiSiamo";
import { FAQ } from "@/components/sections/FAQ";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <CinematicSnail />
        <ProblemSolution />
        <BenefitsShowcase />
        <DifferentiatorsOrbit />
        <ZoomGallery />
        <ProductsGrid />
        <Allevamento />
        <ChiSiamo />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}