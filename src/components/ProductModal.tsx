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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111111]/70 p-4 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border-[3px] border-[#111111] bg-[#FFFDF5] shadow-[6px_6px_0px_#111111]">
        {/* Top Category Sticker Strip */}
        <div
          style={{ backgroundColor: theme.pillBg }}
          className="flex items-center justify-between gap-2 border-b-[3px] border-[#111111] px-5 py-3"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs font-extrabold tracking-wider text-[#111111] uppercase">
              {product.category} • {product.subCategory}
            </span>
            <span className="rounded-md border-2 border-[#111111] bg-[#111111] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#FFE55C] uppercase">
              {product.badge}
            </span>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close product details"
            className="nb-press inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl border-2 border-[#111111] bg-white text-[#111111]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* 4:3 Product Photo */}
        <div className="relative aspect-[4/3] w-full overflow-hidden border-b-[3px] border-[#111111] bg-white">
          <Image
            src={product.image}
            alt={`${product.name} available at Vinayak Stationery and Gifts Shop`}
            fill
            sizes="(max-width: 768px) 100vw, 672px"
            className="object-cover"
          />
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
            <h3
              id="product-modal-title"
              className="text-2xl font-extrabold text-[#111111] sm:text-3xl"
            >
              {product.name}
            </h3>
            <div className="shrink-0 sm:text-right">
              <span className="inline-block rounded-lg border-2 border-[#111111] bg-[#FFE55C] px-4 py-1.5 font-mono text-sm font-extrabold text-[#111111] shadow-[2px_2px_0px_#111111]">
                {product.priceLabel}
              </span>
              <p className="mt-1.5 font-mono text-[11px] font-bold text-[#444444]">
                Prices vary by brand &amp; size
              </p>
            </div>
          </div>

          <p className="mt-3 text-sm font-medium leading-relaxed text-[#222222] sm:text-base">
            {product.shortDescription}
          </p>

          {/* Bulleted Highlights */}
          <div className="mt-5 rounded-xl border-2 border-[#111111] bg-white p-4 shadow-[3px_3px_0px_#111111] sm:p-5">
            <p className="font-mono text-xs font-extrabold tracking-wider text-[#111111] uppercase">
              Product Highlights
            </p>
            <ul className="mt-3 space-y-2">
              {product.highlights.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-2.5 text-sm font-medium text-[#111111]"
                >
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded border border-[#111111] bg-[#69F0AE]">
                    <Check className="h-3.5 w-3.5 text-[#111111]" aria-hidden="true" />
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Available Brands */}
          <div className="mt-5">
            <p className="inline-flex items-center gap-1.5 font-mono text-xs font-extrabold tracking-wider text-[#111111] uppercase">
              <Tag className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Brands Available</span>
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {product.brandsAvailable.map((brand) => (
                <span
                  key={brand}
                  className="rounded-full border-2 border-[#111111] bg-white px-3 py-1 text-xs font-bold text-[#111111] shadow-[2px_2px_0px_#111111]"
                >
                  {brand}
                </span>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="mt-7 flex flex-col gap-3 border-t-2 border-dashed border-[#111111]/30 pt-6 sm:flex-row">
            <WhatsAppLink
              href={whatsappHref}
              trackingSource={`modal_order_${product.slug}`}
              className="nb-press inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl border-2 border-[#111111] bg-[#69F0AE] px-5 py-3 text-sm font-extrabold text-[#111111]"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Ask Exact Price / Order on WhatsApp</span>
            </WhatsAppLink>

            <button
              type="button"
              onClick={handleAddQuickList}
              className="nb-press inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border-2 border-[#111111] bg-[#FFE55C] px-5 py-3 text-sm font-extrabold text-[#111111]"
            >
              <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>+ Add to Quick-List</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
