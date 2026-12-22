import { MessageCircle } from "lucide-react";
import WhatsAppLink from "@/components/WhatsAppLink";
import { STORE_INFO } from "@/data/store";

export default function FloatingWhatsApp() {
  return (
    <WhatsAppLink
      href={STORE_INFO.whatsappBase}
      trackingSource="floating_whatsapp_button"
      ariaLabel="Chat on WhatsApp with Vinayak Stationery and Gifts Shop"
      className="nb-press fixed bottom-6 right-6 z-40 hidden min-h-[48px] items-center gap-2 rounded-xl border-[3px] border-[#111111] bg-[#69F0AE] px-5 py-3 text-sm font-extrabold text-[#111111] md:inline-flex"
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span>Chat on WhatsApp</span>
    </WhatsAppLink>
  );
}
