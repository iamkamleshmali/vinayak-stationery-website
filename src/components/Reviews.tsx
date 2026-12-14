import { Award, ExternalLink, Quote, Star } from "lucide-react";
import Reveal from "@/components/Reveal";
import { CUSTOMER_REVIEWS, STORE_INFO } from "@/data/store";

export default function Reviews() {
  const featuredReview =
    CUSTOMER_REVIEWS.find((r) => r.featured) ?? CUSTOMER_REVIEWS[0];
  const secondaryReviews = CUSTOMER_REVIEWS.filter(
    (r) => r.id !== featuredReview.id
  );

  return (
    <section
      id="reviews"
      className="relative z-10 scroll-mt-20 border-b border-[#E6E0D6] bg-[#F7EFE6] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E6E0D6] bg-white px-4 py-1.5 shadow-2xs">
                <div
                  className="flex items-center gap-0.5"
                  aria-label="5 out of 5 stars"
                >
                  {[...Array(5)].map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-4 w-4 fill-[#C88A4B] text-[#C88A4B]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <span className="text-xs font-bold text-[#1B3B36] sm:text-sm">
                  {STORE_INFO.rating} ★ across {STORE_INFO.reviewCount}
                </span>
              </div>

              <h2 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-[#1B3B36] sm:text-4xl">
                Loved by Families, Students &amp; Offices in Sector 14
              </h2>
              <p className="mt-2.5 max-w-2xl text-base text-[#3F4A47]">
                Trusted by Kopar Khairane shoppers for wide variety across
                stationery, gifts, cosmetics, and toys—with fair pricing and
                friendly service.
              </p>
            </div>

            <a
              href={STORE_INFO.reviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full bg-[#1B3B36] px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#132B27]"
            >
              <span>Rate Us on Google</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        {/* Featured #1 Review: Kamlesh Mali */}
        <Reveal delayMs={60}>
          <article className="mt-10 rounded-2xl border-2 border-[#C88A4B]/55 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F7EFE6] px-3.5 py-1 text-xs font-bold text-[#9A652A]">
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
                      className="h-4 w-4 fill-[#C88A4B] text-[#C88A4B]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
              </div>
              <Quote className="h-6 w-6 text-[#C88A4B]/45" aria-hidden="true" />
            </div>

            <p className="mt-5 font-serif text-lg leading-relaxed text-[#1B3B36] sm:text-xl">
              &ldquo;{featuredReview.quote}&rdquo;
            </p>

            <div className="mt-6 flex flex-col justify-between gap-1 border-t border-[#E6E0D6] pt-4 sm:flex-row sm:items-center">
              <p className="font-serif text-lg font-semibold text-[#1B3B36]">
                {featuredReview.author}
              </p>
              <p className="text-xs font-semibold text-[#9A652A] sm:text-sm">
                {featuredReview.context}
              </p>
            </div>
          </article>
        </Reveal>

        {/* Remaining Customer Reviews */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {secondaryReviews.map((review, idx) => (
            <Reveal key={review.id} delayMs={120 + idx * 70}>
              <article className="flex h-full flex-col justify-between rounded-2xl border border-[#E6E0D6] bg-white p-6 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
                <div>
                  <div className="flex items-center justify-between">
                    <div
                      className="flex items-center gap-0.5"
                      aria-label="5 stars"
                    >
                      {[...Array(review.rating)].map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className="h-4 w-4 fill-[#C88A4B] text-[#C88A4B]"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <Quote
                      className="h-5 w-5 text-[#E6E0D6]"
                      aria-hidden="true"
                    />
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#2D3835] sm:text-[15px]">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 border-t border-[#E6E0D6] pt-4">
                  <p className="font-serif text-base font-semibold text-[#1B3B36]">
                    {review.author}
                  </p>
                  <p className="text-xs font-medium text-[#5C6663]">
                    {review.context}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
