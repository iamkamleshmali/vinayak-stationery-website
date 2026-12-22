"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpDown,
  CheckCircle2,
  Eye,
  MessageCircle,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import ProductModal from "@/components/ProductModal";
import Reveal from "@/components/Reveal";
import WhatsAppLink from "@/components/WhatsAppLink";
import {
  CATEGORY_THEME,
  PRODUCT_CATEGORIES,
  PRODUCTS,
  type CatalogProduct,
  type ProductBadge,
  type ProductCategory,
} from "@/data/products";
import { buildWhatsAppUrl } from "@/data/store";

type FilterOption = "All" | ProductCategory;
type QuickSortOption = "all" | "bestsellers" | "popular" | "new" | "az";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://vinayak-stationery-gift-shop.vercel.app";

const PREVIEW_PRODUCT_IDS = new Set([
  "st-1", // Stationery Bestseller
  "st-4", // Stationery Bestseller
  "gf-1", // Gifts Bestseller
  "gf-4", // Gifts Bestseller
  "cs-1", // Cosmetics Bestseller
  "gm-1", // Games Bestseller
]);

const QUICK_SORT_OPTIONS: { id: QuickSortOption; label: string }[] = [
  { id: "all", label: "All Items" },
  { id: "bestsellers", label: "Bestsellers" },
  { id: "popular", label: "Popular" },
  { id: "new", label: "New" },
  { id: "az", label: "A–Z" },
];

const BADGE_STYLES: Record<ProductBadge, string> = {
  Bestseller: "bg-[#111111] text-[#FFE55C]",
  Popular: "bg-[#FFFDF5] text-[#111111]",
  New: "bg-[#111111] text-[#69F0AE]",
  "In Stock": "bg-[#FFFDF5] text-[#111111]",
};

interface ProductCatalogProps {
  mode?: "preview" | "full";
}

