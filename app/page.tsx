import type { Metadata } from "next";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import HighlightsSection from "./components/HighlightsSection";
import AboutSection from "./components/AboutSection";
import ProductsSection from "./components/ProductsSection";
import MaterialsSection from "./components/MaterialsSection";
import HomeManufacturingSection from "./components/HomeManufacturingSection";
import CommitmentSection from "./components/CommitmentSection";
import IndustriesSection from "./components/IndustriesSection";
import HomeWhyChooseSection from "./components/HomeWhyChooseSection";
import HomeQuoteSection from "./components/HomeQuoteSection";
import HomeFaqSection from "./components/HomeFaqSection";
import Footer from "./components/Footer";
import { homeDescription, homeSchema, homeTitle, homeUrl } from "./lib/homeContent";

export const metadata: Metadata = {
  metadataBase: new URL(homeUrl),
  title: homeTitle,
  description: homeDescription,
  alternates: { canonical: homeUrl },
  openGraph: {
    title: homeTitle,
    description: homeDescription,
    url: homeUrl,
    type: "website",
  },
};

export default function Home() {
  return (
    <div className="min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema).replace(/</g, "\\u003c") }} />
      <Navbar />
      <main>
        <HeroSection />
        <HighlightsSection />
        <AboutSection />
        <ProductsSection />
        <MaterialsSection />
        <HomeManufacturingSection />
        <CommitmentSection />
        <IndustriesSection />
        <HomeWhyChooseSection />
        <HomeQuoteSection />
        <HomeFaqSection />
      </main>
      <Footer />
    </div>
  );
}
