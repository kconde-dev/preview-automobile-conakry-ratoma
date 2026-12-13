import { useEffect, useState } from 'react';
import {
  ArrowDownRight,
  Award,
  Briefcase,
  Check,
  CheckCheck,
  Clock,
  Copy,
  Layers,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import type { ResolvedClientConfig } from '../types/client';
import type { ThemeTokens } from '../utils/themeEngine';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { useHydrated } from '../hooks/useHydrated';
import { getServiceFilterTabs } from '../utils/themeEngine';
import { buildQuickRequestMessage, buildServiceInquiryUrl, buildWhatsAppUrl } from '../utils/whatsapp';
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
                : `Devis Express (${selectedServiceObjects.length} services)`
              : isEn
                ? 'Express Quote / Info'
                : 'Devis Express / Aperçu Rapide',
          selectedItem: selectedServiceObjects
            .map((item) => `${item.title} (${item.priceOrNote})`)
            .join(' + '),
          neighborhood: contact.neighborhood,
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

  const renderAccentIcon = (idx: number) => {
    const iconClass = 'w-4 h-4 shrink-0';
    switch (idx % 4) {
      case 0:
        return <Layers className={iconClass} aria-hidden="true" />;
      case 1:
        return <Briefcase className={iconClass} aria-hidden="true" />;
      case 2:
        return <ShieldCheck className={iconClass} aria-hidden="true" />;
      default:
        return <Award className={iconClass} aria-hidden="true" />;
    }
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
                <span className="w-1.5 h-1.5 rotate-45 border border-[#D4AF37]/80 bg-gradient-to-br from-[#D4AF37] to-[#CBD5E1] shadow-[0_0_8px_rgba(212,175,55,0.7)]" />
                <span className="inline-block w-4 h-[1.5px] rounded-full bg-gradient-to-r from-[#D4AF37] to-[#CBD5E1]" />
              </span>
              <span>{isEn ? 'Core Services' : 'Nos prestations'}</span>
            </p>
            <h2
              className={`font-display text-2xl sm:text-3xl font-bold text-balance ${tokens.headingTracking}`}
            >
              {isEn
                ? `How ${brand.shortName} supports your goals`
                : `Des solutions concrètes adaptées à Conakry`}
            </h2>
          </div>
          <p className={`text-sm max-w-sm ${mutedText}`}>
            {isEn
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
                      ? 'specular-pill-active shadow-md ring-1 ring-[#D4AF37]/60'
                      : `${dividerClass} ${
                          isDark
                            ? 'bg-zinc-900/80 text-zinc-300 hover:bg-zinc-800 hover:border-[#CBD5E1]/60 hover:text-white'
                            : 'bg-white text-zinc-700 hover:bg-zinc-50 hover:border-[#CBD5E1] hover:text-zinc-950'
                        }`
                  }`}
                  style={
                    active
                      ? {
                          backgroundColor: 'var(--brand-primary)',
                          color: 'var(--brand-on-primary)',
                        }
                      : undefined
                  }
                >
                  <span className="inline-flex items-center gap-1.5">
                    {active && (
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#CBD5E1] shadow-[0_0_6px_rgba(212,175,55,0.85)] shrink-0"
                        aria-hidden="true"
                      />
                    )}
                    <span>{tab}</span>
                  </span>
                </button>
              );
            })}
          </div>
        )}

        <div key={`${categoryId}-${activeTab || 'all'}`} className="relative">
          {/* Slow-drifting keyed ambient aura behind the service cards constellation */}
          <div
            aria-hidden="true"
            className="aura-cards-a pointer-events-none absolute -top-10 -left-10 w-[260px] h-[260px] sm:w-[400px] sm:h-[400px] rounded-full blur-3xl transform-gpu opacity-70 dark:opacity-85"
            style={{
              background: isDark
                ? 'radial-gradient(circle, rgb(var(--metal-rgb) / 0.16) 0%, rgb(var(--brand-accent-rgb) / 0.14) 48%, transparent 74%)'
                : 'radial-gradient(circle, rgb(var(--metal-rgb) / 0.18) 0%, rgb(var(--brand-accent-rgb) / 0.1) 50%, transparent 74%)',
            }}
          />
          <div
            aria-hidden="true"
            className="aura-cards-b pointer-events-none absolute -bottom-12 -right-8 w-[280px] h-[280px] sm:w-[440px] sm:h-[440px] rounded-full blur-3xl transform-gpu opacity-70 dark:opacity-85"
            style={{
              background: isDark
                ? 'radial-gradient(circle, rgb(var(--brand-primary-rgb) / 0.28) 0%, rgb(var(--metal-secondary-rgb) / 0.14) 48%, transparent 75%)'
                : 'radial-gradient(circle, rgb(var(--brand-primary-rgb) / 0.11) 0%, rgb(var(--metal-secondary-rgb) / 0.16) 52%, transparent 76%)',
            }}
          />

          <div className={`relative z-10 grid ${gridCols} gap-4 sm:gap-5 animate-state-swap`}>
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
                  className="group/service relative flex cursor-pointer"
                >
                  {/* Individual slow-drifting aura orb anchored behind each service card */}
                  <div
                    aria-hidden="true"
                    className={`aura-card-glow pointer-events-none absolute -inset-2 rounded-[1.5rem] blur-2xl transition-opacity duration-500 transform-gpu ${
                      isSelected ? 'opacity-95' : 'opacity-55 group-hover/service:opacity-95'
                    }`}
                    style={{
                      animationDelay: `${index * -2.3}s`,
                      background: isDark
                        ? 'radial-gradient(ellipse at 30% 25%, rgb(var(--metal-rgb) / 0.22) 0%, rgb(var(--brand-accent-rgb) / 0.16) 46%, transparent 78%)'
                        : 'radial-gradient(ellipse at 30% 25%, rgb(var(--metal-rgb) / 0.2) 0%, rgb(var(--brand-accent-rgb) / 0.12) 46%, transparent 78%)',
                    }}
                  />
                  <SpotlightCard
                    as="article"
                    reveal={activeTab === (filterTabs[0] ?? '')}
                    staggerMs={index * 70}
                    className={`relative z-10 w-full luxury-card-rim flex flex-col justify-between ${cardSurface} ${tokens.radiusCard} ${tokens.shadowCard} transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:border-[#D4AF37]/75 ${
                      isSelected ? 'specular-card-selected -translate-y-1 ring-1 ring-[#D4AF37]/50' : ''
                    }`}
                  >
                    {/* Specular gold & silver corner brackets */}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute top-0 left-0 w-3.5 h-3.5 border-t-2 border-l-2 rounded-tl-[inherit] transition-all duration-300 ${
                        isSelected
                          ? 'border-[#D4AF37] opacity-100'
                          : 'border-[#D4AF37]/50 opacity-0 group-hover/service:opacity-100'
                      }`}
                    />
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute bottom-0 right-0 w-3.5 h-3.5 border-b-2 border-r-2 rounded-br-[inherit] transition-all duration-300 ${
                        isSelected
                          ? 'border-[#CBD5E1] opacity-100'
                          : 'border-[#CBD5E1]/50 opacity-0 group-hover/service:opacity-100'
                      }`}
                    />

                    {service.imageUrl && (
                      <div className="relative overflow-hidden">
                        <SmartImage
                          src={service.imageUrl}
                          alt={service.title}
                          categoryId={categoryId}
                          neighborhood={contact.neighborhood}
                          aspectClass="aspect-[16/10]"
                          imgClassName="transition-transform duration-700 ease-out group-hover/service:scale-105 group-hover:scale-105"
                        />
                        <span
                          className="absolute top-3 left-3 inline-flex items-center justify-center gap-1.5 px-2.5 py-1 rounded-md bg-zinc-950/80 backdrop-blur-md text-xs font-mono-tabular font-bold border border-[#CBD5E1]/35 shadow-xs"
                          style={{ color: 'var(--metal-soft)' }}
                          aria-hidden="true"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#CBD5E1]" />
                          <span>{numPrefix}</span>
                        </span>
                        {isSelected && (
                          <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-zinc-950/90 backdrop-blur-md text-[11px] font-semibold text-[#E8CC6E] border border-[#D4AF37]/75 shadow-sm animate-state-swap">
                            <Check className="w-3 h-3 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                            <span>{isEn ? 'Selected for quote' : 'Sélectionné'}</span>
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
                                backgroundColor: 'rgb(var(--brand-secondary-rgb) / 0.12)',
                                color: isDark ? 'var(--metal-soft)' : 'var(--brand-secondary)',
                              }}
                            >
                              {renderAccentIcon(index)}
                            </span>
                            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-semibold border border-[var(--metal-secondary)]/35 dark:border-white/15 bg-black/[0.02] dark:bg-white/[0.03] text-zinc-700 dark:text-zinc-300">
                              {service.tag}
                            </span>
                          </div>

                          {!service.imageUrl && (
                            <span className="inline-flex items-center gap-1.5 text-xs font-mono-tabular font-semibold">
                              {isSelected && (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#D4AF37]/15 text-[#D4AF37] border border-[#D4AF37]/50 text-[11px] font-sans">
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
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-[var(--metal-secondary)]/40 dark:border-white/15 bg-black/[0.02] dark:bg-white/[0.03] text-xs sm:text-sm font-semibold tabular-nums">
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
                                ? 'specular-pill-active shadow-sm'
                                : `${dividerClass} hover:border-[#D4AF37]/70 hover:bg-black/5 dark:hover:bg-white/5`
                            }`}
                            style={
                              isSelected
                                ? {
                                    backgroundColor: 'var(--brand-primary)',
                                    color: 'var(--brand-on-primary)',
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
                                <span>{isEn ? 'Select offer' : 'Sélectionner cette offre'}</span>
                              </>
                            )}
                          </button>
                        </div>

                        <a
                          href={waHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`btn-sheen transform-gpu inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 text-xs sm:text-sm font-semibold whitespace-nowrap w-full border border-[#D4AF37]/50 shadow-sm transition-all duration-150 hover:opacity-95 hover:border-[#D4AF37] ${
                            reducedMotion ? '' : 'active:scale-[0.97]'
                          } ${tokens.radiusButton}`}
                          style={{
                            backgroundColor: isSelected ? 'var(--brand-primary)' : 'rgb(var(--brand-primary-rgb) / 0.12)',
                            color: isSelected ? 'var(--brand-on-primary)' : isDark ? '#ffffff' : 'var(--brand-primary)',
                          }}
                        >
                          <MessageCircle className="w-4 h-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                          <span>{isEn ? 'Inquire on WhatsApp' : 'Demander sur WhatsApp'}</span>
                        </a>
                      </div>
                    </div>
                  </SpotlightCard>
                </div>
              );
            })}
          </div>
        </div>

        {/* Inline Interactive "Aperçu Rapide · Devis Express" Bundled Sync Bar */}
        {selectedServiceObjects.length > 0 && (
          <div
            key={selectionSignature}
            role="region"
            aria-live="polite"
            aria-label={isEn ? 'Quick WhatsApp Quote Preview' : 'Aperçu Rapide WhatsApp'}
            className={`animate-state-swap animate-preview-sync relative overflow-hidden p-4 sm:p-5 border border-[#D4AF37]/60 ${cardSurface} ${tokens.radiusCard} shadow-lg`}
            style={{
              boxShadow:
                '0 18px 36px -14px rgba(212, 175, 55, 0.25), inset 0 1px 0 rgba(203, 213, 225, 0.45)',
            }}
          >
            <div className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] luxe-hairline" aria-hidden="true" />
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-2 min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-bold uppercase tracking-wider" style={{ color: '#D4AF37' }}>
                    <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{isEn ? 'Express Quote Preview' : 'Aperçu Rapide · Devis Express'}</span>
                  </span>
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold border border-[#D4AF37]/50 bg-[#D4AF37]/12 text-[#D4AF37] tabular-nums">
                    {selectedServiceObjects.length}{' '}
                    {selectedServiceObjects.length > 1
                      ? isEn
                        ? 'services selected'
                        : 'services sélectionnés'
                      : isEn
                        ? 'service selected'
                        : 'service sélectionné'}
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
                      className={`inline-flex items-center gap-1.5 min-h-[32px] px-2.5 py-1 rounded-full text-xs font-medium border ${dividerClass} hover:border-[#D4AF37]/65 transition-colors`}
                    >
                      <span className="truncate max-w-[200px]">{item.title}</span>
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
                      ? 'Synced with the simulator below and the mobile WhatsApp bar.'
                      : 'Synchronisé avec le simulateur et la barre WhatsApp mobile.'}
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
                  href="#offres"
                  className={`transform-gpu inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 py-2 text-xs font-semibold border ${dividerClass} hover:border-[#D4AF37]/60 transition-all duration-150 active:scale-[0.97] ${tokens.radiusButton}`}
                >
                  <span>{isEn ? 'Customize' : 'Personnaliser'}</span>
                  <ArrowDownRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={quickPreviewWaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`btn-sheen transform-gpu inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap border border-[#D4AF37]/60 shadow-sm hover:opacity-95 active:scale-[0.97] transition-all duration-150 ${tokens.radiusButton}`}
                  style={{
                    backgroundColor: 'var(--brand-primary)',
                    color: 'var(--brand-on-primary)',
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
