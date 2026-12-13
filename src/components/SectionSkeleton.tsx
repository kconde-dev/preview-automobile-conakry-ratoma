import type { ThemeTokens } from '../utils/themeEngine';

export type SectionSkeletonVariant = 'services' | 'gallery' | 'contact';

interface SectionSkeletonProps {
  variant: SectionSkeletonVariant;
  tokens: ThemeTokens;
  isDark?: boolean;
  cardCount?: number;
}

export function SectionSkeleton({
  variant,
  tokens,
  isDark = false,
  cardCount,
}: SectionSkeletonProps) {
  const cardSurface = isDark ? tokens.surfaceCardDark : tokens.surfaceCardLight;
  const dividerClass = isDark ? tokens.borderDark : tokens.borderLight;

  if (variant === 'services') {
    const count = cardCount ?? 3;
    const gridCols =
      count === 1
        ? 'grid-cols-1 max-w-2xl'
        : count === 2 || count === 4
          ? 'grid-cols-1 md:grid-cols-2'
          : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';

    return (
      <section
        id="services"
        aria-busy="true"
        aria-label="Chargement des prestations"
        className="scroll-mt-24 py-12 sm:py-16 px-4 sm:px-6"
      >
        <div className="max-w-6xl mx-auto space-y-7">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2.5 max-w-2xl w-full">
              <div className="h-3.5 w-32 rounded-full luxe-skeleton" />
              <div className="h-8 sm:h-9 w-80 max-w-full rounded-lg luxe-skeleton" />
            </div>
            <div className="h-10 w-64 max-w-full rounded-lg luxe-skeleton" />
          </div>

          <div className="flex items-center gap-2 overflow-hidden">
            {[96, 120, 108, 116].map((width, idx) => (
              <div
                key={idx}
                className={`h-[44px] shrink-0 luxe-skeleton ${tokens.radiusButton}`}
                style={{ width }}
              />
            ))}
          </div>

          <div className={`grid ${gridCols} gap-4 sm:gap-5`}>
            {Array.from({ length: count }).map((_, idx) => (
              <div
                key={idx}
                className={`overflow-hidden flex flex-col justify-between ${cardSurface} ${tokens.radiusCard} ${tokens.shadowCard}`}
              >
                <div className="aspect-[16/10] w-full luxe-skeleton" />
                <div className="p-5 sm:p-6 space-y-4">
                  <div className="flex items-center gap-2.5">
                    <div className={`w-7 h-7 luxe-skeleton ${tokens.radiusInner}`} />
                    <div className="h-3.5 w-28 rounded-full luxe-skeleton" />
                  </div>
                  <div className="space-y-2">
                    <div className="h-6 w-3/4 rounded-md luxe-skeleton" />
                    <div className="h-4 w-full rounded-md luxe-skeleton" />
                    <div className="h-4 w-5/6 rounded-md luxe-skeleton" />
                  </div>
                  <div className={`pt-4 border-t ${dividerClass} space-y-3`}>
                    <div className="flex items-center justify-between gap-2">
                      <div className="h-4 w-32 rounded-md luxe-skeleton" />
                      <div className={`h-[44px] w-28 luxe-skeleton ${tokens.radiusButton}`} />
                    </div>
                    <div className={`h-[44px] w-full luxe-skeleton ${tokens.radiusButton}`} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (variant === 'gallery') {
    const count = cardCount ?? 3;
    const desktopCols =
      count >= 4 ? 'md:grid-cols-2 lg:grid-cols-4' : 'md:grid-cols-3';

    return (
      <section
        id="galerie"
        aria-busy="true"
        aria-label="Chargement de la galerie"
        className="scroll-mt-24 py-12 sm:py-16 px-4 sm:px-6 bg-black/[0.015] dark:bg-white/[0.015]"
      >
        <div className="max-w-6xl mx-auto space-y-7">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2.5 max-w-2xl w-full">
              <div className="h-3.5 w-44 rounded-full luxe-skeleton" />
              <div className="h-8 sm:h-9 w-72 max-w-full rounded-lg luxe-skeleton" />
            </div>
            <div className="h-4 w-52 max-w-full rounded-md luxe-skeleton" />
          </div>

          <div
            className={`flex overflow-hidden gap-4 pb-3 -mx-4 px-4 md:mx-0 md:px-0 md:pb-0 md:grid ${desktopCols}`}
          >
            {Array.from({ length: count }).map((_, idx) => (
              <div
                key={idx}
                className={`shrink-0 w-[82vw] sm:w-[58vw] md:w-auto overflow-hidden flex flex-col justify-between ${cardSurface} ${tokens.radiusCard} ${tokens.shadowCard}`}
              >
                <div className="aspect-[4/3] w-full luxe-skeleton" />
                <div className="p-4 sm:p-5 space-y-3">
                  <div className="space-y-2">
                    <div className="h-4 w-full rounded-md luxe-skeleton" />
                    <div className="h-4 w-2/3 rounded-md luxe-skeleton" />
                  </div>
                  <div className={`pt-3 border-t ${dividerClass} flex items-center justify-between`}>
                    <div className="h-3.5 w-24 rounded-full luxe-skeleton" />
                    <div className="h-3.5 w-12 rounded-full luxe-skeleton" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="md:hidden flex items-center justify-center gap-2 pt-1">
            <span className="h-2.5 w-7 rounded-full luxe-skeleton" />
            <span className="h-2.5 w-2.5 rounded-full luxe-skeleton" />
            <span className="h-2.5 w-2.5 rounded-full luxe-skeleton" />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="contact"
      aria-busy="true"
      aria-label="Chargement de la section contact"
      className="scroll-mt-24 py-12 sm:py-16 px-4 sm:px-6"
    >
      <div className="max-w-6xl mx-auto">
        <div
          className={`relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 p-5 sm:p-8 lg:p-10 ${cardSurface} ${tokens.radiusCard} ${tokens.shadowCard}`}
        >
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <div className="h-3.5 w-36 rounded-full luxe-skeleton" />
              <div className="h-8 sm:h-9 w-72 max-w-full rounded-lg luxe-skeleton" />
              <div className="space-y-2">
                <div className="h-4 w-full rounded-md luxe-skeleton" />
                <div className="h-4 w-4/5 rounded-md luxe-skeleton" />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap gap-2.5">
              <div className={`h-[46px] w-full sm:w-44 luxe-skeleton ${tokens.radiusButton}`} />
              <div className={`h-[46px] w-full sm:w-44 luxe-skeleton ${tokens.radiusButton}`} />
              <div className={`h-[46px] w-full sm:w-44 luxe-skeleton ${tokens.radiusButton}`} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
              {Array.from({ length: 4 }).map((_, idx) => (
                <div
                  key={idx}
                  className={`p-4 border ${dividerClass} ${tokens.radiusInner} space-y-3`}
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-md luxe-skeleton" />
                    <div className="h-3.5 w-24 rounded-full luxe-skeleton" />
                  </div>
                  <div className="h-4 w-5/6 rounded-md luxe-skeleton" />
                  <div className="h-4 w-2/3 rounded-md luxe-skeleton" />
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className={`p-5 sm:p-6 lg:p-7 border ${dividerClass} ${tokens.radiusCard} space-y-4`}>
              <div className="space-y-2">
                <div className="h-3.5 w-28 rounded-full luxe-skeleton" />
                <div className="h-6 w-60 max-w-full rounded-md luxe-skeleton" />
                <div className="h-4 w-full rounded-md luxe-skeleton" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="space-y-1.5">
                  <div className="h-4 w-24 rounded-md luxe-skeleton" />
                  <div className={`h-[44px] w-full luxe-skeleton ${tokens.radiusButton}`} />
                </div>
                <div className="space-y-1.5">
                  <div className="h-4 w-32 rounded-md luxe-skeleton" />
                  <div className={`h-[44px] w-full luxe-skeleton ${tokens.radiusButton}`} />
                </div>
              </div>
              <div className="space-y-1.5">
                <div className="h-4 w-28 rounded-md luxe-skeleton" />
                <div className={`h-[44px] w-full luxe-skeleton ${tokens.radiusButton}`} />
              </div>
              <div className="space-y-1.5">
                <div className="h-4 w-20 rounded-md luxe-skeleton" />
                <div className={`h-[96px] w-full luxe-skeleton ${tokens.radiusButton}`} />
              </div>
              <div className={`h-[48px] w-full luxe-skeleton ${tokens.radiusButton}`} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
