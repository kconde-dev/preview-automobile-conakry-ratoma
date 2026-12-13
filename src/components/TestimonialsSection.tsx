import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, MessageCircle, Quote, ShieldCheck, Star } from 'lucide-react';
import type { ResolvedClientConfig } from '../types/client';
import type { ThemeTokens } from '../utils/themeEngine';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { SpotlightCard } from './SpotlightCard';

interface TestimonialsSectionProps {
  config: ResolvedClientConfig;
  tokens: ThemeTokens;
}

function getInitials(fullName: string): string {
  const parts = fullName
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'CL';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ''}${parts[parts.length - 1][0] ?? ''}`.toUpperCase();
}

export function TestimonialsSection({ config, tokens }: TestimonialsSectionProps) {
  const { brand, contact, testimonials, testimonialsSection, language, themeStyle } = config;
  const isEn = language === 'en';
  const isArchitectural = themeStyle === 'bold-industrial' || themeStyle === 'modern-clinical';

  const [reviewIndex, setReviewIndex] = useState(0);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'achat' | 'location'>('all');
  const reviewsCarouselRef = useRef<HTMLDivElement | null>(null);
  const {
    ref: headerRef,
    isVisible: headerVisible,
    reducedMotion,
  } = useRevealOnScroll<HTMLDivElement>();

  const {
    ref: cardsRef,
    isVisible: cardsVisible,
  } = useRevealOnScroll<HTMLDivElement>({
    threshold: 0.05,
    rootMargin: '0px 0px -20px 0px',
  });

  const allItems =
    testimonialsSection?.items && testimonialsSection.items.length > 0
      ? testimonialsSection.items
      : testimonialsSection?.testimonials && testimonialsSection.testimonials.length > 0
        ? testimonialsSection.testimonials
        : testimonials || [];

  if (!allItems || allItems.length === 0) {
    return null;
  }

  const hasAchatAndLocation =
    allItems.some((item) =>
      `${item.roleOrContext ?? ''} ${item.commentaire ?? item.quote ?? ''}`
        .toLowerCase()
        .match(/achat|acquisition/)
    ) &&
    allItems.some((item) =>
      `${item.roleOrContext ?? ''} ${item.commentaire ?? item.quote ?? ''}`
        .toLowerCase()
        .includes('location')
    );

  const items = allItems.filter((item) => {
    if (reviewFilter === 'all') return true;
    const text = `${item.roleOrContext ?? ''} ${item.commentaire ?? item.quote ?? ''}`.toLowerCase();
    if (reviewFilter === 'location') return text.includes('location');
    return text.includes('achat') || text.includes('acquisition');
  });

  const avgRating = (
    allItems.reduce((acc, item) => acc + (item.note ?? item.rating ?? 5), 0) / allItems.length
  ).toFixed(1);

  const kickerText =
    testimonialsSection?.kicker?.trim() ||
    (isEn ? 'Client Reviews' : 'Avis Clients & Références');
  const titleText =
    testimonialsSection?.title?.trim() ||
    (isEn ? `Trusted across ${contact.city}` : `Retours de nos clients à ${contact.city}`);
  const subtitleText = testimonialsSection?.subtitle?.trim();
  const showRatingSummary = testimonialsSection?.showRatingSummary !== false;

  const handleReviewsScroll = () => {
    const container = reviewsCarouselRef.current;
    if (!container || items.length === 0) return;
    const firstChild = container.firstElementChild as HTMLElement | null;
    if (!firstChild) return;
    const stride = firstChild.offsetWidth + 16;
    if (stride <= 0) return;
    const nextIdx = Math.min(
      items.length - 1,
      Math.max(0, Math.round(container.scrollLeft / stride))
    );
    setReviewIndex(nextIdx);
  };

  const scrollToReview = (idx: number) => {
    const bounded = Math.max(0, Math.min(items.length - 1, idx));
    const slide = reviewsCarouselRef.current?.children[bounded] as HTMLElement | undefined;
    if (!slide) return;
    slide.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
      block: 'nearest',
      inline: 'start',
    });
    setReviewIndex(bounded);
  };

  const gridCols =
    items.length === 1
      ? 'md:grid-cols-1 max-w-xl'
      : items.length === 2
        ? 'md:grid-cols-2'
        : 'md:grid-cols-3';

  const askReferenceWaHref = buildWhatsAppUrl(
    contact.whatsapp,
    isEn
      ? `Hello ${brand.shortName}, I would like client references or more feedback on your vehicles in Ratoma.`
      : `Bonjour ${brand.shortName}, je souhaite échanger avec votre équipe à Ratoma ou partager un retour client.`
  );

  return (
    <section
      id="temoignages"
      className="scroll-mt-24 relative overflow-hidden py-12 sm:py-16 px-4 sm:px-6 text-white"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(160deg, rgb(var(--brand-primary-rgb) / 1) 0%, rgb(var(--brand-secondary-rgb) / 0.9) 52%, #070B12 100%)',
        }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 pointer-events-none bg-black/35" aria-hidden="true" />
      <div
        className={`absolute inset-0 pointer-events-none ${
          isArchitectural ? 'bg-hero-grid' : 'bg-hero-dots'
        }`}
        style={{
          maskImage: 'radial-gradient(ellipse at 50% 45%, black 20%, transparent 78%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 50% 45%, black 20%, transparent 78%)',
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto space-y-6">
        <div
          ref={headerRef}
          className={`flex flex-col lg:flex-row lg:items-end justify-between gap-4 ${
            !reducedMotion ? `reveal-item ${headerVisible ? 'is-revealed' : ''}` : ''
          }`}
        >
          <div className="space-y-1.5 max-w-2xl">
            <p
              className={`inline-flex items-center gap-2 ${tokens.kickerClass}`}
              style={{ color: 'var(--brand-accent)' }}
            >
              <span className="inline-flex items-center gap-1.5" aria-hidden="true">
                <span className="w-1.5 h-1.5 rotate-45 border border-[#D4AF37]/80 bg-gradient-to-br from-[#D4AF37] to-[#CBD5E1]" />
                <span className="inline-block w-4 h-[1.5px] rounded-full bg-gradient-to-r from-[#D4AF37] to-[#CBD5E1]" />
              </span>
              <span>{kickerText}</span>
            </p>
            <h2
              className={`font-display text-2xl sm:text-3xl font-bold text-white text-balance ${tokens.headingTracking}`}
            >
              {titleText}
            </h2>
            {subtitleText && (
              <p className="text-sm leading-relaxed text-zinc-200">{subtitleText}</p>
            )}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 shrink-0">
            {showRatingSummary && (
              <div className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm text-white/95">
                <span className="inline-flex items-center gap-1.5 font-bold tabular-nums">
                  <Star
                    className="w-4 h-4 fill-current"
                    style={{ color: 'var(--metal-primary)' }}
                    aria-hidden="true"
                  />
                  <span>{avgRating} / 5</span>
                </span>
                <span aria-hidden="true" className="opacity-45">
                  ·
                </span>
                <span className="inline-flex items-center gap-1.5 text-zinc-200">
                  <ShieldCheck
                    className="w-4 h-4 shrink-0"
                    style={{ color: 'var(--metal-soft)' }}
                    aria-hidden="true"
                  />
                  <span>
                    {allItems.length} {isEn ? 'verified reviews' : 'retours vérifiés'} · {contact.city}
                  </span>
                </span>
              </div>
            )}

            {/* Item 69: Service context filter for testimonials */}
            {hasAchatAndLocation && (
              <div
                className="inline-flex items-center gap-1 p-1 rounded-lg border border-white/15 bg-black/30"
                role="group"
                aria-label={isEn ? 'Filter reviews' : 'Filtrer les avis'}
              >
                {[
                  { id: 'all' as const, label: isEn ? 'All' : 'Tous' },
                  { id: 'achat' as const, label: isEn ? 'Sales' : 'Vente 4x4' },
                  { id: 'location' as const, label: isEn ? 'Rental' : 'Location' },
                ].map((tab) => {
                  const active = reviewFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => {
                        setReviewFilter(tab.id);
                        setReviewIndex(0);
                      }}
                      aria-pressed={active}
                      className={`min-h-[36px] px-3 text-xs font-semibold rounded transition-colors ${
                        active
                          ? 'text-white'
                          : 'text-zinc-300 hover:text-white hover:bg-white/10'
                      }`}
                      style={
                        active
                          ? {
                              backgroundColor: 'var(--brand-accent)',
                              color: 'var(--brand-on-accent)',
                            }
                          : undefined
                      }
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        <div
          ref={(node) => {
            reviewsCarouselRef.current = node;
            cardsRef.current = node;
          }}
          onScroll={handleReviewsScroll}
          className={`flex overflow-x-auto snap-x snap-mandatory gap-4 pb-2 -mx-4 px-4 md:mx-0 md:px-0 md:pb-0 md:grid ${gridCols} md:gap-5 md:overflow-visible`}
        >
          {items.map((item, idx) => {
            const clientName =
              item.client?.trim() || item.nom?.trim() || item.name?.trim() || (isEn ? 'Client' : 'Client vérifié');
            const ratingNum = Math.max(1, Math.min(5, Math.round(Number(item.note ?? item.rating ?? 5))));
            const commentText =
              item.commentaire?.trim() || item.comment?.trim() || item.quote?.trim() || item.avis?.trim() || '';
            const contextText = item.roleOrContext?.trim() || item.fonction?.trim() || '';
            const locationText = item.neighborhood?.trim() || item.quartier?.trim() || '';
            const contextSubtitle = [contextText, locationText].filter(Boolean).join(' · ');

            return (
              <SpotlightCard
                key={`${clientName}-${idx}`}
                as="article"
                reveal={false}
                glowColor="rgb(var(--metal-rgb) / 0.24)"
                className={`luxury-card-rim shrink-0 w-[84vw] sm:w-[62vw] md:w-auto snap-start flex flex-col justify-between p-5 sm:p-6 bg-white/[0.08] border border-white/15 backdrop-blur-md shadow-[0_18px_38px_-14px_rgba(0,0,0,0.45)] ${tokens.radiusCard} hover:-translate-y-0.5 hover:bg-white/[0.12] hover:border-[var(--metal-primary)]/45 ${
                  !reducedMotion ? `reveal-item ${cardsVisible ? 'is-revealed' : ''}` : ''
                }`}
                style={{
                  transitionDelay: !reducedMotion ? `${idx * 90}ms` : undefined,
                }}
              >
                <div className="relative z-10 space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className="flex items-center gap-1"
                      aria-label={
                        isEn ? `Rated ${ratingNum} out of 5` : `Note ${ratingNum} sur 5`
                      }
                    >
                      {Array.from({ length: ratingNum }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className="w-4 h-4 fill-current"
                          style={{ color: 'var(--metal-primary)' }}
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <Quote
                      className="w-5 h-5 opacity-40 shrink-0"
                      style={{ color: 'var(--metal-soft)' }}
                      aria-hidden="true"
                    />
                  </div>

                  <p className="text-sm leading-relaxed text-white/95">« {commentText} »</p>
                </div>

                <div className="relative z-10 pt-4 mt-5 border-t border-white/15 flex items-center gap-3">
                  <span
                    className="inline-flex items-center justify-center w-9 h-9 rounded-full shrink-0 text-xs font-bold tracking-wider border border-[var(--metal-primary)]/50 bg-white/10 text-white"
                    style={{ color: 'var(--metal-soft)' }}
                    aria-hidden="true"
                  >
                    {getInitials(clientName)}
                  </span>
                  <div className="min-w-0 space-y-0.5">
                    <p className="text-sm font-semibold text-white truncate">{clientName}</p>
                    {contextSubtitle ? (
                      <p className="text-xs text-[#CBD5E1]/90 truncate">{contextSubtitle}</p>
                    ) : (
                      <p className="text-xs text-[#CBD5E1]/90 truncate">{contact.city}</p>
                    )}
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </div>

        {/* Item 71: Mobile carousel Prev/Next + dots */}
        {items.length > 1 && (
          <div className="md:hidden flex items-center justify-between gap-3 pt-1">
            <button
              type="button"
              onClick={() => scrollToReview(reviewIndex - 1)}
              disabled={reviewIndex <= 0}
              aria-label={isEn ? 'Previous review' : 'Avis précédent'}
              className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-lg border border-white/20 bg-white/5 text-white disabled:opacity-35"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>

            <div
              className="flex items-center justify-center gap-2"
              role="tablist"
              aria-label={isEn ? 'Client testimonials' : 'Navigation avis clients'}
            >
              {items.map((item, idx) => {
                const active = reviewIndex === idx;
                const clientName =
                  item.client?.trim() || item.nom?.trim() || item.name?.trim() || `Avis ${idx + 1}`;
                return (
                  <button
                    key={`${clientName}-dot-${idx}`}
                    type="button"
                    onClick={() => scrollToReview(idx)}
                    aria-label={
                      isEn ? `Go to review ${idx + 1}` : `Aller à l’avis ${idx + 1}`
                    }
                    aria-current={active ? 'true' : undefined}
                    className={`h-2.5 rounded-full transition-all duration-200 ${
                      active
                        ? 'w-7 bg-gradient-to-r from-[#D4AF37] to-[#CBD5E1] shadow-xs'
                        : 'w-2.5 bg-white/30 hover:bg-[#D4AF37]/60'
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => scrollToReview(reviewIndex + 1)}
              disabled={reviewIndex >= items.length - 1}
              aria-label={isEn ? 'Next review' : 'Avis suivant'}
              className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-lg border border-white/20 bg-white/5 text-white disabled:opacity-35"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}

        {/* Item 70: Direct reference / review CTA */}
        <div className="flex justify-start sm:justify-end pt-1">
          <a
            href={askReferenceWaHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg border border-white/20 bg-white/[0.08] text-white hover:bg-white/[0.15] hover:border-[#D4AF37]/65 transition-all"
          >
            <MessageCircle className="w-4 h-4 shrink-0 text-[#E8CC6E]" aria-hidden="true" />
            <span>
              {isEn
                ? 'Request a buyer reference on WhatsApp'
                : 'Demander une référence ou partager un avis sur WhatsApp'}
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
