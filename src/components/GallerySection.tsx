import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import type { ResolvedClientConfig } from '../types/client';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { useHydrated } from '../hooks/useHydrated';
import type { ThemeTokens } from '../utils/themeEngine';
import { SectionSkeleton } from './SectionSkeleton';
import { SmartImage } from './SmartImage';
import { SpotlightCard } from './SpotlightCard';

interface GallerySectionProps {
  config: ResolvedClientConfig;
  tokens: ThemeTokens;
  isLoading?: boolean;
}

export function GallerySection({
  config,
  tokens,
  isLoading = false,
}: GallerySectionProps) {
  const { images, brand, contact, language, palette, categoryId } = config;
  const galleryItems = images?.gallery ?? [];
  const hydrated = useHydrated();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const { ref: headerRef, isVisible: headerVisible, reducedMotion } =
    useRevealOnScroll<HTMLDivElement>();

  const isEn = language === 'en';
  const isDark = palette.surfaceMode === 'dark';

  const cardSurface = isDark ? tokens.surfaceCardDark : tokens.surfaceCardLight;
  const mutedText = isDark ? 'text-zinc-300' : 'text-zinc-600';
  const subtleMeta = isDark ? 'text-zinc-400' : 'text-zinc-500';
  const dividerClass = isDark ? tokens.borderDark : tokens.borderLight;

  useEffect(() => {
    if (activeIndex === null || galleryItems.length === 0) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? 0 : (prev + 1) % galleryItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? 0 : (prev - 1 + galleryItems.length) % galleryItems.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, galleryItems.length]);

  if (galleryItems.length === 0) {
    return null;
  }

  if (isLoading || !hydrated) {
    return (
      <SectionSkeleton
        variant="gallery"
        tokens={tokens}
        isDark={isDark}
        cardCount={galleryItems.length}
      />
    );
  }

  const desktopCols =
    galleryItems.length >= 4 ? 'md:grid-cols-2 lg:grid-cols-4' : 'md:grid-cols-3';

  const activeItem = activeIndex !== null ? galleryItems[activeIndex] : null;

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === null ? 0 : (prev - 1 + galleryItems.length) % galleryItems.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === null ? 0 : (prev + 1) % galleryItems.length
    );
  };

  const handleCarouselScroll = () => {
    const container = carouselRef.current;
    if (!container || galleryItems.length === 0) return;
    const firstChild = container.firstElementChild as HTMLElement | null;
    if (!firstChild) return;
    const stride = firstChild.offsetWidth + 16;
    if (stride <= 0) return;
    const nextIdx = Math.min(
      galleryItems.length - 1,
      Math.max(0, Math.round(container.scrollLeft / stride))
    );
    setCarouselIndex(nextIdx);
  };

  const scrollToSlide = (idx: number) => {
    const container = carouselRef.current;
    const slide = container?.children[idx] as HTMLElement | undefined;
    if (!slide) return;
    slide.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
      block: 'nearest',
      inline: 'start',
    });
    setCarouselIndex(idx);
  };

  return (
    <section
      id="galerie"
      className="scroll-mt-24 py-12 sm:py-16 px-4 sm:px-6 bg-black/[0.015] dark:bg-white/[0.015]"
    >
      <div className="max-w-6xl mx-auto space-y-7">
        <div
          ref={headerRef}
          className={`flex flex-col sm:flex-row sm:items-end justify-between gap-4 ${
            !reducedMotion ? `reveal-item ${headerVisible ? 'is-revealed' : ''}` : ''
          }`}
        >
          <div className="space-y-2 max-w-2xl">
            <p className={`inline-flex items-center gap-2 ${tokens.kickerClass}`} style={{ color: 'var(--brand-accent)' }}>
              <span className="inline-flex items-center gap-1.5" aria-hidden="true">
                <span className="w-1.5 h-1.5 rotate-45 border border-[#D4AF37]/80 bg-gradient-to-br from-[#D4AF37] to-[#CBD5E1] shadow-[0_0_8px_rgba(212,175,55,0.7)]" />
                <span className="inline-block w-4 h-[1.5px] rounded-full bg-gradient-to-r from-[#D4AF37] to-[#CBD5E1]" />
              </span>
              <span>{isEn ? 'Visual Showcase' : 'En Images · Réalisations & Cadre'}</span>
            </p>
            <h2
              className={`font-display text-2xl sm:text-3xl font-bold text-balance ${tokens.headingTracking}`}
            >
              {isEn
                ? `Inside ${brand.shortName} in ${contact.city}`
                : `Découvrez ${brand.shortName} sur le terrain`}
            </h2>
          </div>
          <p className={`text-xs sm:text-sm ${subtleMeta}`}>
            {isEn
              ? `${contact.neighborhood} · Tap any photo to enlarge`
              : `${contact.neighborhood} · Touchez une photo pour agrandir`}
          </p>
        </div>

        {/* Mobile horizontal snap carousel · Desktop responsive grid */}
        <div
          ref={carouselRef}
          onScroll={handleCarouselScroll}
          className={`flex overflow-x-auto snap-x snap-mandatory gap-4 pb-3 -mx-4 px-4 md:mx-0 md:px-0 md:pb-0 md:grid ${desktopCols} md:overflow-visible`}
        >
          {galleryItems.map((item, idx) => (
            <SpotlightCard
              key={`${item.tag}-${idx}`}
              as="figure"
              staggerMs={idx * 75}
              className={`luxury-card-rim shrink-0 w-[82vw] sm:w-[58vw] md:w-auto snap-start flex flex-col justify-between ${cardSurface} ${tokens.radiusCard} ${tokens.shadowCard} transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-[#D4AF37]/60`}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 w-3.5 h-3.5 border-t-2 border-l-2 border-[#D4AF37]/45 rounded-tl-[inherit] opacity-0 group-hover:opacity-100 transition-opacity"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 right-0 w-3.5 h-3.5 border-b-2 border-r-2 border-[#CBD5E1]/45 rounded-br-[inherit] opacity-0 group-hover:opacity-100 transition-opacity"
              />
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={
                  isEn
                    ? `Open gallery image ${idx + 1}: ${item.tag}`
                    : `Agrandir la photo ${idx + 1} : ${item.tag}`
                }
                className="relative w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset"
              >
                <SmartImage
                  src={item.url}
                  alt={item.caption}
                  categoryId={categoryId}
                  neighborhood={contact.neighborhood}
                  aspectClass="aspect-[4/3]"
                  imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span className="transform-gpu absolute top-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-full bg-zinc-950/65 text-[#E8CC6E] backdrop-blur-md border border-[#CBD5E1]/35 group-hover:scale-105 group-hover:border-[#D4AF37]/70 group-hover:shadow-[0_0_16px_-2px_rgba(212,175,55,0.5)] opacity-95 group-hover:opacity-100 transition-all duration-200">
                  <Maximize2 className="w-4 h-4" aria-hidden="true" />
                </span>
              </button>

              <figcaption className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
                <p className={`text-sm leading-relaxed ${mutedText}`}>{item.caption}</p>
                <div
                  className={`pt-3 border-t ${dividerClass} flex items-center justify-between gap-2 text-xs`}
                >
                  <span
                    className="font-semibold"
                    style={{ color: isDark ? 'var(--brand-accent)' : 'var(--brand-primary)' }}
                  >
                    {item.tag}
                  </span>
                  <span className={`tabular-nums ${subtleMeta}`}>
                    0{idx + 1} / 0{galleryItems.length}
                  </span>
                </div>
              </figcaption>
            </SpotlightCard>
          ))}
        </div>

        {galleryItems.length > 1 && (
          <div
            className={`md:hidden flex items-center justify-center gap-2 pt-1 ${
              !reducedMotion ? `reveal-item ${headerVisible ? 'is-revealed' : ''}` : ''
            }`}
            style={!reducedMotion ? { transitionDelay: '120ms' } : undefined}
            role="tablist"
            aria-label={isEn ? 'Gallery slides' : 'Navigation galerie'}
          >
            {galleryItems.map((item, idx) => {
              const active = carouselIndex === idx;
              return (
                <button
                  key={`${item.tag}-dot-${idx}`}
                  type="button"
                  onClick={() => scrollToSlide(idx)}
                  aria-label={
                    isEn ? `Go to slide ${idx + 1}` : `Aller à la photo ${idx + 1}`
                  }
                  aria-current={active ? 'true' : undefined}
                  className={`h-2.5 rounded-full transition-all duration-200 ${
                    active
                      ? 'w-7 bg-gradient-to-r from-[#D4AF37] to-[#CBD5E1] shadow-xs'
                      : 'w-2.5 bg-zinc-400/45 dark:bg-zinc-600/70 hover:bg-[#D4AF37]/60'
                  }`}
                />
              );
            })}
          </div>
        )}
      </div>

      {/* Interactive Full-Screen Lightbox Modal */}
      {activeItem && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/92 backdrop-blur-md p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={isEn ? 'Gallery Lightbox' : 'Visionneuse photo'}
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="animate-state-swap relative w-full max-w-4xl bg-zinc-900 border border-[#CBD5E1]/25 rounded-2xl overflow-hidden shadow-2xl text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-[1.5px] w-full luxe-hairline" aria-hidden="true" />
            <div className="px-4 sm:px-5 py-3 border-b border-white/10 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 text-xs sm:text-sm min-w-0">
                <span className="font-semibold truncate" style={{ color: 'var(--brand-accent)' }}>
                  {activeItem.tag}
                </span>
                <span aria-hidden="true" className="opacity-40">
                  ·
                </span>
                <span className="tabular-nums text-zinc-300 shrink-0">
                  0{activeIndex + 1} / 0{galleryItems.length}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label={isEn ? 'Close lightbox' : 'Fermer la visionneuse'}
                className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-lg hover:bg-white/10 active:scale-[0.97] transition-all duration-150"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div
              key={activeIndex}
              className="relative bg-black animate-state-swap touch-pan-y select-none"
              onTouchStart={(e) => {
                touchStartXRef.current = e.changedTouches[0]?.clientX ?? null;
              }}
              onTouchEnd={(e) => {
                const startX = touchStartXRef.current;
                const endX = e.changedTouches[0]?.clientX;
                touchStartXRef.current = null;
                if (startX === null || endX === undefined) return;
                const deltaX = endX - startX;
                if (Math.abs(deltaX) < 42) return;
                if (deltaX < 0) {
                  handleNext();
                } else {
                  handlePrev();
                }
              }}
            >
              <SmartImage
                src={activeItem.url}
                alt={activeItem.caption}
                categoryId={categoryId}
                neighborhood={contact.neighborhood}
                aspectClass="aspect-[16/10]"
                priority
              />
            </div>

            <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-2 min-w-0">
                <p className="text-sm sm:text-base text-zinc-200 leading-relaxed">
                  {activeItem.caption}
                </p>
                {galleryItems.length > 1 && (
                  <div className="flex items-center gap-1.5">
                    {galleryItems.map((item, idx) => (
                      <button
                        key={`lb-${item.tag}-${idx}`}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={
                          isEn ? `View photo ${idx + 1}` : `Voir la photo ${idx + 1}`
                        }
                        className={`h-1.5 rounded-full transition-all duration-200 ${
                          activeIndex === idx
                            ? 'w-5 bg-[#D4AF37]'
                            : 'w-2 bg-white/30 hover:bg-white/60'
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label={isEn ? 'Previous photo' : 'Photo précédente'}
                  className="transform-gpu inline-flex items-center justify-center min-h-[44px] min-w-[44px] px-3 rounded-lg border border-white/20 bg-white/5 hover:bg-white/15 hover:border-[#D4AF37]/60 active:scale-[0.97] transition-all duration-150 text-xs font-medium gap-1"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  <span className="sr-only sm:not-sr-only">
                    {isEn ? 'Prev' : 'Précédent'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label={isEn ? 'Next photo' : 'Photo suivante'}
                  className="transform-gpu inline-flex items-center justify-center min-h-[44px] min-w-[44px] px-3 rounded-lg border border-white/20 bg-white/5 hover:bg-white/15 hover:border-[#D4AF37]/60 active:scale-[0.97] transition-all duration-150 text-xs font-medium gap-1"
                >
                  <span className="sr-only sm:not-sr-only">
                    {isEn ? 'Next' : 'Suivant'}
                  </span>
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
