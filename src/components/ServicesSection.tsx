import { useEffect, useState } from 'react';
import {
  ArrowDownRight,
  Award,
  Car,
  Check,
  CheckCheck,
  Clock,
  Copy,
  KeyRound,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react';
import type { ResolvedClientConfig, ServiceItem } from '../types/client';
import type { ThemeTokens } from '../utils/themeEngine';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { useHydrated } from '../hooks/useHydrated';
import { getServiceFilterTabs } from '../utils/themeEngine';
import {
  buildQuickRequestMessage,
  buildServiceInquiryUrl,
  buildWhatsAppUrl,
  getConakryGreeting,
} from '../utils/whatsapp';
import { SectionSkeleton } from './SectionSkeleton';
import { SmartImage } from './SmartImage';
import { SpotlightCard } from './SpotlightCard';

interface ServicesSectionProps {
  config: ResolvedClientConfig;
  tokens: ThemeTokens;
  selectedServices?: string[];
  onToggleService?: (title: string) => void;
  onClearServices?: () => void;
  isLoading?: boolean;
}

export function ServicesSection({
  config,
  tokens,
  selectedServices,
  onToggleService,
  onClearServices,
  isLoading = false,
}: ServicesSectionProps) {
  const { services, brand, contact, language, palette, categoryId } = config;
  const isEn = language === 'en';
  const isDark = palette.surfaceMode === 'dark';
  const hydrated = useHydrated();

  const filterTabs = getServiceFilterTabs(services, language);
  const [activeTab, setActiveTab] = useState<string>(filterTabs[0] ?? '');
  const [localSelectedServices, setLocalSelectedServices] = useState<string[]>([]);
  const [copiedQuickPreview, setCopiedQuickPreview] = useState(false);
  const { ref: headerRef, isVisible: headerVisible, reducedMotion } =
    useRevealOnScroll<HTMLDivElement>();

  const activeServiceTitles =
    selectedServices !== undefined ? selectedServices : localSelectedServices;

  const toggleServiceSelection = (title: string) => {
    if (onToggleService) {
      onToggleService(title);
    } else {
      setLocalSelectedServices((prev) =>
        prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title]
      );
    }
    setCopiedQuickPreview(false);
  };

  const clearAllSelections = () => {
    if (onClearServices) {
      onClearServices();
    } else {
      setLocalSelectedServices([]);
    }
    setCopiedQuickPreview(false);
  };

  const selectionSignature = activeServiceTitles.join('|');
  useEffect(() => {
    setCopiedQuickPreview(false);
  }, [selectionSignature]);

  const selectedServiceObjects = services.filter((item) =>
    activeServiceTitles.includes(item.title)
  );

  const quickPreviewMessage =
    selectedServiceObjects.length > 0
      ? buildQuickRequestMessage({
          brandName: brand.shortName,
          needType:
            selectedServiceObjects.length > 1
              ? isEn
                ? `Bundled Express Quote (${selectedServiceObjects.length} services)`
                : `Devis Express (${selectedServiceObjects.length} prestations)`
              : isEn
                ? 'Express Quote / Info'
                : 'Devis Express / Renseignement',
          selectedItem: selectedServiceObjects
            .map((item) => `${item.title} (${item.priceOrNote})`)
            .join(' + '),
          neighborhood: contact.neighborhood,
          greeting: getConakryGreeting(new Date(), language),
          lang: language,
        })
      : '';

  const quickPreviewWaHref =
    selectedServiceObjects.length > 0
      ? buildWhatsAppUrl(contact.whatsapp, quickPreviewMessage)
      : '';

  const handleCopyQuickPreview = async () => {
    if (!quickPreviewMessage) return;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(quickPreviewMessage);
      } else {
        throw new Error('Clipboard unavailable');
      }
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = quickPreviewMessage;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedQuickPreview(true);
    window.setTimeout(() => setCopiedQuickPreview(false), 2000);
  };

  const visibleServices =
    !activeTab || activeTab === filterTabs[0]
      ? services
      : services.filter((item) => item.tag === activeTab);

  const cardSurface = isDark ? tokens.surfaceCardDark : tokens.surfaceCardLight;
  const mutedText = isDark ? 'text-zinc-300' : 'text-zinc-600';
  const subtleMeta = isDark ? 'text-zinc-400' : 'text-zinc-500';
  const dividerClass = isDark ? tokens.borderDark : tokens.borderLight;

  const gridCols =
    visibleServices.length === 1
      ? 'grid-cols-1 max-w-2xl'
      : visibleServices.length === 2 || visibleServices.length === 4
        ? 'grid-cols-1 md:grid-cols-2'
        : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';

  // Item 60: Domain-matched service icons
  const renderServiceIcon = (service: ServiceItem, idx: number) => {
    const iconClass = 'w-4 h-4 shrink-0';
    const tagLower = `${service.tag} ${service.title}`.toLowerCase();
    if (tagLower.includes('location')) {
      return <KeyRound className={iconClass} aria-hidden="true" />;
    }
    if (tagLower.includes('entretien') || tagLower.includes('atelier')) {
      return <Wrench className={iconClass} aria-hidden="true" />;
    }
    if (tagLower.includes('assurance') || tagLower.includes('garantie')) {
      return <ShieldCheck className={iconClass} aria-hidden="true" />;
    }
    if (tagLower.includes('vente') || tagLower.includes('4x4') || tagLower.includes('marques')) {
      return <Car className={iconClass} aria-hidden="true" />;
    }
    return idx % 2 === 0 ? (
      <Award className={iconClass} aria-hidden="true" />
    ) : (
      <ShieldCheck className={iconClass} aria-hidden="true" />
    );
  };

  if (isLoading || !hydrated) {
    return (
      <SectionSkeleton
        variant="services"
        tokens={tokens}
        isDark={isDark}
        cardCount={services.length || 3}
      />
    );
  }

  const isAuto = categoryId === 'auto';

  return (
    <section id="services" className="scroll-mt-24 relative overflow-x-clip py-12 sm:py-16 px-4 sm:px-6">
      <div className="relative max-w-6xl mx-auto space-y-7">
        <div
          ref={headerRef}
          className={`flex flex-col sm:flex-row sm:items-end justify-between gap-4 ${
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
                    ? 'Showroom & After-Sales'
                    : 'Pôles Showroom, Location & Atelier'
                  : isEn
                    ? 'Core Services'
                    : 'Nos prestations'}
              </span>
            </p>
            <h2
              className={`font-display text-2xl sm:text-3xl font-bold text-balance ${tokens.headingTracking}`}
            >
              {isAuto
                ? isEn
                  ? 'Sales, 4x4 Rental, Insurance & Maintenance in Ratoma'
                  : 'Vente 4x4, Location, Assurance & Entretien à Ratoma'
                : isEn
                  ? `How ${brand.shortName} supports your goals`
                  : `Des solutions concrètes adaptées à Conakry`}
            </h2>
          </div>
          <p className={`text-sm max-w-sm ${mutedText}`}>
            {isAuto
              ? isEn
                ? 'Filter by specialty or select services to generate a bundled WhatsApp quote.'
                : 'Filtrez par pôle ou sélectionnez plusieurs prestations pour préparer un devis WhatsApp groupé.'
              : isEn
                ? 'Filter by specialty or tap any card to launch a pre-filled WhatsApp inquiry.'
                : 'Filtrez par pôle ou touchez une offre pour envoyer une demande pré-remplie sur WhatsApp.'}
          </p>
        </div>

        {/* Interactive Offer / Category Filter Tabs */}
        {filterTabs.length > 0 && (
          <div
            className={`flex items-center gap-2 overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 ${
              !reducedMotion ? `reveal-item ${headerVisible ? 'is-revealed' : ''}` : ''
            }`}
            style={!reducedMotion ? { transitionDelay: '70ms' } : undefined}
            role="group"
            aria-label={isEn ? 'Filter services by specialty' : 'Filtrer les services'}
          >
            {filterTabs.map((tab) => {
              const active = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  aria-pressed={active}
                  className={`transform-gpu min-h-[44px] px-4 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 border transition-all duration-200 ${
                    reducedMotion ? '' : 'active:scale-[0.97]'
                  } ${tokens.radiusButton} ${
                    active
                      ? 'border-white/25 shadow-md ring-1 ring-[#D4AF37]/60'
                      : `${dividerClass} ${
                          isDark
                            ? 'bg-zinc-900/80 text-zinc-300 hover:bg-zinc-800 hover:border-[#CBD5E1]/60 hover:text-white'
                            : 'bg-white text-zinc-700 hover:bg-zinc-50 hover:border-[#CBD5E1] hover:text-zinc-950'
                        }`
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
                  {tab}
                </button>
              );
            })}
          </div>
        )}

        <div key={`${categoryId}-${activeTab || 'all'}`} className={`grid ${gridCols} gap-4 sm:gap-5 animate-state-swap`}>
          {visibleServices.map((service, index) => {
            const waHref = buildServiceInquiryUrl(
              contact.whatsapp,
              brand.shortName,
              service.title,
              language
            );
            const numPrefix = String(index + 1).padStart(2, '0');
            const isSelected = activeServiceTitles.includes(service.title);

            return (
              <div
                key={`${categoryId}-${activeTab || 'all'}-${service.title}`}
                onClick={(e) => {
                  if ((e.target as HTMLElement).closest('a, button')) return;
                  toggleServiceSelection(service.title);
                }}
                className="group/service flex cursor-pointer"
              >
                <SpotlightCard
                  as="article"
                  reveal={activeTab === (filterTabs[0] ?? '')}
                  staggerMs={index * 70}
                  className={`relative z-10 w-full luxury-card-rim flex flex-col justify-between overflow-hidden ${cardSurface} ${tokens.radiusCard} ${tokens.shadowCard} transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:border-[#D4AF37]/70 ${
                    isSelected ? 'specular-card-selected -translate-y-0.5 ring-1 ring-[#D4AF37]/50' : ''
                  }`}
                >
                  {service.imageUrl && (
                    <div className="relative overflow-hidden border-b border-black/10 dark:border-white/10">
                      <SmartImage
                        src={service.imageUrl}
                        alt={service.title}
                        categoryId={categoryId}
                        neighborhood={contact.neighborhood}
                        aspectClass="aspect-[16/10]"
                        imgClassName={
                          reducedMotion
                            ? ''
                            : 'transition-transform duration-500 ease-out group-hover/service:scale-[1.04]'
                        }
                      />
                      <span
                        className="absolute top-3 left-3 inline-flex items-center px-2 py-0.5 rounded bg-zinc-950/80 backdrop-blur-md text-xs font-mono-tabular font-bold border border-white/20"
                        style={{ color: 'var(--metal-soft)' }}
                        aria-hidden="true"
                      >
                        {numPrefix}
                      </span>
                      {isSelected && (
                        <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded bg-zinc-950/90 backdrop-blur-md text-[11px] font-semibold text-[#E8CC6E] border border-[#D4AF37]/75 shadow-sm animate-state-swap">
                          <Check className="w-3 h-3 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                          <span>{isEn ? 'Selected' : 'Sélectionné'}</span>
                        </span>
                      )}
                    </div>
                  )}

                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <div className="inline-flex items-center gap-2 text-xs font-semibold">
                          <span
                            className={`w-7 h-7 flex items-center justify-center shrink-0 border border-[var(--metal-secondary)]/45 dark:border-white/15 group-hover/service:border-[var(--metal-primary)]/75 transition-colors ${tokens.radiusInner}`}
                            style={{
                              backgroundColor: 'rgb(var(--brand-secondary-rgb) / 0.14)',
                              color: isDark ? 'var(--metal-soft)' : 'var(--brand-secondary)',
                            }}
                          >
                            {renderServiceIcon(service, index)}
                          </span>
                          <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                            {service.tag}
                          </span>
                        </div>

                        {!service.imageUrl && (
                          <span className="inline-flex items-center gap-1.5 text-xs font-mono-tabular font-semibold">
                            {isSelected && (
                              <span className="inline-flex items-center gap-1 text-[#D4AF37] text-xs font-sans">
                                <Check className="w-3 h-3" aria-hidden="true" />
                                <span>{isEn ? 'Active' : 'Actif'}</span>
                              </span>
                            )}
                            <span className={subtleMeta}>{numPrefix}</span>
                          </span>
                        )}
                      </div>

                      <h3 className="font-display text-lg sm:text-xl font-bold leading-snug">
                        {service.title}
                      </h3>

                      <p className={`text-sm leading-relaxed ${mutedText}`}>{service.description}</p>
                    </div>

                    <div className={`pt-4 mt-5 border-t ${dividerClass} space-y-3`}>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold tabular-nums">
                          <Clock
                            className="w-3.5 h-3.5 shrink-0 text-[#D4AF37]"
                            aria-hidden="true"
                          />
                          <span>{service.priceOrNote}</span>
                        </span>

                        <button
                          type="button"
                          onClick={() => toggleServiceSelection(service.title)}
                          aria-pressed={isSelected}
                          className={`transform-gpu inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 text-xs font-semibold border transition-all duration-150 ${
                            reducedMotion ? '' : 'active:scale-[0.97]'
                          } ${tokens.radiusButton} ${
                            isSelected
                              ? 'border-[#D4AF37] ring-1 ring-[#D4AF37]/40 shadow-sm'
                              : `${dividerClass} hover:border-[#D4AF37]/70 hover:bg-black/5 dark:hover:bg-white/5`
                          }`}
                          style={
                            isSelected
                              ? {
                                  backgroundColor: isDark ? 'rgba(212, 175, 55, 0.16)' : 'var(--brand-primary)',
                                  color: isDark ? '#E8CC6E' : 'var(--brand-on-primary)',
                                }
                              : undefined
                          }
                        >
                          {isSelected ? (
                            <>
                              <Check className="w-3.5 h-3.5 shrink-0 text-[#E8CC6E]" aria-hidden="true" />
                              <span>{isEn ? 'Selected' : 'Sélectionné'}</span>
                            </>
                          ) : (
                            <>
                              <Sparkles className="w-3.5 h-3.5 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                              <span>{isEn ? 'Select offer' : 'Sélectionner'}</span>
                            </>
                          )}
                        </button>
                      </div>

                      <a
                        href={waHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`btn-sheen transform-gpu inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 text-xs sm:text-sm font-semibold whitespace-nowrap w-full border transition-all duration-150 hover:opacity-95 ${
                          isSelected
                            ? 'border-white/25 shadow-sm'
                            : isDark
                              ? 'border-white/25 bg-white/10 text-white hover:bg-white/15'
                              : 'border-[#D4AF37]/50 bg-[rgb(var(--brand-primary-rgb)/0.1)] text-[var(--brand-primary)] hover:bg-[rgb(var(--brand-primary-rgb)/0.16)]'
                        } ${reducedMotion ? '' : 'active:scale-[0.97]'} ${tokens.radiusButton}`}
                        style={
                          isSelected
                            ? {
                                backgroundColor: isDark ? 'var(--brand-accent)' : 'var(--brand-primary)',
                                color: isDark ? 'var(--brand-on-accent)' : 'var(--brand-on-primary)',
                              }
                            : undefined
                        }
                      >
                        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>{isEn ? 'Inquire on WhatsApp' : 'Demander sur WhatsApp'}</span>
                      </a>
                    </div>
                  </div>
                </SpotlightCard>
              </div>
            );
          })}
        </div>

        {/* Inline Interactive "Aperçu Rapide · Devis Express" Bundled Sync Bar */}
        {selectedServiceObjects.length > 0 && (
          <div
            key={selectionSignature}
            role="region"
            aria-live="polite"
            aria-label={isEn ? 'Quick WhatsApp Quote Preview' : 'Aperçu Rapide WhatsApp'}
            className={`animate-state-swap animate-preview-sync relative overflow-hidden p-4 sm:p-5 border border-[#D4AF37]/60 ${cardSurface} ${tokens.radiusCard} shadow-lg`}
          >
            <div className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] luxe-hairline" aria-hidden="true" />
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-2 min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2.5 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-bold uppercase tracking-wider" style={{ color: '#D4AF37' }}>
                    <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{isEn ? 'Express Quote Preview' : 'Aperçu Rapide · Devis Express'}</span>
                  </span>
                  <span className={`font-semibold tabular-nums ${mutedText}`}>
                    · {selectedServiceObjects.length}{' '}
                    {selectedServiceObjects.length > 1
                      ? isEn
                        ? 'services selected'
                        : 'prestations sélectionnées'
                      : isEn
                        ? 'service selected'
                        : 'prestation sélectionnée'}
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {selectedServiceObjects.map((item) => (
                    <button
                      key={item.title}
                      type="button"
                      onClick={() => toggleServiceSelection(item.title)}
                      aria-label={
                        isEn ? `Remove ${item.title}` : `Retirer ${item.title}`
                      }
                      className={`inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1 text-xs font-medium border ${dividerClass} hover:border-[#D4AF37]/65 transition-colors ${tokens.radiusButton}`}
                    >
                      <span className="truncate max-w-[220px]">{item.title}</span>
                      <X className="w-3 h-3 shrink-0 opacity-70" aria-hidden="true" />
                    </button>
                  ))}
                </div>

                <p className={`text-xs sm:text-sm leading-relaxed line-clamp-2 ${mutedText}`}>
                  {quickPreviewMessage}
                </p>
                <div className={`inline-flex items-center gap-1.5 text-[11px] font-medium ${subtleMeta}`}>
                  <CheckCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                  <span>
                    {isEn
                      ? 'Synced with the Ratoma simulator and quick-action bar.'
                      : 'Synchronisé avec le simulateur WhatsApp ci-dessus.'}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleCopyQuickPreview}
                  className={`transform-gpu inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 py-2 text-xs font-semibold border transition-all duration-150 active:scale-[0.97] ${tokens.radiusButton} ${
                    copiedQuickPreview
                      ? 'border-[#D4AF37]/75 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300'
                      : `${dividerClass} hover:border-[#CBD5E1]`
                  }`}
                >
                  {copiedQuickPreview ? (
                    <>
                      <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{isEn ? 'Copied' : 'Copié'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 shrink-0" style={{ color: '#D4AF37' }} aria-hidden="true" />
                      <span>{isEn ? 'Copy' : 'Copier'}</span>
                    </>
                  )}
                </button>

                <a
                  href="#simulateur"
                  className={`transform-gpu inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 py-2 text-xs font-semibold border ${dividerClass} hover:border-[#D4AF37]/60 transition-all duration-150 active:scale-[0.97] ${tokens.radiusButton}`}
                >
                  <span>{isEn ? 'Customize' : 'Personnaliser'}</span>
                  <ArrowDownRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={quickPreviewWaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`btn-sheen transform-gpu inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap border border-white/25 shadow-sm hover:opacity-95 active:scale-[0.97] transition-all duration-150 ${tokens.radiusButton}`}
                  style={{
                    backgroundColor: isDark ? 'var(--brand-accent)' : 'var(--brand-primary)',
                    color: isDark ? 'var(--brand-on-accent)' : 'var(--brand-on-primary)',
                  }}
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{isEn ? 'Send on WhatsApp' : 'Envoyer sur WhatsApp'}</span>
                </a>

                <button
                  type="button"
                  onClick={clearAllSelections}
                  aria-label={isEn ? 'Clear selected services' : 'Effacer la sélection'}
                  className={`transform-gpu inline-flex items-center justify-center min-h-[44px] min-w-[44px] border ${dividerClass} hover:border-[#CBD5E1] active:scale-[0.97] transition-all duration-150 ${tokens.radiusButton}`}
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
