import { MessageCircle } from "lucide-react";
import { STORE_INFO } from "@/data/store";

export default function FloatingWhatsApp() {
  return (
    <a
      href={STORE_INFO.whatsappBase}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with Vinayak Stationery and Gifts Shop"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1EBE5D] hover:shadow-xl sm:bottom-6 sm:right-6 sm:px-5 sm:py-3.5"
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span>Chat on WhatsApp</span>
    </a>
  );
}
