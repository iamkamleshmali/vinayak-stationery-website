"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { Check, MessageCircle, Plus, Tag, X } from "lucide-react";
import WhatsAppLink from "@/components/WhatsAppLink";
import { useQuickList } from "@/components/QuickListContext";
import { CATEGORY_THEME, type CatalogProduct } from "@/data/products";
import { buildWhatsAppUrl } from "@/data/store";

interface ProductModalProps {
  product: CatalogProduct | null;
  onClose: () => void;
  onAddedToQuickList?: (productName: string) => void;
}

export default function ProductModal({
  product,
  onClose,
  onAddedToQuickList,
}: ProductModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const { addItem } = useQuickList();

  useEffect(() => {
    if (!product) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previouslyFocused?.focus?.();
    };
  }, [product, onClose]);

  if (!product) return null;

  const theme = CATEGORY_THEME[product.category];
  const whatsappHref = buildWhatsAppUrl(
    `Hi Vinayak Stationery! Please share exact price and availability for: ${product.name} (${product.priceLabel}).`
  );

  function handleAddQuickList() {
    if (!product) return;
    addItem(product.name);
    onAddedToQuickList?.(product.name);
    onClose();
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#132B27]/65 p-4 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E6E0D6] bg-[#FAF8F5] shadow-2xl">
        {/* Close Button */}
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute right-3.5 top-3.5 z-10 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#E6E0D6] bg-white/95 text-[#1B3B36] shadow-sm transition-colors hover:bg-[#F7EFE6]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {/* 4:3 Product Photo */}
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F7EFE6]">
          <Image
            src={product.image}
            alt={`${product.name} available at Vinayak Stationery and Gifts Shop`}
            fill
            sizes="(max-width: 768px) 100vw, 672px"
            className="object-cover"
          />
          <div className="absolute bottom-3 left-3 flex flex-wrap items-center gap-2">
            <span
              style={{ backgroundColor: theme.pillBg, color: theme.pillText }}
              className="rounded-full border border-[#E6E0D6] px-3 py-1 text-xs font-bold shadow-2xs"
            >
              {product.category} • {product.subCategory}
            </span>
            <span className="rounded-full bg-[#1B3B36] px-3 py-1 text-xs font-semibold text-white shadow-2xs">
              {product.badge}
            </span>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
            <h3
              id="product-modal-title"
              className="font-serif text-2xl font-semibold text-[#1B3B36] sm:text-3xl"
            >
              {product.name}
            </h3>
            <div className="shrink-0 sm:text-right">
              <span className="inline-block rounded-full bg-[#F7EFE6] px-4 py-1.5 text-sm font-bold text-[#9A652A]">
                {product.priceLabel}
              </span>
              <p className="mt-1 text-[11px] font-medium text-[#5C6663]">
                Prices vary by brand &amp; size
              </p>
            </div>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-[#2E3A37] sm:text-base">
            {product.shortDescription}
          </p>

          {/* Bulleted Highlights */}
          <div className="mt-5 rounded-xl border border-[#E6E0D6] bg-white p-4 sm:p-5">
            <p className="text-xs font-bold tracking-wider text-[#9A652A] uppercase">
              Product Highlights
            </p>
            <ul className="mt-3 space-y-2">
              {product.highlights.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-2.5 text-sm text-[#1B3B36]"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]"
                    aria-hidden="true"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Available Brands */}
          <div className="mt-5">
            <p className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#5C6663] uppercase">
              <Tag className="h-3.5 w-3.5 text-[#9A652A]" aria-hidden="true" />
              <span>Brands Available</span>
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {product.brandsAvailable.map((brand) => (
                <span
                  key={brand}
                  className="rounded-full border border-[#E6E0D6] bg-white px-3 py-1 text-xs font-semibold text-[#1B3B36]"
                >
                  {brand}
                </span>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="mt-7 flex flex-col gap-3 border-t border-[#E6E0D6] pt-6 sm:flex-row">
            <WhatsAppLink
              href={whatsappHref}
              trackingSource={`modal_order_${product.slug}`}
              className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-[#15803D] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#166534]"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Ask Exact Price / Order on WhatsApp</span>
            </WhatsAppLink>

            <button
              type="button"
              onClick={handleAddQuickList}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#1B3B36] bg-white px-5 py-3 text-sm font-semibold text-[#1B3B36] transition-colors hover:bg-[#F7EFE6]"
            >
              <Plus className="h-4 w-4 shrink-0 text-[#9A652A]" aria-hidden="true" />
              <span>+ Add to Quick-List</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
