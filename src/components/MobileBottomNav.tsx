"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ClipboardList, Home, MessageCircle, ShoppingBag } from "lucide-react";
import { useQuickList } from "@/components/QuickListContext";
import WhatsAppLink from "@/components/WhatsAppLink";
import { STORE_INFO } from "@/data/store";

export default function MobileBottomNav() {
  const { itemCount } = useQuickList();
  const router = useRouter();

  function handleQuickListClick() {
    const section = document.getElementById("quick-order");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      const input = document.getElementById("quick-list-items");
      if (input instanceof HTMLTextAreaElement) {
        setTimeout(() => {
          input.focus({ preventScroll: true });
        }, 350);
      }
      return;
    }
    router.push("/#quick-order");
  }

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t-[3px] border-[#111111] bg-[#FFFDF5] px-2 py-2 shadow-[0px_-4px_0px_#111111] md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-4 gap-1.5">
        <Link
          href="/"
          className="flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl border-2 border-transparent px-1 py-1 text-[11px] font-extrabold text-[#111111] active:border-[#111111] active:bg-[#FFE55C]"
        >
          <Home className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Home</span>
        </Link>

        <Link
          href="/products"
          className="flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl border-2 border-transparent px-1 py-1 text-[11px] font-extrabold text-[#111111] active:border-[#111111] active:bg-[#FF8A80]"
        >
          <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Products</span>
        </Link>

        <button
          type="button"
          onClick={handleQuickListClick}
          className="relative flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl border-2 border-[#111111] bg-[#FFE55C] px-1 py-1 text-[11px] font-extrabold text-[#111111] shadow-[2px_2px_0px_#111111] active:translate-x-[1px] active:translate-y-[1px]"
        >
          <ClipboardList className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Quick-List</span>
          {itemCount > 0 && (
            <span
              aria-label={`${itemCount} items in quick-list`}
              className="absolute -right-1 -top-1.5 inline-flex min-w-[20px] items-center justify-center rounded-full border-2 border-[#111111] bg-[#FF8A80] px-1 font-mono text-[10px] font-extrabold text-[#111111]"
            >
              {itemCount}
            </span>
          )}
        </button>

        <WhatsAppLink
          href={STORE_INFO.whatsappBase}
          trackingSource="mobile_bottom_nav_whatsapp"
          className="flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl border-2 border-[#111111] bg-[#69F0AE] px-1 py-1 text-[11px] font-extrabold text-[#111111] shadow-[2px_2px_0px_#111111] active:translate-x-[1px] active:translate-y-[1px]"
        >
          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>WhatsApp</span>
        </WhatsAppLink>
      </div>
    </nav>
  );
}
