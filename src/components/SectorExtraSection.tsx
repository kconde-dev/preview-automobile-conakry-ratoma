import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, CheckCheck, Copy, MessageCircle, Send, Sparkles, X } from 'lucide-react';
import type { ResolvedClientConfig } from '../types/client';
import type { ThemeTokens } from '../utils/themeEngine';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import {
  buildQuickRequestMessage,
  buildQuickRequestUrl,
  buildSectorInquiryUrl,
} from '../utils/whatsapp';
import { SpotlightCard } from './SpotlightCard';

interface SectorExtraSectionProps {
  config: ResolvedClientConfig;
  tokens: ThemeTokens;
  selectedServices?: string[];
  onClearSelectedServices?: () => void;
}

export function SectorExtraSection({
  config,
  tokens,
  selectedServices = [],
  onClearSelectedServices,
}: SectorExtraSectionProps) {
  const { sectorExtra, brand, contact, language, palette } = config;
  const isEn = language === 'en';
  const isDark = palette.surfaceMode === 'dark';

  const cardSurface = isDark ? tokens.surfaceCardDark : tokens.surfaceCardLight;
  const mutedText = isDark ? 'text-zinc-300' : 'text-zinc-600';
  const subtleMeta = isDark ? 'text-zinc-400' : 'text-zinc-500';
  const dividerClass = isDark ? tokens.borderDark : tokens.borderLight;

  const quickOpts = sectorExtra.quickOptions ?? [];
  const secondaryOpts = sectorExtra.secondaryOptions ?? [];

  const defaultIntentChips = isEn
    ? ['Request a quote', 'Book appointment', 'Check rates', 'Ask a question']
    : ['Demander un devis', 'Prendre rendez-vous', 'Voir les tarifs', 'Poser une question'];

  const [intentChip, setIntentChip] = useState<string>(defaultIntentChips[0]);
  const [selectedPrimary, setSelectedPrimary] = useState<string>(quickOpts[0] ?? '');
  const [selectedSecondary, setSelectedSecondary] = useState<string>(secondaryOpts[0] ?? '');
  const [selectedOfferId, setSelectedOfferId] = useState<string | null>(null);
  const [visitorName, setVisitorName] = useState<string>('');
  const [customNote, setCustomNote] = useState<string>('');
  const [copiedMessage, setCopiedMessage] = useState<boolean>(false);
  const [syncPulseCount, setSyncPulseCount] = useState<number>(0);
  const [isSyncedFlash, setIsSyncedFlash] = useState<boolean>(false);
  const prevPreviewRef = useRef<string | null>(null);

  const { ref: headerRef, isVisible: headerVisible, reducedMotion } =
    useRevealOnScroll<HTMLDivElement>();
  const { ref: panelRef, isVisible: panelVisible } = useRevealOnScroll<HTMLDivElement>();

  const handleCopyMessage = async (textToCopy: string) => {
    let copied = false;
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(textToCopy);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied && typeof document !== 'undefined') {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = textToCopy;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        copied = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        copied = false;
      }
    }

    setCopiedMessage(true);
    window.setTimeout(() => setCopiedMessage(false), 2200);
  };

  const triggerPreviewSync = (previewText: string) => {
    if (prevPreviewRef.current === null) {
      prevPreviewRef.current = previewText;
      return;
    }
    if (prevPreviewRef.current !== previewText) {
      prevPreviewRef.current = previewText;
      setSyncPulseCount((c) => c + 1);
      setIsSyncedFlash(true);
    }
  };

  useEffect(() => {
    if (!isSyncedFlash) return;
    const timer = window.setTimeout(() => setIsSyncedFlash(false), 1100);
    return () => window.clearTimeout(timer);
  }, [isSyncedFlash, syncPulseCount]);

  const selectedServicesSummary =
    selectedServices.length > 0 ? selectedServices.join(' + ') : null;

  const activeSyncedItemTitle =
    selectedOfferId
      ? sectorExtra.items.find((item) => item.id === selectedOfferId)?.title ?? null
      : selectedServicesSummary;

  const renderMessagePreviewBox = (previewText: string, ctaHref: string) => (
    <div
      className={`relative overflow-hidden p-4 sm:p-5 border ${dividerClass} ${tokens.radiusInner} space-y-3.5 transition-colors duration-200`}
      style={{
        backgroundColor: isDark
          ? 'rgb(var(--brand-primary-rgb) / 0.16)'
          : 'rgb(var(--brand-primary-rgb) / 0.045)',
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="inline-flex items-center gap-1.5 font-semibold">
          <Sparkles className="w-3.5 h-3.5" style={{ color: '#D4AF37' }} aria-hidden="true" />
          <span>
            {isEn ? 'WhatsApp Message Preview' : 'Aperçu du message WhatsApp prêt à envoyer'}
          </span>
        </span>
        <span className={`tabular-nums transition-colors duration-200 ${isSyncedFlash ? 'font-semibold' : subtleMeta}`}
          style={isSyncedFlash ? { color: isDark ? '#E8CC6E' : 'var(--brand-primary)' } : undefined}
        >
          {isSyncedFlash
            ? isEn
              ? 'Preview synced'
              : 'Aperçu synchronisé'
            : `→ ${brand.shortName} · ${contact.phoneDisplay}`}
        </span>
      </div>

      {activeSyncedItemTitle && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#D4AF37]/50 bg-[#D4AF37]/10 px-3 py-1.5 text-xs">
          <span className="inline-flex items-center gap-1.5 font-semibold min-w-0">
            <Check className="w-3.5 h-3.5 shrink-0" style={{ color: '#D4AF37' }} aria-hidden="true" />
            <span className="truncate">
              {isEn ? 'Selected:' : 'Sélection active :'} {activeSyncedItemTitle}
            </span>
          </span>
          <button
            type="button"
            onClick={() => {
              setSelectedOfferId(null);
              onClearSelectedServices?.();
            }}
            aria-label={isEn ? 'Clear selection' : 'Retirer la sélection'}
            className="inline-flex items-center justify-center w-6 h-6 rounded hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Live-updating WhatsApp message bubble (kept mounted to prevent typing flicker) */}
      <div
        className={`rounded-2xl rounded-tl-sm p-3.5 sm:p-4 text-sm leading-relaxed border transition-all duration-200 ${
          isSyncedFlash
            ? 'animate-preview-sync border-[#D4AF37]/75 ring-1 ring-[#D4AF37]/40'
            : isDark
              ? 'border-emerald-500/25'
              : 'border-emerald-700/15'
        } ${
          isDark
            ? 'bg-emerald-950/45 text-zinc-100'
            : 'bg-[#ECFDF5]/90 text-zinc-900'
        }`}
      >
        <p className="whitespace-pre-line">{previewText}</p>
        <div className={`mt-2 flex items-center justify-end gap-1.5 text-[11px] ${subtleMeta}`}>
          <span>{isEn ? 'Ready to send' : 'Prêt à envoyer'}</span>
          <CheckCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pt-0.5">
        <button
          type="button"
          onClick={() => handleCopyMessage(previewText)}
          className={`transform-gpu inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 text-xs sm:text-sm font-semibold border transition-all duration-150 active:scale-[0.97] ${tokens.radiusButton} ${
            copiedMessage
              ? 'border-[#D4AF37]/75 bg-emerald-500/12 ring-1 ring-[#D4AF37]/35 text-emerald-700 dark:text-emerald-300'
              : `${dividerClass} ${
                  isDark
                    ? 'bg-zinc-900/80 text-zinc-100 hover:bg-zinc-800 hover:border-[#CBD5E1]/35'
                    : 'bg-white text-zinc-900 hover:bg-zinc-50 hover:border-[#CBD5E1]'
                }`
          }`}
        >
          {copiedMessage ? (
            <>
              <Check
                className="w-4 h-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                aria-hidden="true"
              />
              <span>{isEn ? 'Message copied!' : 'Message copié !'}</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4 shrink-0" style={{ color: '#D4AF37' }} aria-hidden="true" />
              <span>{isEn ? 'Copy message' : 'Copier le message'}</span>
            </>
          )}
        </button>

        <a
          href={ctaHref}
          target="_blank"
          rel="noopener noreferrer"
          className={`btn-sheen transform-gpu inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-2.5 text-sm font-semibold whitespace-nowrap border border-[#D4AF37]/45 hover:-translate-y-0.5 transition-all duration-150 hover:opacity-95 active:scale-[0.97] ${tokens.radiusButton}`}
          style={{
            backgroundColor: 'var(--brand-primary)',
            color: 'var(--brand-on-primary)',
            boxShadow: '0 12px 26px -8px rgb(var(--brand-primary-rgb) / 0.48)',
          }}
        >
          <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{isEn ? 'Send on WhatsApp' : 'Envoyer sur WhatsApp'}</span>
        </a>
      </div>
    </div>
  );

  const isQuoteMode = sectorExtra.mode === 'quote-selector';
  const selectedOffer = sectorExtra.items.find((item) => item.id === selectedOfferId) ?? null;
  const combinedSelection = [
    selectedOffer ? selectedOffer.title : selectedServicesSummary,
    selectedPrimary,
    selectedSecondary,
  ]
    .filter(Boolean)
    .join(' · ');
  const allTabValue = quickOpts[0] ?? 'Tous';
  const nonQuoteSelectedItem = selectedOffer
    ? `${selectedOffer.title} (${selectedOffer.priceOrDelay})`
    : selectedServicesSummary
      ? selectedServicesSummary
      : selectedPrimary && selectedPrimary !== allTabValue
        ? selectedPrimary
        : undefined;
  const previewParams = isQuoteMode
    ? {
        brandName: brand.shortName,
        needType: intentChip,
        selectedItem: combinedSelection,
        visitorName,
        note: customNote,
        neighborhood: contact.neighborhood,
        lang: language,
      }
    : {
        brandName: brand.shortName,
        needType: intentChip,
        selectedItem: nonQuoteSelectedItem,
        visitorName,
        note: customNote,
        neighborhood: contact.neighborhood,
        lang: language,
      };
  const previewMessage = buildQuickRequestMessage(previewParams);
  const previewActionUrl = buildQuickRequestUrl({
    whatsapp: contact.whatsapp,
    ...previewParams,
  });

  useEffect(() => {
    triggerPreviewSync(previewMessage);
  }, [previewMessage]);

  // Mode 1: Interactive Quote / Cotation Simulator + Sector Operational Cards
  if (isQuoteMode) {
    return (
      <section id="offres" className="scroll-mt-24 py-12 sm:py-16 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto space-y-8">
          <div
            ref={headerRef}
            className={`space-y-2 max-w-2xl ${
              !reducedMotion ? `reveal-item ${headerVisible ? 'is-revealed' : ''}` : ''
            }`}
          >
            <p className={`inline-flex items-center gap-2 ${tokens.kickerClass}`} style={{ color: 'var(--brand-accent)' }}>
              <span className="inline-flex items-center gap-1.5" aria-hidden="true">
                <span className="w-1.5 h-1.5 rotate-45 border border-[#D4AF37]/80 bg-gradient-to-br from-[#D4AF37] to-[#CBD5E1] shadow-[0_0_8px_rgba(212,175,55,0.7)]" />
                <span className="inline-block w-4 h-[1.5px] rounded-full bg-gradient-to-r from-[#D4AF37] to-[#CBD5E1]" />
              </span>
              <span>{isEn ? 'WhatsApp Request Simulator' : 'Mini-Simulateur de Demande WhatsApp'}</span>
            </p>
            <h2
              className={`font-display text-2xl sm:text-3xl font-bold text-balance ${tokens.headingTracking}`}
            >
              {sectorExtra.sectionTitle}
            </h2>
            <p className={`text-sm sm:text-base ${mutedText}`}>{sectorExtra.sectionSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Interactive Simulator Card */}
            <div
              ref={panelRef}
              className={`relative overflow-hidden lg:col-span-7 p-5 sm:p-7 space-y-5 ${cardSurface} ${tokens.radiusCard} shadow-sm ${
                !reducedMotion ? `reveal-item ${panelVisible ? 'is-revealed' : ''}` : ''
              }`}
            >
              <div className="absolute inset-x-0 top-0 h-[1.5px] luxe-hairline" aria-hidden="true" />
              {/* Intent Chips */}
              <div className="space-y-2">
                <p className="text-sm font-semibold">
                  {isEn ? 'What would you like to do?' : 'Votre intention'}
                </p>
                <div className="flex flex-wrap gap-2">
                  {defaultIntentChips.map((chip) => {
                    const active = intentChip === chip;
                    return (
                      <button
                        key={chip}
                        type="button"
                        onClick={() => setIntentChip(chip)}
                        aria-pressed={active}
                        className={`min-h-[44px] px-3.5 py-2 text-xs sm:text-sm font-semibold border transition-all duration-150 active:scale-[0.97] ${tokens.radiusButton} ${
                          active
                            ? 'specular-pill-active shadow-xs'
                            : `${dividerClass} hover:bg-black/5 dark:hover:bg-white/5 hover:border-[#CBD5E1]`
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
                        {chip}
                      </button>
                    );
                  })}
                </div>
              </div>

              {quickOpts.length > 0 && (
                <div className="space-y-2.5">
                  <p className="text-sm font-semibold">
                    {sectorExtra.quickOptionsLabel ?? (isEn ? 'Select option' : 'Choisir votre besoin')}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {quickOpts.map((option) => {
                      const active = selectedPrimary === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setSelectedPrimary(option)}
                          aria-pressed={active}
                          className={`min-h-[44px] px-4 py-2.5 text-left text-sm font-medium border transition-all duration-150 active:scale-[0.97] ${tokens.radiusButton} ${
                            active
                              ? 'specular-pill-active'
                              : `${dividerClass} hover:bg-black/5 dark:hover:bg-white/5 hover:border-[#CBD5E1]`
                          }`}
                          style={
                            active
                              ? {
                                  backgroundColor: 'rgb(var(--brand-primary-rgb) / 0.14)',
                                  color: isDark ? '#ffffff' : 'var(--brand-primary)',
                                }
                              : undefined
                          }
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {secondaryOpts.length > 0 && (
                <div className="space-y-2.5">
                  <p className="text-sm font-semibold">
                    {sectorExtra.secondaryOptionsLabel ?? (isEn ? 'Details' : 'Précision')}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {secondaryOpts.map((option) => {
                      const active = selectedSecondary === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setSelectedSecondary(option)}
                          aria-pressed={active}
                          className={`min-h-[44px] px-4 py-2 text-sm font-medium border transition-all duration-150 active:scale-[0.97] ${tokens.radiusButton} ${
                            active
                              ? 'specular-pill-active shadow-xs'
                              : `${dividerClass} hover:bg-black/5 dark:hover:bg-white/5 hover:border-[#CBD5E1]`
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
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label htmlFor="sector-visitor-name" className="block text-sm font-semibold">
                    {isEn ? 'Your name (optional)' : 'Votre nom (facultatif)'}
                  </label>
                  <input
                    id="sector-visitor-name"
                    type="text"
                    value={visitorName}
                    onChange={(e) => setVisitorName(e.target.value)}
                    placeholder={isEn ? 'e.g. Mamadou Diallo' : 'Ex. Mamadou Diallo'}
                    className={`w-full min-h-[44px] px-3.5 py-2 text-sm bg-transparent border ${dividerClass} focus:outline-none focus:border-[#D4AF37]/75 focus:ring-2 focus:ring-[#D4AF37]/25 transition-all duration-150 ${tokens.radiusButton}`}
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="sector-note-input" className="block text-sm font-semibold">
                    {isEn ? 'Additional note (optional)' : 'Précision utile (facultatif)'}
                  </label>
                  <input
                    id="sector-note-input"
                    type="text"
                    value={customNote}
                    onChange={(e) => setCustomNote(e.target.value)}
                    placeholder={
                      isEn
                        ? 'Neighborhood, quantity, target date...'
                        : 'Quartier, quantité, date souhaitée...'
                    }
                    className={`w-full min-h-[44px] px-3.5 py-2 text-sm bg-transparent border ${dividerClass} focus:outline-none focus:border-[#D4AF37]/75 focus:ring-2 focus:ring-[#D4AF37]/25 transition-all duration-150 ${tokens.radiusButton}`}
                  />
                </div>
              </div>

              {renderMessagePreviewBox(previewMessage, previewActionUrl)}
            </div>

            {/* Domain highlights / operational cards */}
            <div className="lg:col-span-5 space-y-3.5">
              {sectorExtra.items.map((item, idx) => {
                const itemUrl = buildSectorInquiryUrl(
                  contact.whatsapp,
                  brand.shortName,
                  item.title,
                  [item.category, item.meta],
                  language
                );
                const isOfferSelected = selectedOfferId === item.id;
                return (
                  <div
                    key={item.id}
                    onClick={(e) => {
                      if ((e.target as HTMLElement).closest('a, button')) return;
                      setSelectedOfferId(isOfferSelected ? null : item.id);
                    }}
                    className="cursor-pointer"
                  >
                    <SpotlightCard
                      as="article"
                      staggerMs={idx * 65}
                      className={`luxury-card-rim p-4 sm:p-5 space-y-2 ${cardSurface} ${tokens.radiusCard} ${tokens.shadowCard} hover:-translate-y-0.5 hover:shadow-md ${
                        isOfferSelected ? 'specular-card-selected' : ''
                      }`}
                    >
                      <div className={`relative z-10 flex items-center justify-between gap-2 text-xs ${subtleMeta}`}>
                        <span>{item.category}</span>
                        <span className="tabular-nums font-medium">{item.priceOrDelay}</span>
                      </div>
                      <h3 className="relative z-10 font-display text-base sm:text-lg font-bold">{item.title}</h3>
                      <p className={`relative z-10 text-xs sm:text-sm leading-relaxed ${mutedText}`}>{item.detail}</p>
                      <div className="relative z-10 pt-1 flex flex-wrap items-center justify-between gap-2 text-xs">
                        <button
                          type="button"
                          onClick={() => setSelectedOfferId(isOfferSelected ? null : item.id)}
                          aria-pressed={isOfferSelected}
                          className={`inline-flex items-center gap-1.5 min-h-[44px] px-2.5 rounded-lg border text-xs font-semibold transition-all duration-150 active:scale-[0.97] ${
                            isOfferSelected
                              ? 'specular-pill-active'
                              : `${dividerClass} hover:border-[#D4AF37]/60`
                          }`}
                          style={
                            isOfferSelected
                              ? {
                                  backgroundColor: 'var(--brand-primary)',
                                  color: 'var(--brand-on-primary)',
                                }
                              : undefined
                          }
                        >
                          {isOfferSelected ? (
                            <Check className="w-3.5 h-3.5 shrink-0" style={{ color: '#E8CC6E' }} aria-hidden="true" />
                          ) : (
                            <Sparkles className="w-3.5 h-3.5 shrink-0" style={{ color: '#D4AF37' }} aria-hidden="true" />
                          )}
                          <span>
                            {isOfferSelected
                              ? isEn
                                ? 'Synced'
                                : 'Synchronisé'
                              : isEn
                                ? 'Preview Quote'
                                : 'Aperçu Rapide'}
                          </span>
                        </button>
                        <a
                          href={itemUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-semibold hover:underline min-h-[44px] px-2 transition-transform active:scale-[0.97]"
                          style={{ color: isDark ? 'var(--brand-accent)' : 'var(--brand-primary)' }}
                        >
                          <span>WhatsApp</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </SpotlightCard>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Modes 2, 3, 4: Interactive Filterable Sector Grid + Mini-Simulateur de Demande WhatsApp
  const filterTabs = quickOpts.length > 0 ? quickOpts : [];
  const filteredItems =
    selectedPrimary === '' || selectedPrimary === allTabValue
      ? sectorExtra.items
      : sectorExtra.items.filter((item) => item.category === selectedPrimary);

  return (
    <section id="offres" className="scroll-mt-24 py-12 sm:py-16 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-8">
        <div
          ref={headerRef}
          className={`flex flex-col lg:flex-row lg:items-end justify-between gap-5 ${
            !reducedMotion ? `reveal-item ${headerVisible ? 'is-revealed' : ''}` : ''
          }`}
        >
          <div className="space-y-2 max-w-2xl">
            <p className={`inline-flex items-center gap-2 ${tokens.kickerClass}`} style={{ color: 'var(--brand-accent)' }}>
              <span className="inline-flex items-center gap-1.5" aria-hidden="true">
                <span className="w-1.5 h-1.5 rotate-45 border border-[#D4AF37]/80 bg-gradient-to-br from-[#D4AF37] to-[#CBD5E1] shadow-[0_0_8px_rgba(212,175,55,0.7)]" />
                <span className="inline-block w-4 h-[1.5px] rounded-full bg-gradient-to-r from-[#D4AF37] to-[#CBD5E1]" />
              </span>
              <span>
                {sectorExtra.mode === 'specialty-checker'
                  ? isEn
                    ? 'Availability & Specialties'
                    : 'Disponibilités & Pôles'
                  : isEn
                    ? 'Featured Selection'
                    : 'Sélection & Tarifs'}
              </span>
            </p>
            <h2
              className={`font-display text-2xl sm:text-3xl font-bold text-balance ${tokens.headingTracking}`}
            >
              {sectorExtra.sectionTitle}
            </h2>
            <p className={`text-sm sm:text-base ${mutedText}`}>{sectorExtra.sectionSubtitle}</p>
          </div>

          {filterTabs.length > 0 && (
            <div
              className={`inline-flex flex-wrap sm:flex-nowrap items-center gap-1 p-1 border shrink-0 ${dividerClass} ${tokens.radiusButton}`}
              role="group"
              aria-label={sectorExtra.quickOptionsLabel ?? 'Filtres'}
            >
              {filterTabs.map((tab) => {
                const active = (selectedPrimary || allTabValue) === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setSelectedPrimary(tab)}
                    aria-pressed={active}
                    className={`min-h-[44px] px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 border transition-all duration-150 active:scale-[0.97] ${tokens.radiusInner} ${
                      active
                        ? 'specular-pill-active shadow-xs'
                        : 'border-transparent hover:bg-black/5 dark:hover:bg-white/5 hover:border-[#CBD5E1]/50'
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
                    {tab}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div
          key={selectedPrimary || allTabValue}
          className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 animate-state-swap"
        >
          {filteredItems.map((item, idx) => {
            const itemUrl = buildSectorInquiryUrl(
              contact.whatsapp,
              brand.shortName,
              item.title,
              [item.category, item.priceOrDelay],
              language
            );
            const isOfferSelected = selectedOfferId === item.id;

            return (
              <div
                key={item.id}
                onClick={(e) => {
                  if ((e.target as HTMLElement).closest('a, button')) return;
                  setSelectedOfferId(isOfferSelected ? null : item.id);
                }}
                className="flex cursor-pointer"
              >
                <SpotlightCard
                  as="article"
                  reveal={!selectedPrimary || selectedPrimary === allTabValue}
                  staggerMs={idx * 70}
                  className={`w-full luxury-card-rim flex flex-col justify-between p-5 sm:p-6 ${cardSurface} ${tokens.radiusCard} ${tokens.shadowCard} hover:-translate-y-1 hover:shadow-md ${
                    isOfferSelected ? 'specular-card-selected' : ''
                  }`}
                >
                  <div className="space-y-2.5">
                    <div
                      className={`flex flex-wrap items-center justify-between gap-2 text-xs ${subtleMeta}`}
                    >
                      <span>
                        {item.category} · {item.meta}
                      </span>
                      {item.availability && (
                        <span
                          className="font-semibold"
                          style={{ color: isDark ? 'var(--brand-accent)' : 'var(--brand-primary)' }}
                        >
                          {item.availability}
                        </span>
                      )}
                    </div>

                    <h3 className="font-display text-lg sm:text-xl font-bold leading-snug">
                      {item.title}
                    </h3>

                    <p className={`text-sm leading-relaxed ${mutedText}`}>{item.detail}</p>
                  </div>

                  <div
                    className={`pt-4 mt-5 border-t ${dividerClass} space-y-3`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-sm font-semibold tabular-nums">{item.priceOrDelay}</span>
                      <button
                        type="button"
                        onClick={() => setSelectedOfferId(isOfferSelected ? null : item.id)}
                        aria-pressed={isOfferSelected}
                        className={`inline-flex items-center gap-1.5 min-h-[44px] px-3 py-1.5 text-xs font-semibold border transition-all duration-150 active:scale-[0.97] ${tokens.radiusButton} ${
                          isOfferSelected
                            ? 'specular-pill-active'
                            : `${dividerClass} hover:border-[#D4AF37]/60 hover:bg-black/5 dark:hover:bg-white/5`
                        }`}
                        style={
                          isOfferSelected
                            ? {
                                backgroundColor: 'var(--brand-primary)',
                                color: 'var(--brand-on-primary)',
                              }
                            : undefined
                        }
                      >
                        {isOfferSelected ? (
                          <Check className="w-3.5 h-3.5 shrink-0" style={{ color: '#E8CC6E' }} aria-hidden="true" />
                        ) : (
                          <Sparkles className="w-3.5 h-3.5 shrink-0" style={{ color: '#D4AF37' }} aria-hidden="true" />
                        )}
                        <span>
                          {isOfferSelected
                            ? isEn
                              ? 'Synced'
                              : 'Aperçu actif'
                            : isEn
                              ? 'Quick Quote'
                              : 'Aperçu Rapide'}
                        </span>
                      </button>
                    </div>

                    <a
                      href={itemUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`btn-sheen w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap border border-[#D4AF37]/45 transition-all duration-150 hover:opacity-90 active:scale-[0.97] ${tokens.radiusButton}`}
                      style={{
                        backgroundColor: 'var(--brand-primary)',
                        color: 'var(--brand-on-primary)',
                      }}
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{sectorExtra.ctaLabel}</span>
                    </a>
                  </div>
                </SpotlightCard>
              </div>
            );
          })}
        </div>

        {/* Mini-Simulateur de Demande WhatsApp */}
        <div
          ref={panelRef}
          className={`relative overflow-hidden p-5 sm:p-7 border ${dividerClass} ${cardSurface} ${tokens.radiusCard} shadow-sm space-y-5 ${
            !reducedMotion ? `reveal-item ${panelVisible ? 'is-revealed' : ''}` : ''
          }`}
        >
          <div className="absolute inset-x-0 top-0 h-[1.5px] luxe-hairline" aria-hidden="true" />
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <p className={tokens.kickerClass} style={{ color: 'var(--brand-accent)' }}>
                {isEn ? 'WhatsApp Message Simulator' : 'Mini-Simulateur de Demande WhatsApp'}
              </p>
              <h3 className="font-display text-lg sm:text-xl font-bold mt-1">
                {isEn
                  ? 'Preview and send your message in 1 tap'
                  : 'Préparez et visualisez votre message en 1 clic'}
              </h3>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {defaultIntentChips.map((opt) => {
              const active = intentChip === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setIntentChip(opt)}
                  aria-pressed={active}
                  className={`min-h-[44px] px-4 py-2 text-xs sm:text-sm font-semibold border transition-all duration-150 active:scale-[0.97] ${tokens.radiusButton} ${
                    active
                      ? 'specular-pill-active shadow-xs'
                      : `${dividerClass} hover:bg-black/5 dark:hover:bg-white/5 hover:border-[#CBD5E1]`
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
                  {opt}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label htmlFor="builder-name" className="block text-xs font-semibold">
                {isEn ? 'Your name (optional)' : 'Votre nom (facultatif)'}
              </label>
              <input
                id="builder-name"
                type="text"
                value={visitorName}
                onChange={(e) => setVisitorName(e.target.value)}
                placeholder={isEn ? 'e.g. Aïssatou Bah' : 'Ex. Aïssatou Bah'}
                className={`w-full min-h-[44px] px-3.5 py-2 text-sm bg-transparent border ${dividerClass} focus:outline-none focus:border-[#D4AF37]/75 focus:ring-2 focus:ring-[#D4AF37]/25 transition-all duration-150 ${tokens.radiusButton}`}
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="builder-note" className="block text-xs font-semibold">
                {isEn ? 'Precision / date (optional)' : 'Précision / article ou date (facultatif)'}
              </label>
              <input
                id="builder-note"
                type="text"
                value={customNote}
                onChange={(e) => setCustomNote(e.target.value)}
                placeholder={
                  isEn ? 'Neighborhood, date, question...' : 'Ex. Quartier, date ou question...'
                }
                className={`w-full min-h-[44px] px-3.5 py-2 text-sm bg-transparent border ${dividerClass} focus:outline-none focus:border-[#D4AF37]/75 focus:ring-2 focus:ring-[#D4AF37]/25 transition-all duration-150 ${tokens.radiusButton}`}
              />
            </div>
          </div>

          {renderMessagePreviewBox(previewMessage, previewActionUrl)}
        </div>
      </div>
    </section>
  );
}
