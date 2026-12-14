import Collections from "@/components/Collections";
import DoodlePattern from "@/components/DoodlePattern";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProductCatalog from "@/components/ProductCatalog";
import QuickListBuilder from "@/components/QuickListBuilder";
import { QuickListProvider } from "@/components/QuickListContext";
import Reviews from "@/components/Reviews";
import VisitStore from "@/components/VisitStore";

export default function HomePage() {
  return (
    <div className="relative flex min-h-screen flex-col bg-[#FAF8F5]">
      <DoodlePattern />
      <Header />
      <main className="relative z-10 flex-1">
        <Hero />
        <Collections />
        <QuickListProvider>
          <ProductCatalog />
          <QuickListBuilder />
        </QuickListProvider>
        <Reviews />
        <VisitStore />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