export default function ProductCatalog({
  mode = "full",
}: ProductCatalogProps) {
  const isPreview = mode === "preview";
  const [selectedCategory, setSelectedCategory] = useState<FilterOption>("All");
  const [quickSort, setQuickSort] = useState<QuickSortOption>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeProduct, setActiveProduct] = useState<CatalogProduct | null>(
    null
  );
  const [toastProduct, setToastProduct] = useState<string | null>(null);

  const categoryCounts = useMemo(() => {
    const counts: Record<FilterOption, number> = {
      All: PRODUCTS.length,
      Stationery: 0,
      Gifts: 0,
      Cosmetics: 0,
      Games: 0,
    };
    for (const item of PRODUCTS) {
      counts[item.category] += 1;
    }
    return counts;
  }, []);

  const displayedProducts = useMemo(() => {
    if (isPreview) {
      return PRODUCTS.filter((product) => PREVIEW_PRODUCT_IDS.has(product.id));
    }

    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;
      if (!matchesCategory) return false;

      if (quickSort === "bestsellers" && product.badge !== "Bestseller") {
        return false;
      }
      if (quickSort === "popular" && product.badge !== "Popular") {
        return false;
      }
      if (quickSort === "new" && product.badge !== "New") {
        return false;
      }

      if (!q) return true;
      return (
        product.name.toLowerCase().includes(q) ||
        product.subCategory.toLowerCase().includes(q) ||
        product.shortDescription.toLowerCase().includes(q) ||
        product.brandsAvailable.some((b) => b.toLowerCase().includes(q))
      );
    });

    if (quickSort === "az") {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    return list;
  }, [isPreview, selectedCategory, quickSort, searchQuery]);

  function handleAddedToast(name: string) {
    setToastProduct(name);
    setTimeout(() => {
      setToastProduct((curr) => (curr === name ? null : curr));
    }, 4500);
  }

  const filterOptions: FilterOption[] = ["All", ...PRODUCT_CATEGORIES];

  return (
    <section
      id="products"
      className="relative z-10 scroll-mt-20 border-b-[3px] border-[#111111] bg-[#FFFDF5]/80 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading + Optional Search Bar */}
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#111111] bg-[#FFE55C] px-3 py-1 font-mono text-xs font-bold tracking-wider text-[#111111] uppercase shadow-[2px_2px_0px_#111111]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                {isPreview
                  ? "Featured Store Picks"
                  : "In-Store Signature Selection"}
              </span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#111111] sm:text-4xl">
                {isPreview
                  ? "Popular Picks Across 4 Categories"
                  : "Browse Our 24-Item Product Catalog"}
              </h2>
              <p className="mt-2.5 text-base font-medium text-[#222222]">
                {isPreview
                  ? "A quick peek at our bestselling stationery, gifts, cosmetics & games. Tap Details or Ask on WhatsApp."
                  : "Search by product, brand, or category. Tap Details to add to your Quick-List or Ask on WhatsApp with the product photo."}
              </p>
            </div>

            {!isPreview && (
              <div className="w-full lg:w-88">
                <label htmlFor="catalog-search" className="sr-only">
                  Search products, brands, or categories
                </label>
                <div className="relative">
                  <Search
                    className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#111111]"
                    aria-hidden="true"
                  />
                  <input
                    id="catalog-search"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search Classmate, Bella Vita, UNO..."
                    className="min-h-[48px] w-full rounded-xl border-[3px] border-[#111111] bg-white pl-11 pr-11 text-sm font-semibold text-[#111111] placeholder:text-[#555555] shadow-[4px_4px_0px_#111111] focus:bg-[#FFFDF5] focus:outline-none focus:ring-2 focus:ring-[#111111]"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      aria-label="Clear search"
                      className="absolute right-2.5 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg border-2 border-[#111111] bg-[#FFE55C] text-[#111111] hover:bg-[#FF8A80]"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </Reveal>

        {/* Full Catalog Controls: Sticky Category Pills + Quick Filter/Sort */}
        {!isPreview && (
          <>
            <div className="sticky top-[70px] z-30 -mx-4 mt-7 border-y-[3px] border-[#111111] bg-[#FFFDF5]/95 px-4 py-3 backdrop-blur-sm sm:mx-0 sm:rounded-2xl sm:border-[3px] sm:px-4 sm:shadow-[4px_4px_0px_#111111]">
              <div
                role="tablist"
                aria-label="Filter product catalog by category"
                className="flex flex-nowrap items-center gap-2.5 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0"
              >
                {filterOptions.map((option) => {
                  const isActive = selectedCategory === option;
                  const stickerBg =
                    option === "All"
                      ? isActive
                        ? "#111111"
                        : "#FFFFFF"
                      : CATEGORY_THEME[option].pillBg;

                  return (
                    <button
                      key={option}
                      role="tab"
                      aria-selected={isActive}
                      type="button"
                      onClick={() => setSelectedCategory(option)}
                      style={{ backgroundColor: stickerBg }}
                      className={`inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-full border-2 border-[#111111] px-4 py-1.5 text-xs font-extrabold transition-all duration-150 sm:text-sm ${
                        option === "All" && isActive
                          ? "text-[#FFE55C] shadow-[2px_2px_0px_#FFE55C]"
                          : isActive
                            ? "translate-x-[1px] translate-y-[1px] text-[#111111] shadow-[2px_2px_0px_#111111] ring-2 ring-[#111111]"
                            : "text-[#111111] shadow-[3px_3px_0px_#111111] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_#111111]"
                      }`}
                    >
                      <span>{option}</span>
                      <span
                        className={`rounded-full border border-[#111111] px-2 py-0.5 font-mono text-[11px] font-bold ${
                          option === "All" && isActive
                            ? "bg-[#FFE55C] text-[#111111]"
                            : "bg-white text-[#111111]"
                        }`}
                      >
                        {categoryCounts[option]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-extrabold tracking-wider text-[#111111] uppercase">
                  <ArrowUpDown className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Filter / Sort:</span>
                </span>
                {QUICK_SORT_OPTIONS.map((opt) => {
                  const active = quickSort === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setQuickSort(opt.id)}
                      className={`inline-flex min-h-[36px] items-center rounded-lg border-2 border-[#111111] px-3 py-1 font-mono text-xs font-bold transition-all ${
                        active
                          ? "bg-[#111111] text-[#FFE55C] shadow-[2px_2px_0px_#FFE55C]"
                          : "bg-white text-[#111111] shadow-[2px_2px_0px_#111111] hover:bg-[#FFE55C]"
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              <span className="font-mono text-xs font-bold text-[#333333]">
                Showing {displayedProducts.length} of {PRODUCTS.length} items
              </span>
            </div>
          </>
        )}

        {/* Added-to-Quick-List Feedback Banner */}
        {toastProduct && (
          <div
            role="status"
            className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border-[3px] border-[#111111] bg-[#69F0AE] px-5 py-3 text-sm font-bold text-[#111111] shadow-[4px_4px_0px_#111111]"
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>
                Added <strong>{toastProduct}</strong> to your Quick-List!
              </span>
            </div>
            <Link
              href="/#quick-order"
              className="nb-press inline-flex min-h-[38px] items-center rounded-xl border-2 border-[#111111] bg-[#FFFDF5] px-4 py-1.5 text-xs font-extrabold text-[#111111]"
            >
              View &amp; Send List
            </Link>
          </div>
        )}

        {/* Product Grid */}
        {displayedProducts.length === 0 ? (
          <div className="mt-10 rounded-2xl border-[3px] border-[#111111] bg-white p-10 text-center shadow-[4px_4px_0px_#111111]">
            <p className="text-2xl font-extrabold text-[#111111]">
              No matching products found
            </p>
            <p className="mt-2 text-sm font-medium text-[#222222]">
              Try another keyword or ask our shop directly on WhatsApp—we stock
              thousands of items in-store.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setQuickSort("all");
                setSearchQuery("");
              }}
              className="nb-press mt-5 inline-flex min-h-[44px] items-center rounded-xl border-2 border-[#111111] bg-[#FFE55C] px-6 py-2.5 text-sm font-extrabold text-[#111111]"
            >
              Show All 24 Products
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {displayedProducts.map((product) => {
              const theme = CATEGORY_THEME[product.category];
              const productImageUrl = `${SITE_URL}${product.image}`;
              const orderHref = buildWhatsAppUrl(
                `Hi Vinayak Stationery! Please share price & availability for:\n*${product.name}* (${product.category})\nPhoto: ${productImageUrl}`
              );

              return (
                <article
                  key={product.id}
                  className="nb-press group flex flex-col overflow-hidden rounded-2xl border-[3px] border-[#111111] bg-white"
                >
                  {/* Category Sticker Top Header Strip */}
                  <div
                    style={{ backgroundColor: theme.pillBg }}
                    className="flex items-center justify-between gap-2 border-b-[3px] border-[#111111] px-4 py-2.5"
                  >
                    <span className="font-mono text-xs font-extrabold tracking-wider text-[#111111] uppercase">
                      {product.category}
                    </span>
                    <span
                      className={`rounded-md border-2 border-[#111111] px-2.5 py-0.5 font-mono text-[11px] font-extrabold uppercase shadow-[2px_2px_0px_#111111] ${BADGE_STYLES[product.badge]}`}
                    >
                      {product.badge}
                    </span>
                  </div>

                  {/* 4:3 Product Photo */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden border-b-[3px] border-[#111111] bg-[#FFFDF5]">
                    <Image
                      src={product.image}
                      alt={`${product.name} — ${product.subCategory} at Vinayak Stationery and Gifts Shop`}
                      width={640}
                      height={480}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  {/* Card Details */}
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <p className="font-mono text-[11px] font-bold tracking-wider text-[#444444] uppercase">
                        {product.subCategory}
                      </p>
                      <h3 className="mt-1 text-xl font-extrabold leading-snug text-[#111111]">
                        {product.name}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm font-medium leading-relaxed text-[#222222]">
                        {product.shortDescription}
                      </p>
                    </div>

                    <div className="mt-5 border-t-2 border-dashed border-[#111111]/30 pt-4">
                      <div className="grid grid-cols-5 gap-2.5">
                        <button
                          type="button"
                          onClick={() => setActiveProduct(product)}
                          className="col-span-2 inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border-2 border-[#111111] bg-[#FFFDF5] px-3 py-2 text-xs font-extrabold text-[#111111] shadow-[2px_2px_0px_#111111] transition-all hover:bg-[#FFE55C] active:translate-x-[1px] active:translate-y-[1px] sm:text-sm"
                        >
                          <Eye className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>Details</span>
                        </button>

                        <WhatsAppLink
                          href={orderHref}
                          trackingSource={`catalog_order_${product.slug}`}
                          className="col-span-3 inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border-2 border-[#111111] bg-[#69F0AE] px-3 py-2 text-xs font-extrabold text-[#111111] shadow-[2px_2px_0px_#111111] transition-all hover:bg-[#4ADE80] active:translate-x-[1px] active:translate-y-[1px] sm:text-sm"
                        >
                          <MessageCircle
                            className="h-4 w-4 shrink-0"
                            aria-hidden="true"
                          />
                          <span>Ask on WhatsApp</span>
                        </WhatsAppLink>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Homepage Preview CTA to Full Catalog */}
        {isPreview && (
          <div className="mt-10 flex justify-center">
            <Link
              href="/products"
              className="nb-press inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-xl border-[3px] border-[#111111] bg-[#FFE55C] px-8 py-3.5 text-base font-extrabold text-[#111111]"
            >
              <span>View All 24 Products</span>
              <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>

      {/* Product Detail Modal */}
      <ProductModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAddedToQuickList={handleAddedToast}
      />
    </section>
  );
}
