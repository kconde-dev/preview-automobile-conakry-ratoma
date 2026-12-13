import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, MessageCircle, X } from 'lucide-react';
import type { ResolvedClientConfig } from '../types/client';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { useHydrated } from '../hooks/useHydrated';
import type { ThemeTokens } from '../utils/themeEngine';
import { buildSectorInquiryUrl } from '../utils/whatsapp';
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
  const [selectedTag, setSelectedTag] = useState<string>('Tout voir');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const lightboxRef = useRef<HTMLDivElement | null>(null);
  const triggerBtnRef = useRef<HTMLButtonElement | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const { ref: headerRef, isVisible: headerVisible, reducedMotion } =
    useRevealOnScroll<HTMLDivElement>();

  const isEn = language === 'en';
  const isDark = palette.surfaceMode === 'dark';
  const isAuto = categoryId === 'auto';

  const cardSurface = isDark ? tokens.surfaceCardDark : tokens.surfaceCardLight;
  const mutedText = isDark ? 'text-zinc-300' : 'text-zinc-600';
  const subtleMeta = isDark ? 'text-zinc-400' : 'text-zinc-500';
  const dividerClass = isDark ? tokens.borderDark : tokens.borderLight;

  const allLabel = isEn ? 'View all' : 'Tout voir';
  useEffect(() => {
    setSelectedTag(allLabel);
    setActiveIndex(null);
    setCarouselIndex(0);
  }, [categoryId, allLabel]);

  const filterTags = [
    allLabel,
    ...Array.from(new Set(galleryItems.map((item) => item.tag).filter(Boolean))),
  ];
  const visibleGallery =
    selectedTag === allLabel
      ? galleryItems
      : galleryItems.filter((item) => item.tag === selectedTag);

  // Item 77: Accessible focus trap + restore on Lightbox open/close + keyboard arrow navigation
  useEffect(() => {
    if (activeIndex === null || visibleGallery.length === 0) {
      if (triggerBtnRef.current) {
        triggerBtnRef.current.focus();
        triggerBtnRef.current = null;
      }
      return;
    }

    const focusTimer = window.setTimeout(() => {
      const closeBtn = lightboxRef.current?.querySelector<HTMLElement>('[data-lightbox-close]');
      closeBtn?.focus();
    }, 20);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? 0 : (prev + 1) % visibleGallery.length
        );
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? 0 : (prev - 1 + visibleGallery.length) % visibleGallery.length
        );
      } else if (e.key === 'Tab' && lightboxRef.current) {
        const focusables = Array.from(
          lightboxRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, visibleGallery.length]);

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
    visibleGallery.length === 1
      ? 'md:grid-cols-1 max-w-xl'
      : visibleGallery.length === 2
        ? 'md:grid-cols-2'
        : visibleGallery.length >= 4
          ? 'md:grid-cols-2 lg:grid-cols-4'
          : 'md:grid-cols-3';

  const activeItem = activeIndex !== null ? visibleGallery[activeIndex] ?? null : null;

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === null ? 0 : (prev - 1 + visibleGallery.length) % visibleGallery.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === null ? 0 : (prev + 1) % visibleGallery.length
    );
  };

  const handleCarouselScroll = () => {
    const container = carouselRef.current;
    if (!container || visibleGallery.length === 0) return;
    const firstChild = container.firstElementChild as HTMLElement | null;
    if (!firstChild) return;
    const stride = firstChild.offsetWidth + 16;
    if (stride <= 0) return;
    const nextIdx = Math.min(
      visibleGallery.length - 1,
      Math.max(0, Math.round(container.scrollLeft / stride))
    );
    setCarouselIndex(nextIdx);
  };

  const scrollToSlide = (idx: number) => {
    const bounded = Math.max(0, Math.min(visibleGallery.length - 1, idx));
    const container = carouselRef.current;
    const slide = container?.children[bounded] as HTMLElement | undefined;
    if (!slide) return;
    slide.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
      block: 'nearest',
      inline: 'start',
    });
    setCarouselIndex(bounded);
  };

  return (
    <section
      id="galerie"
      className="scroll-mt-24 py-12 sm:py-16 px-4 sm:px-6 bg-black/[0.015] dark:bg-white/[0.015]"
    >
      <div className="max-w-6xl mx-auto space-y-7">
        <div
          ref={headerRef}
          className={`flex flex-col lg:flex-row lg:items-end justify-between gap-4 ${
            !reducedMotion ? `reveal-item ${headerVisible ? 'is-revealed' : ''}` : ''
          }`}
        >
          <div className="space-y-2 max-w-2xl">
            <p className={`inline-flex items-center gap-2 ${tokens.kickerClass}`} style={{ color: 'var(--brand-accent)' }}>
              <span className="inline-flex items-center gap-1.5" aria-hidden="true">
                <span className="w-1.5 h-1.5 rotate-45 border border-[#D4AF37]/80 bg-gradient-to-br from-[#D4AF37] to-[#CBD5E1]" />
                <span className="inline-block w-4 h-[1.5px] rounded-full bg-gradient-to-r from-[#D4AF37] to-[#CBD5E1]" />
              </span>
              <span>
                {isAuto
                  ? isEn
                    ? 'Ratoma Showroom Gallery'
                    : 'Showroom Ratoma en Images'
                  : isEn
                    ? 'Visual Showcase'
                    : 'En Images · Réalisations & Cadre'}
              </span>
            </p>
            <h2
              className={`font-display text-2xl sm:text-3xl font-bold text-balance ${tokens.headingTracking}`}
            >
              {isAuto
                ? isEn
                  ? '4x4s, SUVs & key handovers in Conakry'
                  : 'Nos 4x4, SUV et remises de clés à Ratoma'
                : isEn
                  ? `Inside ${brand.shortName} in ${contact.city}`
                  : `Découvrez ${brand.shortName} sur le terrain`}
            </h2>
          </div>

          {/* Item 74: Interactive tag filter bar */}
          {filterTags.length > 2 && (
            <div
              className={`inline-flex items-center gap-1 p-1 border overflow-x-auto max-w-full ${dividerClass} ${tokens.radiusButton}`}
              role="group"
              aria-label={isEn ? 'Filter gallery' : 'Filtrer la galerie'}
            >
              {filterTags.map((tag) => {
                const active = selectedTag === tag;
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => {
                      setSelectedTag(tag);
                      setCarouselIndex(0);
                    }}
                    aria-pressed={active}
                    className={`min-h-[40px] px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-all duration-150 ${tokens.radiusInner} ${
                      active
                        ? 'text-white shadow-xs'
                        : `${mutedText} hover:bg-black/5 dark:hover:bg-white/5`
                    }`}
                    style={
                      active
                        ? {
                            backgroundColor: isDark ? 'var(--brand-accent)' : 'var(--brand-primary)',
                            color: isDark ? 'var(--brand-on-accent)' : 'var(--brand-on-primary)',
                          }
                        : undefined
                    }
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Mobile horizontal snap carousel · Desktop responsive grid */}
        <div
          ref={carouselRef}
          onScroll={handleCarouselScroll}
          className={`flex overflow-x-auto snap-x snap-mandatory gap-4 pb-3 -mx-4 px-4 md:mx-0 md:px-0 md:pb-0 md:grid ${desktopCols} md:overflow-visible`}
        >
          {visibleGallery.map((item, idx) => (
            <SpotlightCard
              key={`${item.tag}-${idx}`}
              as="figure"
              staggerMs={idx * 75}
              className={`luxury-card-rim shrink-0 w-[82vw] sm:w-[58vw] md:w-auto snap-start flex flex-col justify-between overflow-hidden ${cardSurface} ${tokens.radiusCard} ${tokens.shadowCard} transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-[#D4AF37]/60`}
            >
              <button
                type="button"
                onClick={(e) => {
                  triggerBtnRef.current = e.currentTarget;
                  setActiveIndex(idx);
                }}
                aria-label={
                  isEn
                    ? `Open gallery image ${idx + 1}: ${item.tag}`
                    : `Agrandir la photo ${idx + 1} : ${item.tag}`
                }
                className="relative w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#D4AF37]"
              >
                <SmartImage
                  src={item.url}
                  alt={item.caption}
                  categoryId={categoryId}
                  neighborhood={contact.neighborhood}
                  aspectClass="aspect-[4/3]"
                  imgClassName={
                    reducedMotion ? '' : 'transition-transform duration-700 ease-out group-hover:scale-105'
                  }
                />
                <span className="transform-gpu absolute top-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-full bg-zinc-950/70 text-[#E8CC6E] backdrop-blur-md border border-[#CBD5E1]/35 group-hover:scale-105 group-hover:border-[#D4AF37]/70 transition-all duration-200">
                  <Maximize2 className="w-4 h-4" aria-hidden="true" />
                </span>
              </button>

              <figcaption className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
                <p className={`text-sm leading-relaxed ${mutedText}`}>{item.caption}</p>
                <div
                  className={`pt-3 border-t ${dividerClass} flex items-center justify-between gap-2 text-xs`}
                >
                  <span
                    className="font-semibold truncate"
                    style={{ color: isDark ? '#E8CC6E' : 'var(--brand-primary)' }}
                  >
                    {item.tag}
                  </span>
                  <span className={`tabular-nums shrink-0 ${subtleMeta}`}>
                    0{idx + 1} / 0{visibleGallery.length}
                  </span>
                </div>
              </figcaption>
            </SpotlightCard>
          ))}
        </div>

        {/* Item 76: Mobile prev/next controls + dot indicators */}
        {visibleGallery.length > 1 && (
          <div className="md:hidden flex items-center justify-between gap-3 pt-1">
            <button
              type="button"
              onClick={() => scrollToSlide(carouselIndex - 1)}
              disabled={carouselIndex <= 0}
              aria-label={isEn ? 'Previous photo' : 'Photo précédente'}
              className={`inline-flex items-center justify-center min-h-[44px] min-w-[44px] border ${dividerClass} disabled:opacity-35 ${tokens.radiusButton}`}
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>

            <div
              className="flex items-center justify-center gap-2"
              role="tablist"
              aria-label={isEn ? 'Gallery slides' : 'Navigation galerie'}
            >
              {visibleGallery.map((item, idx) => {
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

            <button
              type="button"
              onClick={() => scrollToSlide(carouselIndex + 1)}
              disabled={carouselIndex >= visibleGallery.length - 1}
              aria-label={isEn ? 'Next photo' : 'Photo suivante'}
              className={`inline-flex items-center justify-center min-h-[44px] min-w-[44px] border ${dividerClass} disabled:opacity-35 ${tokens.radiusButton}`}
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      {/* Interactive Full-Screen Lightbox Modal (Items 77-82) */}
      {activeItem && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/92 backdrop-blur-md p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={isEn ? 'Gallery Lightbox' : 'Visionneuse showroom'}
          onClick={() => setActiveIndex(null)}
        >
          <div
            ref={lightboxRef}
            className="animate-state-swap relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-zinc-900 border border-[#CBD5E1]/25 rounded-2xl shadow-2xl text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-[1.5px] w-full luxe-hairline" aria-hidden="true" />
            <div className="px-4 sm:px-5 py-3 border-b border-white/10 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 text-xs sm:text-sm min-w-0">
                <span className="font-semibold truncate" style={{ color: '#E8CC6E' }}>
                  {activeItem.tag}
                </span>
                <span aria-hidden="true" className="opacity-40">
                  ·
                </span>
                <span className="tabular-nums text-zinc-300 shrink-0">
                  0{activeIndex + 1} / 0{visibleGallery.length}
                </span>
              </div>

              <button
                type="button"
                data-lightbox-close
                onClick={() => setActiveIndex(null)}
                aria-label={isEn ? 'Close lightbox' : 'Fermer la visionneuse'}
                className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-lg hover:bg-white/10 active:scale-[0.97] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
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

            <div className="p-4 sm:p-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-sm sm:text-base text-zinc-200 leading-relaxed min-w-0">
                  {activeItem.caption}
                </p>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {/* Item 79: Direct WhatsApp inquiry CTA for viewed photo/model */}
                  <a
                    href={buildSectorInquiryUrl(
                      contact.whatsapp,
                      brand.shortName,
                      activeItem.tag,
                      [activeItem.caption],
                      language
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-sheen inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-lg text-xs font-semibold border border-white/20 whitespace-nowrap hover:opacity-95 transition-opacity"
                    style={{
                      backgroundColor: 'var(--brand-accent)',
                      color: 'var(--brand-on-accent)',
                    }}
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{isEn ? 'Ask on WhatsApp' : 'Demander sur WhatsApp'}</span>
                  </a>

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

              {/* Item 78: Clickable Lightbox thumbnail strip */}
              {visibleGallery.length > 1 && (
                <div className="flex items-center gap-2 overflow-x-auto pt-2 border-t border-white/10">
                  {visibleGallery.map((thumb, idx) => (
                    <button
                      key={`lb-thumb-${thumb.tag}-${idx}`}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={
                        isEn ? `Select photo ${idx + 1}` : `Afficher la photo ${idx + 1}`
                      }
                      className={`shrink-0 w-20 overflow-hidden rounded-lg border transition-all ${
                        activeIndex === idx
                          ? 'border-[#D4AF37] ring-2 ring-[#D4AF37]/50 opacity-100'
                          : 'border-white/15 opacity-55 hover:opacity-90'
                      }`}
                    >
                      <SmartImage
                        src={thumb.url}
                        alt={thumb.tag}
                        categoryId={categoryId}
                        neighborhood={contact.neighborhood}
                        aspectClass="aspect-[4/3]"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
