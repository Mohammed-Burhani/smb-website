import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductListingSection from "../components/ProductListingSection";
import {
  ProductHubBreadcrumb,
  ProductHubHero,
  ProductHubCustomOrders,
  ProductHubManufacturing,
  ProductHubIndustries,
  ProductHubReasons,
  ProductHubQuoteGuide,
  ProductHubFaq,
  ProductHubFinalCta,
} from "../components/ProductHubSections";
import {
  productsHubTitle,
  productsHubDescription,
  productsHubUrl,
  productsBreadcrumbSchema,
} from "../lib/productsHubContent";

export const metadata: Metadata = {
  title: productsHubTitle,
  description: productsHubDescription,
  alternates: { canonical: productsHubUrl },
};

export default function ProductsPage() {
  return (
    <div className="min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productsBreadcrumbSchema).replace(/</g, "\\u003c") }} />
      <Navbar />
      <ProductHubBreadcrumb />
      <main>
        <ProductHubHero />
        <ProductListingSection />
        <ProductHubCustomOrders />
        <ProductHubManufacturing />
        <ProductHubIndustries />
        <ProductHubReasons />
        <ProductHubQuoteGuide />
        <ProductHubFaq />
        <ProductHubFinalCta />
      </main>
      <Footer />
    </div>
  );
}
