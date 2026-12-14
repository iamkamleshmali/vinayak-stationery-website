import { MessageCircle } from "lucide-react";
import WhatsAppLink from "@/components/WhatsAppLink";
import { STORE_INFO } from "@/data/store";

export default function FloatingWhatsApp() {
  return (
    <WhatsAppLink
      href={STORE_INFO.whatsappBase}
      trackingSource="floating_whatsapp_button"
      ariaLabel="Chat on WhatsApp with Vinayak Stationery and Gifts Shop"
      className="fixed bottom-4 right-4 z-40 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#15803D] px-4 py-3 text-sm font-semibold text-white shadow-lg ring-2 ring-[#FAF8F5] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#166534] hover:shadow-xl sm:bottom-6 sm:right-6 sm:px-5"
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span>Chat on WhatsApp</span>
    </WhatsAppLink>
  );
}
