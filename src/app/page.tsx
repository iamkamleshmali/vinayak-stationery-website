import BulkOrderBanner from "@/components/BulkOrderBanner";
import DoodlePattern from "@/components/DoodlePattern";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import MobileBottomNav from "@/components/MobileBottomNav";
import ProductCatalog from "@/components/ProductCatalog";
import QuickListBuilder from "@/components/QuickListBuilder";
import { QuickListProvider } from "@/components/QuickListContext";
import Reviews from "@/components/Reviews";
import TopMarquee from "@/components/TopMarquee";
import VisitStore from "@/components/VisitStore";

export default function HomePage() {
  return (
    <div className="relative flex min-h-screen flex-col">
      <DoodlePattern />
      <TopMarquee />
      <Header />
      <QuickListProvider>
        <main className="relative z-10 flex-1">
          <Hero />
          <QuickListBuilder />
          <ProductCatalog mode="preview" />
          <BulkOrderBanner />
          <Reviews />
          <VisitStore />
        </main>
        <Footer />
        <FloatingWhatsApp />
        <MobileBottomNav />
      </QuickListProvider>
    </div>
  );
}
