import {useState} from 'react';
import {Check, ChevronDown, ShieldCheck, ShoppingBag, Star} from 'lucide-react';
import {FAQ_ITEMS, REVIEWS, SAFETY_STANDARDS} from '../data/catalog';
import type {Product} from '../types';
import {formatINR, validateNewsletterEmail} from '../utils/catalog';
import {ToyArtwork} from './ToyArtwork';

interface BrandSectionsProps {
  giftSets: Product[];
  onAddToBag: (product: Product, swatchId: string) => void;
  onQuickView: (product: Product) => void;
}

export function BrandSections({
  giftSets,
  onAddToBag,
  onQuickView,
}: BrandSectionsProps) {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);
  const [email, setEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState<string | null>(null);
  const [newsletterSuccess, setNewsletterSuccess] = useState<string | null>(null);

  const handleNewsletterSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = validateNewsletterEmail(email);
    if (!result.valid) {
      setNewsletterError(result.error || 'Please enter a valid email address.');
      setNewsletterSuccess(null);
      return;
    }
    setNewsletterError(null);
    setNewsletterSuccess(
      `Thanks for joining — we saved ${email.trim()} locally for this demo preview.`,
    );
    setEmail('');
  };

  return (
    <>
      {/* Safety & Materials Standards */}
      <section
        id="safety"
        className="border-t border-[#E3DCD0] bg-[#F2EDE4]/65 py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#7B602B]">
              Materials & safety standards
            </p>
            <h2 className="mt-2 font-display text-balance text-3xl font-normal text-[#1F1E1C] sm:text-4xl">
              Built to pass every bite, drop, and curious inspection.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#544F47] sm:text-base">
              We publish how every Aura toy is cut, sealed, and independently tested so you
              can focus on play—never hidden coatings or brittle plastics.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 border-t border-[#DDD5C7] pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {SAFETY_STANDARDS.map((item) => (
              <div key={item.id} className="flex flex-col">
                <div className="flex items-center gap-2 text-xs font-medium text-[#586B56]">
                  <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{item.code}</span>
                </div>
                <h3 className="mt-2.5 font-display text-xl font-normal text-[#1F1E1C]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#544F47]">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Curated Gift Bundles */}
      <section id="bundles" className="border-t border-[#E3DCD0] bg-[#FAF7F2] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <p className="text-xs font-medium text-[#7B602B]">Gift bundles</p>
              <h2 className="mt-2 font-display text-balance text-3xl font-normal text-[#1F1E1C] sm:text-4xl">
                Ready-to-gift boxes wrapped in unbleached cotton ribbon.
              </h2>
            </div>
            <p className="text-sm text-[#544F47]">
              Save up to ₹850 per curated set · Complimentary handwritten card included
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {giftSets.map((bundle) => {
              const primarySwatch = bundle.swatches[0];
              const savings = bundle.compareAtInr
                ? bundle.compareAtInr - bundle.priceInr
                : 0;
              return (
                <article
                  key={bundle.id}
                  className="flex h-full flex-col overflow-hidden rounded-[16px] border border-[#E3DCD0] bg-[#FFFFFF]"
                >
                  <button
                    type="button"
                    onClick={() => onQuickView(bundle)}
                    aria-label={`View details for ${bundle.name}`}
                    className="aspect-[4/3] w-full overflow-hidden bg-[#F2EDE4] text-left"
                  >
                    <ToyArtwork
                      artworkId={bundle.artworkId}
                      palette={primarySwatch.palette}
                      title={bundle.name}
                    />
                  </button>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between text-xs text-[#6B655C]">
                      <span>{bundle.ageLabel}</span>
                      {savings > 0 && (
                        <span className="font-medium text-[#9B472B] tabular-nums">
                          Save {formatINR(savings)}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-1.5 font-display text-xl font-normal text-[#1F1E1C]">
                      {bundle.name}
                    </h3>
                    {bundle.bundleIncludes && (
                      <ul className="mt-3 space-y-1 text-xs text-[#544F47]">
                        {bundle.bundleIncludes.map((entry) => (
                          <li key={entry} className="flex items-start gap-1.5">
                            <Check
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#586B56]"
                              aria-hidden="true"
                            />
                            <span>{entry}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                      <div className="flex items-baseline gap-2">
                        <span className="tabular-nums text-base font-semibold text-[#1F1E1C]">
                          {formatINR(bundle.priceInr)}
                        </span>
                        {bundle.compareAtInr && (
                          <span className="tabular-nums text-xs text-[#6B655C] line-through">
                            {formatINR(bundle.compareAtInr)}
                          </span>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => onAddToBag(bundle, primarySwatch.id)}
                        className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#1F1E1C] px-4 text-xs font-medium text-[#FAF7F2] hover:bg-[#9B472B] whitespace-nowrap transition-colors"
                      >
                        <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Add Set</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Parent Reviews */}
      <section
        id="reviews"
        className="border-t border-[#E3DCD0] bg-[#F2EDE4]/50 py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium text-[#7B602B]">Parent reviews</p>
              <h2 className="mt-2 font-display text-3xl font-normal text-[#1F1E1C] sm:text-4xl">
                Trusted in calm living rooms across India.
              </h2>
            </div>
            <p className="tabular-nums text-sm text-[#544F47]">
              4.9 / 5 average across 1,070+ verified families
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {REVIEWS.map((review) => (
              <figure
                key={review.id}
                className="flex flex-col justify-between rounded-[16px] border border-[#E3DCD0] bg-[#FFFFFF] p-6"
              >
                <div>
                  <div
                    className="flex items-center gap-0.5 text-[#9A7B3E]"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({length: review.rating}).map((_, index) => (
                      <Star
                        key={index}
                        className="h-4 w-4 fill-current"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <blockquote className="mt-4 text-sm leading-relaxed text-[#1F1E1C]">
                    “{review.quote}”
                  </blockquote>
                </div>
                <figcaption className="mt-6 border-t border-[#EAE3D7] pt-4 text-xs text-[#6B655C]">
                  <p className="font-medium text-[#1F1E1C]">
                    {review.author} · {review.location}
                  </p>
                  <p className="mt-0.5">
                    {review.childAge} · {review.toyName}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion & Newsletter */}
      <section id="faq" className="border-t border-[#E3DCD0] bg-[#FAF7F2] py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* FAQ Column */}
          <div className="lg:col-span-7">
            <p className="text-xs font-medium text-[#7B602B]">Frequently asked</p>
            <h2 className="mt-2 font-display text-3xl font-normal text-[#1F1E1C]">
              Safety, shipping & gifting details.
            </h2>

            <div className="mt-8 divide-y divide-[#DDD5C7] border-y border-[#DDD5C7]">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      className="flex w-full items-center justify-between gap-4 py-4 text-left text-sm font-medium text-[#1F1E1C] hover:text-[#9B472B] transition-colors sm:text-base"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#6B655C] transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#9B472B]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div
                        id={`faq-panel-${item.id}`}
                        className="pb-5 pr-8 text-sm leading-relaxed text-[#544F47]"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Newsletter Column */}
          <div className="lg:col-span-5">
            <div className="rounded-[20px] border border-[#E3DCD0] bg-[#F2EDE4] p-7 sm:p-8">
              <p className="text-xs font-medium text-[#7B602B]">Seasonal notes</p>
              <h2 className="mt-2 font-display text-2xl font-normal text-[#1F1E1C] sm:text-3xl">
                Gentle play ideas & small-batch releases.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#544F47]">
                Receive one quiet letter each month with age-appropriate play prompts,
                restock dates, and ₹300 off your first gift set preview.
              </p>

              <form onSubmit={handleNewsletterSubmit} noValidate className="mt-6 space-y-3">
                <div>
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (newsletterError) setNewsletterError(null);
                    }}
                    placeholder="you@example.com"
                    aria-invalid={newsletterError ? 'true' : undefined}
                    aria-describedby={
                      newsletterError
                        ? 'newsletter-error'
                        : newsletterSuccess
                          ? 'newsletter-success'
                          : undefined
                    }
                    className="h-11 w-full rounded-full border border-[#D7CFC0] bg-[#FFFFFF] px-4 text-sm text-[#1F1E1C] placeholder:text-[#7A7368] focus:border-[#B85A3A] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex h-11 w-full items-center justify-center rounded-full bg-[#1F1E1C] px-6 text-sm font-medium text-[#FAF7F2] hover:bg-[#9B472B] transition-colors"
                >
                  Subscribe to Aura Notes
                </button>

                {newsletterError && (
                  <p
                    id="newsletter-error"
                    role="alert"
                    className="text-xs font-medium text-[#9B2C2C]"
                  >
                    {newsletterError}
                  </p>
                )}
                {newsletterSuccess && (
                  <p
                    id="newsletter-success"
                    role="status"
                    className="text-xs font-medium text-[#3F5A3C]"
                  >
                    {newsletterSuccess}
                  </p>
                )}
              </form>

              <p className="mt-4 text-[11px] text-[#6B655C]">
                Client-side validation only · Unsubscribe anytime, zero tracking scripts.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
