"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import {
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
  type ProductCategory,
} from "@/data/products";
import { buildWhatsAppUrl } from "@/data/store";

type FilterOption = "All" | ProductCategory;

export default function ProductCatalog() {
  const [selectedCategory, setSelectedCategory] = useState<FilterOption>("All");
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

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        product.name.toLowerCase().includes(q) ||
        product.subCategory.toLowerCase().includes(q) ||
        product.shortDescription.toLowerCase().includes(q) ||
        product.brandsAvailable.some((b) => b.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, searchQuery]);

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
      className="relative z-10 scroll-mt-20 border-t border-[#E6E0D6] bg-white/60 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.16em] text-[#9A652A] uppercase">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                In-Store Signature Selection
              </span>
              <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#1B3B36] sm:text-4xl">
                Browse Our 24-Item Product Catalog
              </h2>
              <p className="mt-3 text-base text-[#3F4A47]">
                Search by product, brand, or category. View full details or
                order directly on WhatsApp—prices vary by brand &amp; size.
              </p>
            </div>

            {/* Instant Search Input */}
            <div className="w-full lg:w-80">
              <label htmlFor="catalog-search" className="sr-only">
                Search products, brands, or categories
              </label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5C6663]"
                  aria-hidden="true"
                />
                <input
                  id="catalog-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Classmate, Bella Vita, UNO..."
                  className="min-h-[44px] w-full rounded-full border border-[#E6E0D6] bg-white pl-10 pr-10 text-sm text-[#1C2523] placeholder:text-[#66706D] shadow-2xs focus:border-[#1B3B36] focus:outline-none focus:ring-2 focus:ring-[#1B3B36]/15"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search"
                    className="absolute right-2 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-[#5C6663] hover:bg-[#F7EFE6] hover:text-[#1B3B36]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Category Filter Pills with Item Counts */}
        <div
          role="tablist"
          aria-label="Filter product catalog by category"
          className="mt-8 flex flex-wrap gap-2.5"
        >
          {filterOptions.map((option) => {
            const isActive = selectedCategory === option;
            return (
              <button
                key={option}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setSelectedCategory(option)}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 sm:px-5 sm:text-sm ${
                  isActive
                    ? "bg-[#1B3B36] text-[#FAF8F5] shadow-sm"
                    : "border border-[#E6E0D6] bg-white text-[#1B3B36] hover:border-[#C88A4B] hover:bg-[#F7EFE6]"
                }`}
              >
                <span>{option}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-[#F7EFE6] text-[#9A652A]"
                  }`}
                >
                  {categoryCounts[option]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Added-to-Quick-List Feedback Banner */}
        {toastProduct && (
          <div
            role="status"
            className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#15803D]/30 bg-[#EEF3F0] px-5 py-3 text-sm text-[#1B3B36]"
          >
            <div className="flex items-center gap-2 font-semibold">
              <CheckCircle2
                className="h-4 w-4 shrink-0 text-[#15803D]"
                aria-hidden="true"
              />
              <span>
                Added <strong>{toastProduct}</strong> to your Quick-List!
              </span>
            </div>
            <a
              href="#quick-order"
              className="inline-flex min-h-[36px] items-center rounded-full bg-[#1B3B36] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#132B27]"
            >
              View &amp; Send List ↓
            </a>
          </div>
        )}

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-[#E6E0D6] bg-[#FAF8F5] p-10 text-center">
            <p className="font-serif text-xl font-semibold text-[#1B3B36]">
              No matching products found
            </p>
            <p className="mt-2 text-sm text-[#4A5552]">
              Try another keyword or ask our shop directly on WhatsApp—we stock
              thousands of items in-store.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setSearchQuery("");
              }}
              className="mt-5 inline-flex min-h-[44px] items-center rounded-full bg-[#1B3B36] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#132B27]"
            >
              Show All 24 Products
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => {
              const theme = CATEGORY_THEME[product.category];
              const orderHref = buildWhatsAppUrl(
                `Hi Vinayak Stationery! I would like to order or check price for: ${product.name} (${product.priceLabel}).`
              );

              return (
                <article
                  key={product.id}
                  style={{ backgroundColor: theme.surfaceBg }}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#E6E0D6] shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                >
                  {/* 4:3 Product Photo */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-white">
                    <Image
                      src={product.image}
                      alt={`${product.name} — ${product.subCategory} at Vinayak Stationery and Gifts Shop`}
                      width={640}
                      height={480}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-[#1B3B36]/92 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-xs">
                      {product.badge}
                    </span>
                    <span
                      style={{
                        backgroundColor: theme.pillBg,
                        color: theme.pillText,
                      }}
                      className="absolute right-3 top-3 rounded-full border border-[#E6E0D6] px-3 py-1 text-[11px] font-bold"
                    >
                      {product.category}
                    </span>
                  </div>

                  {/* Card Details */}
                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <p className="text-[11px] font-bold tracking-wider text-[#9A652A] uppercase">
                        {product.subCategory}
                      </p>
                      <h3 className="mt-1 font-serif text-xl font-semibold leading-snug text-[#1B3B36]">
                        {product.name}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#3F4A47]">
                        {product.shortDescription}
                      </p>
                    </div>

                    <div className="mt-5 border-t border-[#1B3B36]/10 pt-4">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-base font-bold text-[#1B3B36]">
                          {product.priceLabel}
                        </span>
                        <span className="text-[11px] font-medium text-[#5C6663]">
                          Prices vary by brand &amp; size
                        </span>
                      </div>

                      <div className="mt-4 grid grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={() => setActiveProduct(product)}
                          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-[#1B3B36]/30 bg-white px-4 py-2 text-xs font-semibold text-[#1B3B36] transition-colors hover:border-[#1B3B36] hover:bg-[#FAF8F5] sm:text-sm"
                        >
                          <Eye className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>Details</span>
                        </button>

                        <WhatsAppLink
                          href={orderHref}
                          trackingSource={`catalog_order_${product.slug}`}
                          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-[#15803D] px-4 py-2 text-xs font-semibold text-white shadow-2xs transition-colors hover:bg-[#166534] sm:text-sm"
                        >
                          <MessageCircle
                            className="h-4 w-4 shrink-0"
                            aria-hidden="true"
                          />
                          <span>Order</span>
                        </WhatsAppLink>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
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
