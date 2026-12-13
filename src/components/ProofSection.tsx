import { CalendarCheck, Car, Check, KeyRound, ShieldCheck } from 'lucide-react';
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
  const isAuto = categoryId === 'auto';

  const cardSurface = isDark ? tokens.surfaceCardDark : tokens.surfaceCardLight;
  const mutedText = isDark ? 'text-zinc-300' : 'text-zinc-600';
  const dividerClass = isDark ? tokens.borderDark : tokens.borderLight;

  const yearsActive = Math.max(1, 2026 - Number(brand.establishedYear || 2020));
  const baseStats =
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

  const displayStats = isAuto
    ? [
        ...baseStats,
        {
          value: '15 min',
          label: isEn ? 'WhatsApp reply' : 'Réponse devis WhatsApp',
        },
        {
          value: '4x4 / SUV',
          label: isEn ? 'Sales & rentals' : 'Vente, location & suivi',
        },
      ]
    : baseStats;

  const { ref: aboutRef, isVisible: aboutVisible, reducedMotion } = useRevealOnScroll<HTMLDivElement>();

  const renderHighlightIcon = (idx: number) => {
    switch (idx) {
      case 0:
        return <Car className="w-4 h-4" aria-hidden="true" />;
      case 1:
        return <CalendarCheck className="w-4 h-4" aria-hidden="true" />;
      case 2:
        return <KeyRound className="w-4 h-4" aria-hidden="true" />;
      case 3:
        return <ShieldCheck className="w-4 h-4" aria-hidden="true" />;
      default:
        return <Check className="w-4 h-4" aria-hidden="true" />;
    }
  };

  return (
    <section id="atouts" className="scroll-mt-24 space-y-0">
      <div className="py-12 sm:py-16 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div
            ref={aboutRef}
            className={`relative overflow-hidden p-6 sm:p-8 lg:p-10 ${cardSurface} ${tokens.radiusCard} shadow-sm ${
              !reducedMotion ? `reveal-item ${aboutVisible ? 'is-revealed' : ''}` : ''
            }`}
          >
            <div className="absolute inset-x-0 top-0 h-[1.5px] luxe-hairline" aria-hidden="true" />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-4">
                <p className={`inline-flex items-center gap-2 ${tokens.kickerClass}`} style={{ color: 'var(--brand-accent)' }}>
                  <span className="inline-flex items-center gap-1.5" aria-hidden="true">
                    <span className="w-1.5 h-1.5 rotate-45 border border-[#D4AF37]/80 bg-gradient-to-br from-[#D4AF37] to-[#CBD5E1]" />
                    <span className="inline-block w-4 h-[1.5px] rounded-full bg-gradient-to-r from-[#D4AF37] to-[#CBD5E1]" />
                  </span>
                  <span>
                    {isAuto
                      ? isEn
                        ? 'Ratoma Showroom · Standards'
                        : 'Showroom Ratoma · Engagements'
                      : isEn
                        ? 'About & Standards'
                        : 'À Propos · Engagements & Proximité'}
                  </span>
                </p>
                <h2
                  className={`font-display text-2xl sm:text-3xl font-bold text-balance ${tokens.headingTracking}`}
                >
                  {isAuto
                    ? isEn
                      ? `${brand.shortName}: Your trusted 4x4 & SUV partner in Ratoma`
                      : `${brand.shortName} : votre partenaire 4x4 & SUV à Ratoma`
                    : isEn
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
                        className="font-display text-xl sm:text-2xl font-bold tabular-nums leading-tight"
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
                  <div className={`group relative overflow-hidden border ${dividerClass} ${tokens.radiusInner}`}>
                    <SmartImage
                      src={images.secondaryUrl}
                      alt={`${brand.name} — Remise des clés au showroom de ${contact.neighborhood}`}
                      categoryId={categoryId}
                      neighborhood={contact.neighborhood}
                      aspectClass="aspect-[16/9]"
                      imgClassName={
                        reducedMotion ? '' : 'transition-transform duration-500 ease-out group-hover:scale-[1.03]'
                      }
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-3.5 sm:p-4">
                      <p className="text-xs sm:text-sm font-medium text-white">
                        {isAuto
                          ? isEn
                            ? `Accompanied key handover & vehicle inspection · ${contact.neighborhood}, ${contact.city}`
                            : `Remise des clés accompagnée & contrôle complet · Showroom ${contact.neighborhood}, ${contact.city}`
                          : `${brand.shortName} · ${contact.neighborhood}, ${contact.city}`}
                      </p>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {highlights.map((item, idx) => (
                    <div
                      key={item}
                      className={`luxury-card-rim transform-gpu p-4 border ${dividerClass} ${tokens.radiusInner} flex items-start gap-3 ${
                        reducedMotion ? '' : 'active:scale-[0.97]'
                      }`}
                    >
                      <span
                        className={`w-8 h-8 flex items-center justify-center shrink-0 border border-[#CBD5E1]/40 dark:border-white/15 ${tokens.radiusInner}`}
                        style={{
                          backgroundColor: 'rgb(var(--brand-accent-rgb) / 0.14)',
                          color: isDark ? '#E8CC6E' : 'var(--brand-primary)',
                        }}
                        aria-hidden="true"
                      >
                        {renderHighlightIcon(idx)}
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
