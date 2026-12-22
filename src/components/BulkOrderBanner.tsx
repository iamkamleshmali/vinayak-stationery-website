import { Gift, MessageCircle, NotebookPen } from "lucide-react";
import Reveal from "@/components/Reveal";
import WhatsAppLink from "@/components/WhatsAppLink";
import { buildWhatsAppUrl } from "@/data/store";

export default function BulkOrderBanner() {
  const bulkWhatsAppUrl = buildWhatsAppUrl(
    "Hi Vinayak Stationery! I need a quick quote for Birthday Return Gifts / School Book List. Sharing my list/photo here:"
  );

  return (
    <section className="relative z-10 border-b-[3px] border-[#111111] bg-[#FFFDF5] py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border-[3px] border-[#111111] bg-[#FFE55C] p-6 shadow-[6px_6px_0px_#111111] sm:p-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#111111] bg-[#FF8A80] px-3 py-1 font-mono text-xs font-extrabold text-[#111111] uppercase">
                  <Gift className="h-3.5 w-3.5" aria-hidden="true" />
                  Bulk &amp; Return Gifts
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#111111] bg-[#82B1FF] px-3 py-1 font-mono text-xs font-extrabold text-[#111111] uppercase">
                  <NotebookPen className="h-3.5 w-3.5" aria-hidden="true" />
                  School Book Lists
                </span>
              </div>

              <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-[#111111] sm:text-3xl">
                Birthday Return Gifts ya School Book List? Photo ya list
                WhatsApp pe bhejo, quote 10 min mein!
              </h2>
              <p className="mt-2 text-sm font-semibold text-[#111111] sm:text-base">
                Wholesale &amp; retail rates on 10+ party return gift packs,
                complete class book/notebook sets, and office supplies.
              </p>
            </div>

            <WhatsAppLink
              href={bulkWhatsAppUrl}
              trackingSource="bulk_school_list_banner"
              className="nb-press inline-flex min-h-[52px] w-full shrink-0 items-center justify-center gap-2.5 rounded-xl border-[3px] border-[#111111] bg-[#69F0AE] px-6 py-3.5 text-sm font-extrabold text-[#111111] lg:w-auto lg:text-base"
            >
              <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>Send Photo / List on WhatsApp</span>
            </WhatsAppLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
