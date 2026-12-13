import { Check, MapPin, ShieldCheck } from 'lucide-react';
import type { ResolvedClientConfig } from '../types/client';
import type { ThemeTokens } from '../utils/themeEngine';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { AnimatedStatValue } from './AnimatedStatValue';
import { SmartImage } from './SmartImage';

interface ProofSectionProps {
  config: ResolvedClientConfig;
  tokens: ThemeTokens;
}

export function ProofSection({ config, tokens }: ProofSectionProps) {
  const {
    brand,
    contact,
    images,
    stats,
    highlights,
    language,
    palette,
    categoryId,
  } = config;
  const isEn = language === 'en';
  const isDark = palette.surfaceMode === 'dark';

  const cardSurface = isDark ? tokens.surfaceCardDark : tokens.surfaceCardLight;
  const mutedText = isDark ? 'text-zinc-300' : 'text-zinc-600';
  const dividerClass = isDark ? tokens.borderDark : tokens.borderLight;

  const yearsActive = Math.max(1, 2026 - Number(brand.establishedYear || 2020));
  const displayStats =
    stats && stats.length >= 2
      ? stats.slice(0, 2)
      : [
          {
            value: `${yearsActive}+ ans`,
            label: isEn ? `Active since ${brand.establishedYear}` : `Présence depuis ${brand.establishedYear}`,
          },
          {
            value: contact.neighborhood.split(',')[0],
            label: isEn ? 'Anchored in Conakry' : 'Ancrage à Conakry',
          },
        ];

  const { ref: aboutRef, isVisible: aboutVisible, reducedMotion } = useRevealOnScroll<HTMLDivElement>();

  return (
    <section id="atouts" className="scroll-mt-24 space-y-0">
      {/* Light Editorial About & Standards Section */}
      <div className="py-12 sm:py-16 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div
            ref={aboutRef}
            className={`relative overflow-hidden p-6 sm:p-8 lg:p-10 ${cardSurface} ${tokens.radiusCard} shadow-sm ${
              !reducedMotion ? `reveal-item ${aboutVisible ? 'is-revealed' : ''}` : ''
            }`}
          >
            <div className="absolute inset-x-0 top-0 h-[1.5px] luxe-hairline" aria-hidden="true" />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#D4AF37]/50 rounded-tl-[inherit]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#CBD5E1]/50 rounded-br-[inherit]"
            />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-4">
                <p className={`inline-flex items-center gap-2 ${tokens.kickerClass}`} style={{ color: 'var(--brand-accent)' }}>
                  <span className="inline-flex items-center gap-1.5" aria-hidden="true">
                    <span className="w-1.5 h-1.5 rotate-45 border border-[#D4AF37]/80 bg-gradient-to-br from-[#D4AF37] to-[#CBD5E1] shadow-[0_0_8px_rgba(212,175,55,0.7)]" />
                    <span className="inline-block w-4 h-[1.5px] rounded-full bg-gradient-to-r from-[#D4AF37] to-[#CBD5E1]" />
                  </span>
                  <span>{isEn ? 'About & Standards' : 'À Propos · Engagements & Proximité'}</span>
                </p>
                <h2
                  className={`font-display text-2xl sm:text-3xl font-bold text-balance ${tokens.headingTracking}`}
                >
                  {isEn
                    ? `Why clients in ${contact.city} choose ${brand.shortName}`
                    : `Pourquoi faire confiance à ${brand.shortName}`}
                </h2>
                <p className={`text-sm sm:text-base leading-relaxed ${mutedText}`}>
                  {brand.description}
                </p>

                <div className={`pt-4 border-t ${dividerClass} grid grid-cols-2 gap-4`}>
                  {displayStats.map((stat) => (
                    <div key={stat.label}>
                      <p
                        className="font-display text-2xl sm:text-3xl font-bold tabular-nums truncate"
                        style={{ color: isDark ? 'var(--brand-accent)' : 'var(--brand-primary)' }}
                      >
                        <AnimatedStatValue value={stat.value} />
                      </p>
                      <p className={`text-xs mt-0.5 leading-snug ${mutedText}`}>{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7 space-y-4">
                {images?.secondaryUrl && (
                  <div className={`group overflow-hidden border ${dividerClass} ${tokens.radiusInner}`}>
                    <SmartImage
                      src={images.secondaryUrl}
                      alt={`${brand.name} — ${contact.neighborhood}`}
                      categoryId={categoryId}
                      neighborhood={contact.neighborhood}
                      aspectClass="aspect-[16/9]"
                      imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {highlights.map((item, idx) => (
                    <div
                      key={item}
                      className={`luxury-card-rim transform-gpu p-4 border ${dividerClass} ${tokens.radiusInner} flex items-start gap-3 active:scale-[0.97]`}
                    >
                      <span
                        className={`w-8 h-8 flex items-center justify-center shrink-0 border border-[#CBD5E1]/40 dark:border-white/15 ${tokens.radiusInner}`}
                        style={{
                          backgroundColor: 'rgb(var(--brand-accent-rgb) / 0.14)',
                          color: isDark ? '#E8CC6E' : 'var(--brand-primary)',
                        }}
                        aria-hidden="true"
                      >
                        {idx === 0 ? (
                          <MapPin className="w-4 h-4" />
                        ) : idx === 1 ? (
                          <ShieldCheck className="w-4 h-4" />
                        ) : (
                          <Check className="w-4 h-4" />
                        )}
                      </span>
                      <p className="text-sm font-medium leading-snug pt-0.5">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
