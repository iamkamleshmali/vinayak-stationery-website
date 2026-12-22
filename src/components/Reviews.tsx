import { Award, ExternalLink, Quote, Star } from "lucide-react";
import Reveal from "@/components/Reveal";
import { CUSTOMER_REVIEWS, STORE_INFO } from "@/data/store";

const CARD_ACCENTS = ["#FF8A80", "#69F0AE", "#82B1FF"];

export default function Reviews() {
  const featuredReview =
    CUSTOMER_REVIEWS.find((r) => r.featured) ?? CUSTOMER_REVIEWS[0];
  const secondaryReviews = CUSTOMER_REVIEWS.filter(
    (r) => r.id !== featuredReview.id
  );

  return (
    <section
      id="reviews"
      className="relative z-10 scroll-mt-20 border-b-[3px] border-[#111111] bg-[#FFFDF5] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#111111] bg-[#FFE55C] px-4 py-1.5 shadow-[3px_3px_0px_#111111]">
                <div
                  className="flex items-center gap-0.5"
                  aria-label="5 out of 5 stars"
                >
                  {[...Array(5)].map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-4 w-4 fill-[#111111] text-[#111111]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <span className="font-mono text-xs font-extrabold text-[#111111] sm:text-sm">
                  {STORE_INFO.rating} ★ • {STORE_INFO.reviewCount}
                </span>
              </div>

              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#111111] sm:text-4xl">
                Loved by Families, Students &amp; Offices in Sector 14
              </h2>
              <p className="mt-2.5 max-w-2xl text-base font-medium text-[#222222]">
                Trusted by Kopar Khairane shoppers for wide variety across
                stationery, gifts, cosmetics, and toys—with fair pricing and
                friendly service.
              </p>
            </div>

            <a
              href={STORE_INFO.reviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="nb-press inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl border-2 border-[#111111] bg-[#111111] px-6 py-3 text-sm font-extrabold text-[#FFE55C]"
            >
              <span>Rate Us on Google</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        {/* Featured #1 Review: Kamlesh Mali */}
        <Reveal delayMs={60}>
          <article className="mt-10 overflow-hidden rounded-2xl border-[3px] border-[#111111] bg-white shadow-[6px_6px_0px_#111111]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b-[3px] border-[#111111] bg-[#FFE55C] px-6 py-3">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-md border-2 border-[#111111] bg-[#111111] px-3 py-1 font-mono text-xs font-bold text-[#FFE55C] uppercase">
                  <Award className="h-3.5 w-3.5" aria-hidden="true" />
                  Featured Review
                </span>
                <div
                  className="flex items-center gap-0.5"
                  aria-label="5 out of 5 stars"
                >
                  {[...Array(featuredReview.rating)].map((_, starIdx) => (
                    <Star
                      key={starIdx}
                      className="h-4 w-4 fill-[#111111] text-[#111111]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
              </div>
              <Quote className="h-6 w-6 text-[#111111]" aria-hidden="true" />
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-lg font-bold leading-relaxed text-[#111111] sm:text-xl">
                &ldquo;{featuredReview.quote}&rdquo;
              </p>

              <div className="mt-6 flex flex-col justify-between gap-1 border-t-2 border-dashed border-[#111111]/30 pt-4 sm:flex-row sm:items-center">
                <p className="text-lg font-extrabold text-[#111111]">
                  {featuredReview.author}
                </p>
                <p className="font-mono text-xs font-bold text-[#333333] sm:text-sm">
                  {featuredReview.context}
                </p>
              </div>
            </div>
          </article>
        </Reveal>

        {/* Remaining Customer Reviews */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {secondaryReviews.map((review, idx) => (
            <Reveal key={review.id} delayMs={120 + idx * 70}>
              <article className="nb-press flex h-full flex-col overflow-hidden rounded-2xl border-[3px] border-[#111111] bg-white">
                <div
                  style={{ backgroundColor: CARD_ACCENTS[idx % CARD_ACCENTS.length] }}
                  className="flex items-center justify-between border-b-[3px] border-[#111111] px-5 py-2.5"
                >
                  <div
                    className="flex items-center gap-0.5"
                    aria-label="5 stars"
                  >
                    {[...Array(review.rating)].map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        className="h-4 w-4 fill-[#111111] text-[#111111]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <Quote className="h-4 w-4 text-[#111111]" aria-hidden="true" />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <p className="text-sm font-semibold leading-relaxed text-[#111111] sm:text-[15px]">
                    &ldquo;{review.quote}&rdquo;
                  </p>

                  <div className="mt-6 border-t-2 border-dashed border-[#111111]/30 pt-4">
                    <p className="text-base font-extrabold text-[#111111]">
                      {review.author}
                    </p>
                    <p className="font-mono text-xs font-bold text-[#444444]">
                      {review.context}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
