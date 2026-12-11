import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Collections from "@/components/Collections";
import QuickListBuilder from "@/components/QuickListBuilder";
import Reviews from "@/components/Reviews";
import VisitStore from "@/components/VisitStore";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F5]">
      <Header />
      <main className="flex-1">
        <Hero />
        <Collections />
        <QuickListBuilder />
        <Reviews />
        <VisitStore />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
