import { Fragment, type ReactNode, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  CalendarCheck,
  Car,
  Check,
  CheckCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  Edit3,
  FileText,
  GitCompareArrows,
  MapPin,
  MessageCircle,
  Phone,
  QrCode,
  RotateCcw,
  Send,
  Share2,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import type { ResolvedClientConfig, SectorExtraItem } from '../types/client';
import type { ThemeTokens } from '../utils/themeEngine';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import {
  buildQuickRequestMessage,
  buildQuickRequestUrl,
  buildSectorInquiryUrl,
  buildShareWhatsAppUrl,
  buildWhatsAppUrl,
  getConakryGreeting,
} from '../utils/whatsapp';
import { QrCodeSvg } from './QrCodeSvg';
import { SmartImage } from './SmartImage';
import { SpotlightCard } from './SpotlightCard';

interface SectorExtraSectionProps {
  config: ResolvedClientConfig;
  tokens: ThemeTokens;
  selectedServices?: string[];
  onClearSelectedServices?: () => void;
}

type CardInquiryMode = 'purchase' | 'rental';
type ModeFilter = 'Tous' | 'Vente' | 'Location' | 'Sur devis';

function highlightTokensInText(text: string, tokensToHighlight: string[], isDark: boolean): ReactNode {
  const uniqueTokens = Array.from(
    new Set(tokensToHighlight.map((t) => t.trim()).filter((t) => t.length >= 2))
  ).sort((a, b) => b.length - a.length);

  if (uniqueTokens.length === 0) {
    return text;
  }

  const escaped = uniqueTokens.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const regex = new RegExp(`(${escaped.join('|')})`, 'g');
  const parts = text.split(regex);
  const highlightSet = new Set(uniqueTokens);

  return parts.map((part, index) => {
    if (highlightSet.has(part)) {
      return (
        <span
          key={`${part}-${index}`}
          className={`font-semibold underline decoration-dotted underline-offset-2 ${
            isDark ? 'text-[#E8CC6E]' : 'text-zinc-950'
          }`}
        >
          {part}
        </span>
      );
    }
    return <Fragment key={index}>{part}</Fragment>;
  });
}

export function SectorExtraSection({
  config,
  tokens,
  selectedServices = [],
  onClearSelectedServices,
}: SectorExtraSectionProps) {
  const { sectorExtra, brand, contact, language, palette, categoryId } = config;
  const isEn = language === 'en';
  const isDark = palette.surfaceMode === 'dark';

  const cardSurface = isDark ? tokens.surfaceCardDark : tokens.surfaceCardLight;
  const mutedText = isDark ? 'text-zinc-300' : 'text-zinc-600';
  const subtleMeta = isDark ? 'text-zinc-400' : 'text-zinc-500';
  const dividerClass = isDark ? tokens.borderDark : tokens.borderLight;

  const quickOpts = sectorExtra.quickOptions ?? [];
  const secondaryOpts = sectorExtra.secondaryOptions ?? [];

  // Item 42: Include "Demander une vidéo" intent chip for remote/diaspora buyers
  const defaultIntentChips = isEn
    ? ['Request a quote', 'Book appointment', 'Check rates', 'Request walkaround video', 'Ask a question']
    : ['Demander un devis', 'Prendre rendez-vous', 'Voir les tarifs', 'Demander une vidéo', 'Poser une question'];

  // Items 46, 47, 55: Time slots, purchase modes, Conakry communes
  const timeSlotOptions = isEn
    ? ['Today', 'Tomorrow morning', 'This weekend']
    : ['Aujourd’hui', 'Demain matin', 'Ce week-end'];

  const purchaseModeOptions = isEn
    ? ['Direct purchase', 'Vehicle trade-in', 'Corporate rental', 'Showroom visit']
    : ['Achat comptant', 'Reprise véhicule', 'Location société', 'Demande de visite'];

  const communeOptions = ['Ratoma', 'Kipé', 'Dixinn', 'Kaloum', 'Matam'];

  const [intentChip, setIntentChip] = useState<string>(defaultIntentChips[0]);
  const [selectedPrimary, setSelectedPrimary] = useState<string>(quickOpts[0] ?? '');
  const [selectedSecondary, setSelectedSecondary] = useState<string>(secondaryOpts[0] ?? '');
  const [modeFilter, setModeFilter] = useState<ModeFilter>('Tous');
  const [brandFilter, setBrandFilter] = useState<string>('Toutes marques');

  // Item 35: Multi-vehicle selection array
  const [selectedOfferIds, setSelectedOfferIds] = useState<string[]>([]);
  // Item 27: Side-by-side comparison IDs (up to 2)
  const [compareIds, setCompareIds] = useState<string[]>([]);
  // Item 26: Per-card gallery slide index
  const [cardPhotoIndex, setCardPhotoIndex] = useState<Record<string, number>>({});
  // Item 43: Per-card Purchase | Rental toggle
  const [cardInquiryMode, setCardInquiryMode] = useState<Record<string, CardInquiryMode>>({});
  // Item 25: Active vehicle detail modal
  const [modalItemId, setModalItemId] = useState<string | null>(null);
  const [modalPhotoIdx, setModalPhotoIdx] = useState<number>(0);

  // Simulator fields (Items 46-58)
  const [visitorName, setVisitorName] = useState<string>('');
  const [visitorPhone, setVisitorPhone] = useState<string>('');
  const [timeSlot, setTimeSlot] = useState<string>('');
  const [purchaseMode, setPurchaseMode] = useState<string>('');
  const [buyerCommune, setBuyerCommune] = useState<string>('');
  const [customNote, setCustomNote] = useState<string>('');
  const [isEditingMessage, setIsEditingMessage] = useState<boolean>(false);
  const [editedMessage, setEditedMessage] = useState<string>('');
  const [showQrCode, setShowQrCode] = useState<boolean>(false);
  const [copiedMessage, setCopiedMessage] = useState<boolean>(false);
  const [sharedItemId, setSharedItemId] = useState<string | null>(null);
  const [syncPulseCount, setSyncPulseCount] = useState<number>(0);
  const [isSyncedFlash, setIsSyncedFlash] = useState<boolean>(false);
  const prevPreviewRef = useRef<string | null>(null);
  const modalRef = useRef<HTMLDivElement | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const { ref: headerRef, isVisible: headerVisible, reducedMotion } =
    useRevealOnScroll<HTMLDivElement>();
  const { ref: panelRef, isVisible: panelVisible } = useRevealOnScroll<HTMLDivElement>();

  // Reset per-preset state when category changes
  useEffect(() => {
    setSelectedPrimary(quickOpts[0] ?? '');
    setSelectedSecondary(secondaryOpts[0] ?? '');
    setModeFilter('Tous');
    setBrandFilter('Toutes marques');
    setSelectedOfferIds([]);
    setCompareIds([]);
    setModalItemId(null);
    setIsEditingMessage(false);
    setEditedMessage('');
    setShowQrCode(false);
  }, [categoryId]);

  const scrollToSimulator = () => {
    const target = document.getElementById('simulateur');
    if (target) {
      target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  // Item 25: Accessible modal keyboard Escape & focus management
  useEffect(() => {
    if (!modalItemId) {
      if (lastTriggerRef.current) {
        lastTriggerRef.current.focus();
        lastTriggerRef.current = null;
      }
      return;
    }
    setModalPhotoIdx(0);
    const focusTimer = window.setTimeout(() => {
      const closeBtn = modalRef.current?.querySelector<HTMLElement>('[data-modal-close]');
      closeBtn?.focus();
    }, 20);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setModalItemId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [modalItemId]);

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

  const handleShareVehicle = async (item: SectorExtraItem) => {
    const shareText = isEn
      ? `${item.title} (${item.meta}) — Available at ${brand.name}, ${contact.neighborhood}, ${contact.city}. WhatsApp: ${contact.phoneDisplay}`
      : `${item.title} (${item.meta}) — Disponible chez ${brand.name}, ${contact.neighborhood}, ${contact.city}. WhatsApp : ${contact.phoneDisplay}`;

    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: item.title,
          text: shareText,
          url: typeof window !== 'undefined' ? window.location.href : undefined,
        });
        setSharedItemId(item.id);
        window.setTimeout(() => setSharedItemId(null), 2000);
        return;
      } catch {
        // Fallback to WhatsApp share URL if native share dismissed or unsupported
      }
    }
    const shareUrl = buildShareWhatsAppUrl(shareText);
    window.open(shareUrl, '_blank', 'noopener,noreferrer');
    setSharedItemId(item.id);
    window.setTimeout(() => setSharedItemId(null), 2000);
  };

  const toggleOfferSelection = (offerId: string, scrollIntoViewOnSelect = false) => {
    setSelectedOfferIds((prev) => {
      const exists = prev.includes(offerId);
      const next = exists ? prev.filter((id) => id !== offerId) : [...prev, offerId];
      if (!exists && scrollIntoViewOnSelect) {
        window.setTimeout(scrollToSimulator, 80);
      }
      return next;
    });
  };

  const handleBookTestDriveForItem = (item: SectorExtraItem) => {
    const rdvLabel = isEn ? 'Book appointment' : 'Prendre rendez-vous';
    setIntentChip(rdvLabel);
    setPurchaseMode(isEn ? 'Showroom visit' : 'Demande de visite');
    setSelectedOfferIds((prev) => (prev.includes(item.id) ? prev : [...prev, item.id]));
    setModalItemId(null);
    window.setTimeout(scrollToSimulator, 90);
  };

  const toggleCompareOffer = (offerId: string) => {
    setCompareIds((prev) => {
      if (prev.includes(offerId)) {
        return prev.filter((id) => id !== offerId);
      }
      if (prev.length >= 2) {
        return [prev[1], offerId];
      }
      return [...prev, offerId];
    });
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

  const isQuoteMode = sectorExtra.mode === 'quote-selector';
  const selectedOffers = sectorExtra.items.filter((item) => selectedOfferIds.includes(item.id));
  const selectedServicesSummary =
    selectedServices.length > 0 ? selectedServices.join(' + ') : null;

  const selectedOffersSummary =
    selectedOffers.length > 0
      ? selectedOffers
          .map((offer) => {
            const activeMode = cardInquiryMode[offer.id] ?? 'purchase';
            const modeNote =
              activeMode === 'rental' && offer.rentalPriceOrNote
                ? offer.rentalPriceOrNote
                : offer.purchasePriceOrNote || offer.priceOrDelay;
            return `${offer.title} (${modeNote})`;
          })
          .join(' + ')
      : null;

  const activeSyncedItemTitle = selectedOffersSummary || selectedServicesSummary || null;

  const combinedSelection = [
    selectedOffers.length > 0
      ? selectedOffers.map((o) => o.title).join(' + ')
      : selectedServicesSummary,
    selectedPrimary,
    selectedSecondary,
  ]
    .filter(Boolean)
    .join(' · ');

  const allTabValue = quickOpts[0] ?? 'Tous';
  const nonQuoteSelectedItem = selectedOffersSummary
    ? selectedOffersSummary
    : selectedServicesSummary
      ? selectedServicesSummary
      : selectedPrimary && selectedPrimary !== allTabValue
        ? selectedPrimary
        : undefined;

  // Item 57: Validate Guinea phone hint cleanly and append to note if supplied
  const cleanPhoneInput = visitorPhone.trim();
  const phoneDigitsOnly = cleanPhoneInput.replace(/\D/g, '');
  const phoneLooksIncomplete =
    cleanPhoneInput.length > 0 && phoneDigitsOnly.length > 0 && phoneDigitsOnly.length < 8;

  const composedNote = [
    cleanPhoneInput ? `${isEn ? 'Callback' : 'Tél. rappel'} : ${cleanPhoneInput}` : '',
    customNote.trim(),
  ]
    .filter(Boolean)
    .join(' · ');

  // Item 54: Conakry time-aware greeting
  const conakryGreeting = getConakryGreeting(new Date(), language);

  const previewParams = isQuoteMode
    ? {
        brandName: brand.shortName,
        needType: intentChip,
        selectedItem: combinedSelection,
        visitorName,
        note: composedNote,
        neighborhood: contact.neighborhood,
        timeSlot,
        purchaseMode,
        buyerCommune,
        greeting: conakryGreeting,
        lang: language,
      }
    : {
        brandName: brand.shortName,
        needType: intentChip,
        selectedItem: nonQuoteSelectedItem,
        visitorName,
        note: composedNote,
        neighborhood: contact.neighborhood,
        timeSlot,
        purchaseMode,
        buyerCommune,
        greeting: conakryGreeting,
        lang: language,
      };

  const generatedMessage = buildQuickRequestMessage(previewParams);
  const activeMessage = isEditingMessage && editedMessage.trim().length > 0
    ? editedMessage
    : generatedMessage;
  const activeActionUrl = isEditingMessage && editedMessage.trim().length > 0
    ? buildWhatsAppUrl(contact.whatsapp, editedMessage)
    : buildQuickRequestUrl({
        whatsapp: contact.whatsapp,
        ...previewParams,
      });

  useEffect(() => {
    triggerPreviewSync(generatedMessage);
  }, [generatedMessage]);

  const hasSimulatorCustomizations = Boolean(
    selectedOfferIds.length > 0 ||
      selectedServices.length > 0 ||
      visitorName.trim() ||
      visitorPhone.trim() ||
      timeSlot ||
      purchaseMode ||
      buyerCommune ||
      customNote.trim() ||
      isEditingMessage
  );

  const handleResetSimulator = () => {
    setSelectedOfferIds([]);
    onClearSelectedServices?.();
    setIntentChip(defaultIntentChips[0]);
    setVisitorName('');
    setVisitorPhone('');
    setTimeSlot('');
    setPurchaseMode('');
    setBuyerCommune('');
    setCustomNote('');
    setIsEditingMessage(false);
    setEditedMessage('');
  };

  // Highlighted tokens inside read-only message preview (Item 51)
  const highlightedValues = useMemo(
    () =>
      [
        selectedOffers.map((o) => o.title).join(' + '),
        ...selectedOffers.map((o) => o.title),
        selectedServicesSummary ?? '',
        visitorName,
        cleanPhoneInput,
        timeSlot,
        purchaseMode,
        buyerCommune,
        customNote,
      ].filter((v) => v.trim().length > 0),
    [
      selectedOffers,
      selectedServicesSummary,
      visitorName,
      cleanPhoneInput,
      timeSlot,
      purchaseMode,
      buyerCommune,
      customNote,
    ]
  );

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
        <div className="flex flex-wrap items-center gap-2">
          {/* Item 50: Inline confirmation badge */}
          {copiedMessage && (
            <span className="inline-flex items-center gap-1 font-semibold text-emerald-600 dark:text-emerald-300">
              <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{isEn ? 'Message copied!' : 'Message copié !'}</span>
            </span>
          )}
          <span
            className={`tabular-nums transition-colors duration-200 ${
              isSyncedFlash ? 'font-semibold' : subtleMeta
            }`}
            style={
              isSyncedFlash ? { color: isDark ? '#E8CC6E' : 'var(--brand-primary)' } : undefined
            }
          >
            {isSyncedFlash
              ? isEn
                ? 'Preview synced'
                : 'Aperçu synchronisé'
              : `→ ${brand.shortName} · ${contact.phoneDisplay}`}
          </span>
        </div>
      </div>

      {/* Active vehicle(s) / services summary bar */}
      {activeSyncedItemTitle && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#D4AF37]/50 bg-[#D4AF37]/10 px-3 py-2 text-xs">
          <span className="inline-flex items-center gap-1.5 font-semibold min-w-0">
            <Check className="w-3.5 h-3.5 shrink-0" style={{ color: '#D4AF37' }} aria-hidden="true" />
            <span className="truncate">
              {selectedOffers.length > 1
                ? `${selectedOffers.length} ${isEn ? 'models selected:' : 'modèles sélectionnés :'}`
                : isEn
                  ? 'Selected:'
                  : 'Sélection active :'}{' '}
              {activeSyncedItemTitle}
            </span>
          </span>
          <button
            type="button"
            onClick={() => {
              setSelectedOfferIds([]);
              onClearSelectedServices?.();
            }}
            aria-label={isEn ? 'Clear selection' : 'Retirer la sélection'}
            className="inline-flex items-center justify-center w-7 h-7 rounded hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Item 49: Toggle between live-highlighted bubble and editable textarea */}
      {isEditingMessage ? (
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2 text-xs">
            <label htmlFor="editable-wa-message" className="font-semibold">
              {isEn ? 'Edit WhatsApp message' : 'Personnaliser votre message'}
            </label>
            <span className={`tabular-nums ${subtleMeta}`}>
              {editedMessage.length} {isEn ? 'chars' : 'caractères'}
            </span>
          </div>
          <textarea
            id="editable-wa-message"
            rows={4}
            value={editedMessage}
            onChange={(e) => setEditedMessage(e.target.value)}
            className={`w-full p-3 text-sm leading-relaxed border ${dividerClass} ${
              isDark ? 'bg-zinc-950/80 text-zinc-100' : 'bg-white text-zinc-900'
            } focus:outline-none focus:border-[#D4AF37]/75 focus:ring-2 focus:ring-[#D4AF37]/25 ${tokens.radiusInner}`}
          />
        </div>
      ) : (
        <div
          className={`rounded-2xl rounded-tl-sm p-3.5 sm:p-4 text-sm leading-relaxed border transition-all duration-200 ${
            isSyncedFlash
              ? 'animate-preview-sync border-[#D4AF37]/75 ring-1 ring-[#D4AF37]/40'
              : isDark
                ? 'border-emerald-500/25'
                : 'border-emerald-700/15'
          } ${isDark ? 'bg-emerald-950/45 text-zinc-100' : 'bg-[#ECFDF5]/90 text-zinc-900'}`}
        >
          <p className="whitespace-pre-line">
            {highlightTokensInText(previewText, highlightedValues, isDark)}
          </p>
          <div className={`mt-2 flex items-center justify-between gap-2 text-[11px] ${subtleMeta}`}>
            <span className="tabular-nums">
              {previewText.length} {isEn ? 'chars' : 'caractères'}
            </span>
            <span className="inline-flex items-center gap-1">
              <span>{isEn ? 'Ready to send' : 'Prêt à envoyer'}</span>
              <CheckCheck
                className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400"
                aria-hidden="true"
              />
            </span>
          </div>
        </div>
      )}

      {/* Action buttons row (Copy, Edit toggle, QR code on desktop, Reset, Primary Send CTA) */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2.5 pt-0.5">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => handleCopyMessage(previewText)}
            className={`transform-gpu inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 py-2 text-xs font-semibold border transition-all duration-150 active:scale-[0.97] ${tokens.radiusButton} ${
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
                  className="w-3.5 h-3.5 shrink-0 text-emerald-600 dark:text-emerald-400"
                  aria-hidden="true"
                />
                <span>{isEn ? 'Copied!' : 'Copié !'}</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 shrink-0" style={{ color: '#D4AF37' }} aria-hidden="true" />
                <span>{isEn ? 'Copy' : 'Copier'}</span>
              </>
            )}
          </button>

          {/* Item 49: Edit toggle */}
          <button
            type="button"
            onClick={() => {
              if (!isEditingMessage) {
                setEditedMessage(generatedMessage);
                setIsEditingMessage(true);
              } else {
                setIsEditingMessage(false);
              }
            }}
            aria-pressed={isEditingMessage}
            className={`transform-gpu inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 py-2 text-xs font-semibold border transition-all duration-150 active:scale-[0.97] ${tokens.radiusButton} ${
              isEditingMessage
                ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-zinc-900 dark:text-[#E8CC6E]'
                : `${dividerClass} ${
                    isDark
                      ? 'bg-zinc-900/80 text-zinc-100 hover:bg-zinc-800'
                      : 'bg-white text-zinc-900 hover:bg-zinc-50'
                  }`
            }`}
          >
            <Edit3 className="w-3.5 h-3.5 shrink-0 text-[#D4AF37]" aria-hidden="true" />
            <span>
              {isEditingMessage
                ? isEn
                  ? 'Auto sync'
                  : 'Mode auto'
                : isEn
                  ? 'Edit message'
                  : 'Éditer le message'}
            </span>
          </button>

          {/* Item 53: Desktop-only QR Code toggle */}
          <button
            type="button"
            onClick={() => setShowQrCode((prev) => !prev)}
            aria-expanded={showQrCode}
            className={`hidden md:inline-flex transform-gpu items-center justify-center gap-1.5 min-h-[44px] px-3.5 py-2 text-xs font-semibold border transition-all duration-150 active:scale-[0.97] ${tokens.radiusButton} ${
              showQrCode
                ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-zinc-900 dark:text-[#E8CC6E]'
                : `${dividerClass} ${
                    isDark
                      ? 'bg-zinc-900/80 text-zinc-100 hover:bg-zinc-800'
                      : 'bg-white text-zinc-900 hover:bg-zinc-50'
                  }`
            }`}
          >
            <QrCode className="w-3.5 h-3.5 shrink-0 text-[#D4AF37]" aria-hidden="true" />
            <span>QR Code</span>
          </button>

          {/* Item 52: Vider le simulateur reset */}
          {hasSimulatorCustomizations && (
            <button
              type="button"
              onClick={handleResetSimulator}
              className={`transform-gpu inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 py-2 text-xs font-semibold border ${dividerClass} ${mutedText} hover:border-[#D4AF37]/60 hover:text-zinc-950 dark:hover:text-white active:scale-[0.97] transition-all duration-150 ${tokens.radiusButton}`}
            >
              <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{isEn ? 'Reset' : 'Vider le simulateur'}</span>
            </button>
          )}
        </div>

        {/* Item 58: Unmistakable high-contrast Envoyer sur WhatsApp CTA */}
        <a
          href={ctaHref}
          target="_blank"
          rel="noopener noreferrer"
          className={`btn-sheen transform-gpu inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0 border border-white/20 hover:-translate-y-0.5 transition-all duration-150 hover:opacity-95 active:scale-[0.97] ${tokens.radiusButton}`}
          style={{
            backgroundColor: isDark ? 'var(--brand-accent)' : 'var(--brand-primary)',
            color: isDark ? 'var(--brand-on-accent)' : 'var(--brand-on-primary)',
            boxShadow: isDark
              ? '0 12px 26px -8px rgb(var(--brand-accent-rgb) / 0.48)'
              : '0 12px 26px -8px rgb(var(--brand-primary-rgb) / 0.48)',
          }}
        >
          <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{isEn ? 'Send on WhatsApp' : 'Envoyer sur WhatsApp'}</span>
        </a>
      </div>

      {/* Desktop scannable QR code drawer (Item 53) */}
      {showQrCode && (
        <div
          className={`hidden md:flex items-center gap-4 p-3.5 border ${dividerClass} ${
            isDark ? 'bg-zinc-950/70' : 'bg-white'
          } ${tokens.radiusInner} animate-state-swap`}
        >
          <QrCodeSvg value={ctaHref} size={116} label="QR Code WhatsApp Automobile Conakry" />
          <div className="space-y-1 min-w-0">
            <p className="text-xs font-bold">
              {isEn
                ? 'Continue on your phone in 1 scan'
                : 'Ouvrir cette demande sur votre téléphone'}
            </p>
            <p className={`text-xs leading-relaxed ${mutedText}`}>
              {isEn
                ? 'Point your smartphone camera at this QR code to launch WhatsApp with your pre-filled vehicle quote.'
                : 'Scannez ce QR Code avec l’appareil photo de votre téléphone pour ouvrir directement WhatsApp avec ce message pré-rempli.'}
            </p>
          </div>
        </div>
      )}
    </div>
  );

  // Mode 1: Interactive Quote / Cotation Simulator + Sector Operational Cards (non-auto presets)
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

          <div id="simulateur" className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Interactive Simulator Card */}
            <div
              ref={panelRef}
              className={`relative overflow-hidden lg:col-span-7 p-5 sm:p-7 space-y-5 ${cardSurface} ${tokens.radiusCard} shadow-sm ${
                !reducedMotion ? `reveal-item ${panelVisible ? 'is-revealed' : ''}` : ''
              }`}
            >
              <div className="absolute inset-x-0 top-0 h-[1.5px] luxe-hairline" aria-hidden="true" />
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
                                backgroundColor: isDark ? 'var(--brand-accent)' : 'var(--brand-primary)',
                                color: isDark ? 'var(--brand-on-accent)' : 'var(--brand-on-primary)',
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

              {renderMessagePreviewBox(activeMessage, activeActionUrl)}
            </div>

            <div className="lg:col-span-5 space-y-3.5">
              {sectorExtra.items.map((item, idx) => {
                const itemUrl = buildSectorInquiryUrl(
                  contact.whatsapp,
                  brand.shortName,
                  item.title,
                  [item.category, item.meta],
                  language
                );
                const isOfferSelected = selectedOfferIds.includes(item.id);
                return (
                  <div
                    key={item.id}
                    onClick={(e) => {
                      if ((e.target as HTMLElement).closest('a, button')) return;
                      toggleOfferSelection(item.id);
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
                          onClick={() => toggleOfferSelection(item.id)}
                          aria-pressed={isOfferSelected}
                          className={`inline-flex items-center gap-1.5 min-h-[44px] px-2.5 rounded-lg border text-xs font-semibold transition-all duration-150 active:scale-[0.97] ${
                            isOfferSelected
                              ? 'specular-pill-active'
                              : `${dividerClass} hover:border-[#D4AF37]/60`
                          }`}
                          style={
                            isOfferSelected
                              ? {
                                  backgroundColor: isDark ? 'var(--brand-accent)' : 'var(--brand-primary)',
                                  color: isDark ? 'var(--brand-on-accent)' : 'var(--brand-on-primary)',
                                }
                              : undefined
                          }
                        >
                          {isOfferSelected ? (
                            <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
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
                          style={{ color: isDark ? '#E8CC6E' : 'var(--brand-primary)' }}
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

  // Modes 2, 3, 4: Interactive Filterable Sector Grid (Automobile Conakry Showroom + Simulator)
  const filterTabs = quickOpts.length > 0 ? quickOpts : [];
  const hasBrandFilters = sectorExtra.items.some((item) => Boolean(item.brandTag));
  const brandOptions = hasBrandFilters
    ? ['Toutes marques', ...Array.from(new Set(sectorExtra.items.map((i) => i.brandTag!).filter(Boolean)))]
    : [];
  const hasPriceTiers = sectorExtra.items.some((item) => Boolean(item.priceTier));
  const modeOptions: ModeFilter[] = hasPriceTiers ? ['Tous', 'Vente', 'Location', 'Sur devis'] : [];

  const filteredItems = sectorExtra.items.filter((item) => {
    const matchCategory =
      selectedPrimary === '' || selectedPrimary === allTabValue || item.category === selectedPrimary;
    const matchBrand =
      brandFilter === 'Toutes marques' || item.brandTag === brandFilter;
    const matchMode =
      modeFilter === 'Tous' ||
      (modeFilter === 'Vente' && (item.priceTier === 'vente' || Boolean(item.purchasePriceOrNote))) ||
      (modeFilter === 'Location' && (item.priceTier === 'location' || Boolean(item.rentalPriceOrNote))) ||
      (modeFilter === 'Sur devis' && item.priceTier === 'devis');
    return matchCategory && matchBrand && matchMode;
  });

  const comparedItems = compareIds
    .map((id) => sectorExtra.items.find((item) => item.id === id))
    .filter((item): item is SectorExtraItem => Boolean(item));

  const activeModalItem = modalItemId
    ? sectorExtra.items.find((item) => item.id === modalItemId) ?? null
    : null;

  // Step progress state (Item 37)
  const currentShowroomStep =
    timeSlot || purchaseMode || visitorName.trim()
      ? 3
      : selectedOfferIds.length > 0
        ? 2
        : 1;

  return (
    <section id="offres" className="scroll-mt-24 py-12 sm:py-16 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-7">
        {/* Header + Category Filter Bar */}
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
                    : 'Parc & Modèles Ratoma'}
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
              className={`inline-flex items-center gap-1 p-1 border overflow-x-auto max-w-full ${dividerClass} ${tokens.radiusButton}`}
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
                    className={`min-h-[44px] px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 border transition-all duration-150 active:scale-[0.97] ${tokens.radiusInner} ${
                      active
                        ? 'border-white/25 shadow-xs'
                        : 'border-transparent hover:bg-black/5 dark:hover:bg-white/5 hover:border-[#CBD5E1]/50'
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
        </div>

        {/* Items 29 & 40: Secondary Brand & Transaction Mode filters + result counter */}
        {(brandOptions.length > 0 || modeOptions.length > 0) && (
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {modeOptions.length > 0 && (
                <div
                  className={`inline-flex items-center gap-1 p-1 border overflow-x-auto max-w-full ${dividerClass} ${tokens.radiusButton}`}
                  role="group"
                  aria-label="Mode de transaction"
                >
                  {modeOptions.map((mode) => {
                    const active = modeFilter === mode;
                    return (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setModeFilter(mode)}
                        aria-pressed={active}
                        className={`min-h-[44px] px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-all duration-150 ${tokens.radiusInner} ${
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
                        {mode}
                      </button>
                    );
                  })}
                </div>
              )}

              {brandOptions.length > 0 && (
                <div
                  className={`inline-flex items-center gap-1 p-1 border overflow-x-auto max-w-full ${dividerClass} ${tokens.radiusButton}`}
                  role="group"
                  aria-label="Filtrer par marque"
                >
                  {brandOptions.map((brandLabel) => {
                    const active = brandFilter === brandLabel;
                    return (
                      <button
                        key={brandLabel}
                        type="button"
                        onClick={() => setBrandFilter(brandLabel)}
                        aria-pressed={active}
                        className={`min-h-[44px] px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-all duration-150 ${tokens.radiusInner} ${
                          active
                            ? 'border border-[#D4AF37]/75 bg-[#D4AF37]/15 text-zinc-950 dark:text-[#E8CC6E]'
                            : `${mutedText} hover:bg-black/5 dark:hover:bg-white/5`
                        }`}
                      >
                        {brandLabel}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="flex items-center justify-between md:justify-end gap-3 text-xs">
              <span className={`tabular-nums ${mutedText}`}>
                {filteredItems.length}{' '}
                {filteredItems.length > 1
                  ? isEn
                    ? 'models displayed'
                    : 'modèles affichés'
                  : isEn
                    ? 'model displayed'
                    : 'modèle affiché'}
              </span>
              {compareIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => setCompareIds([])}
                  className={`inline-flex items-center gap-1 font-semibold underline hover:opacity-80 ${
                    isDark ? 'text-[#E8CC6E]' : 'text-zinc-900'
                  }`}
                >
                  <GitCompareArrows className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    {isEn ? 'Clear compare' : 'Effacer comparaison'} ({compareIds.length}/2)
                  </span>
                </button>
              )}
            </div>
          </div>
        )}

        {/* Item 37: Interactive 3-step showroom progress indicator */}
        {sectorExtra.mode === 'catalog-inquiry' && (
          <div
            className={`grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x border ${dividerClass} ${cardSurface} ${tokens.radiusCard}`}
          >
            {[
              {
                step: 1,
                title: isEn ? 'Choose a vehicle' : 'Choisissez votre modèle',
                desc: isEn
                  ? 'Tundra, Range Rover, Prado or premium SUVs'
                  : 'Tundra, Range Rover, Prado ou SUV premium',
              },
              {
                step: 2,
                title: isEn ? 'Configure WhatsApp quote' : 'Sélectionnez devis ou essai',
                desc: isEn
                  ? `${selectedOfferIds.length} model(s) selected · Reply under 15 min`
                  : selectedOfferIds.length > 0
                    ? `${selectedOfferIds.length} modèle(s) sélectionné(s) · Prêt ci-dessous`
                    : `Réponse directe au ${contact.phoneDisplay}`,
              },
              {
                step: 3,
                title: isEn ? 'Test-drive in Ratoma' : 'Essai & visite à Ratoma',
                desc: isEn
                  ? 'Appointment at our showroom & key handover'
                  : 'Créneau confirmé au showroom & remise des clés',
              },
            ].map((item) => {
              const reached = currentShowroomStep >= item.step;
              return (
                <div
                  key={item.step}
                  className={`px-4 py-3.5 sm:px-5 sm:py-4 flex items-start gap-3 transition-colors duration-200 ${
                    reached ? (isDark ? 'bg-white/[0.03]' : 'bg-zinc-900/[0.02]') : ''
                  }`}
                >
                  <span
                    className={`font-mono-tabular text-xs font-bold pt-0.5 shrink-0 ${
                      reached ? '' : subtleMeta
                    }`}
                    style={reached ? { color: '#D4AF37' } : undefined}
                  >
                    0{item.step}.
                  </span>
                  <div className="space-y-0.5 min-w-0">
                    <p className="text-sm font-semibold leading-snug flex items-center gap-1.5">
                      <span>{item.title}</span>
                      {reached && item.step < currentShowroomStep && (
                        <CheckCircle2
                          className="w-3.5 h-3.5 shrink-0 text-emerald-500"
                          aria-hidden="true"
                        />
                      )}
                    </p>
                    <p className={`text-xs leading-relaxed ${mutedText}`}>{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Item 30: Empty state with one-click reset when combined filters match 0 items */}
        {filteredItems.length === 0 ? (
          <div
            className={`p-8 sm:p-10 text-center border ${dividerClass} ${cardSurface} ${tokens.radiusCard} space-y-3`}
          >
            <Car className="w-8 h-8 mx-auto text-[#D4AF37]" aria-hidden="true" />
            <h3 className="font-display text-lg font-bold">
              {isEn ? 'No vehicles match these filters' : 'Aucun véhicule ne correspond à ces filtres'}
            </h3>
            <p className={`text-sm max-w-md mx-auto ${mutedText}`}>
              {isEn
                ? 'Reset filters to browse our entire Toyota, Range Rover, BMW and Mercedes-Benz inventory in Ratoma.'
                : 'Réinitialisez les filtres pour afficher l’ensemble de nos 4x4 et SUV disponibles à Ratoma.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedPrimary(allTabValue);
                setModeFilter('Tous');
                setBrandFilter('Toutes marques');
              }}
              className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold border border-white/20 ${tokens.radiusButton}`}
              style={{
                backgroundColor: isDark ? 'var(--brand-accent)' : 'var(--brand-primary)',
                color: isDark ? 'var(--brand-on-accent)' : 'var(--brand-on-primary)',
              }}
            >
              <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{isEn ? 'Show all vehicles' : 'Tout afficher'}</span>
            </button>
          </div>
        ) : (
          <div
            key={`${selectedPrimary || allTabValue}-${modeFilter}-${brandFilter}`}
            className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 animate-state-swap"
          >
            {filteredItems.map((item, idx) => {
              const galleryList =
                item.galleryUrls && item.galleryUrls.length > 0
                  ? item.galleryUrls
                  : item.imageUrl
                    ? [item.imageUrl]
                    : [];
              const activePhotoIdx = (cardPhotoIndex[item.id] ?? 0) % Math.max(1, galleryList.length);
              const activeCardImage = galleryList[activePhotoIdx] || item.imageUrl;

              // Item 43: Card inquiry mode (Purchase vs Rental)
              const hasDualMode = Boolean(item.purchasePriceOrNote && item.rentalPriceOrNote);
              const currentMode: CardInquiryMode =
                cardInquiryMode[item.id] ?? (item.priceTier === 'location' ? 'rental' : 'purchase');
              const displayedPriceNote =
                hasDualMode && currentMode === 'rental'
                  ? item.rentalPriceOrNote!
                  : hasDualMode && currentMode === 'purchase'
                    ? item.purchasePriceOrNote!
                    : item.priceOrDelay;

              const itemUrl = buildSectorInquiryUrl(
                contact.whatsapp,
                brand.shortName,
                item.title,
                [item.category, displayedPriceNote, item.meta],
                language
              );
              const isOfferSelected = selectedOfferIds.includes(item.id);
              const isCompared = compareIds.includes(item.id);
              const isAvailableNow =
                item.availability?.toLowerCase().includes('disponible') ||
                item.availability?.toLowerCase().includes('stock');

              return (
                <div
                  key={item.id}
                  onClick={(e) => {
                    if ((e.target as HTMLElement).closest('a, button')) return;
                    toggleOfferSelection(item.id);
                  }}
                  className="flex cursor-pointer"
                >
                  <SpotlightCard
                    as="article"
                    reveal={!selectedPrimary || selectedPrimary === allTabValue}
                    staggerMs={idx * 70}
                    className={`w-full luxury-card-rim flex flex-col justify-between overflow-hidden ${cardSurface} ${tokens.radiusCard} ${tokens.shadowCard} transition-transform duration-200 hover:-translate-y-1 hover:shadow-md ${
                      isOfferSelected ? 'specular-card-selected' : ''
                    }`}
                  >
                    <div>
                      {/* Item 26 & 34: Locked 4:3 multi-photo clickable carousel */}
                      {activeCardImage && (
                        <div className="relative overflow-hidden border-b border-black/10 dark:border-white/10">
                          <SmartImage
                            src={activeCardImage}
                            alt={`${item.title} — vue ${activePhotoIdx + 1}`}
                            categoryId={config.categoryId}
                            neighborhood={contact.neighborhood}
                            aspectClass="aspect-[4/3]"
                            imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                          />

                          {galleryList.length > 1 && (
                            <>
                              <button
                                type="button"
                                aria-label={isEn ? 'Previous photo' : 'Photo précédente'}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setCardPhotoIndex((prev) => ({
                                    ...prev,
                                    [item.id]:
                                      (activePhotoIdx - 1 + galleryList.length) % galleryList.length,
                                  }));
                                }}
                                className="absolute left-2.5 top-1/2 -translate-y-1/2 z-10 inline-flex items-center justify-center w-9 h-9 rounded-full bg-black/60 text-white border border-white/25 backdrop-blur-xs hover:bg-black/80 transition-colors"
                              >
                                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                              </button>
                              <button
                                type="button"
                                aria-label={isEn ? 'Next photo' : 'Photo suivante'}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setCardPhotoIndex((prev) => ({
                                    ...prev,
                                    [item.id]: (activePhotoIdx + 1) % galleryList.length,
                                  }));
                                }}
                                className="absolute right-2.5 top-1/2 -translate-y-1/2 z-10 inline-flex items-center justify-center w-9 h-9 rounded-full bg-black/60 text-white border border-white/25 backdrop-blur-xs hover:bg-black/80 transition-colors"
                              >
                                <ChevronRight className="w-4 h-4" aria-hidden="true" />
                              </button>
                              <div className="absolute inset-x-3 bottom-2.5 z-10 flex items-center justify-between pointer-events-none">
                                <span className="text-[11px] font-mono-tabular font-semibold px-2 py-0.5 rounded bg-black/65 text-white border border-white/15">
                                  {activePhotoIdx + 1} / {galleryList.length}
                                </span>
                                <div className="flex items-center gap-1.5 pointer-events-auto">
                                  {galleryList.map((_, dotIdx) => (
                                    <button
                                      key={dotIdx}
                                      type="button"
                                      aria-label={`Photo ${dotIdx + 1}`}
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        setCardPhotoIndex((prev) => ({
                                          ...prev,
                                          [item.id]: dotIdx,
                                        }));
                                      }}
                                      className={`w-2 h-2 rounded-full transition-all ${
                                        dotIdx === activePhotoIdx
                                          ? 'bg-[#E8CC6E] scale-110'
                                          : 'bg-white/60 hover:bg-white'
                                      }`}
                                    />
                                  ))}
                                </div>
                              </div>
                            </>
                          )}
                        </div>
                      )}

                      <div className="p-5 sm:p-6 pb-0 space-y-3">
                        {/* Item 28, 31, 44: Unboxed metadata + Availability paired with icon + Nouveauté Ratoma */}
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <span className={subtleMeta}>
                            {item.category}
                            {item.yearRange ? ` · ${item.yearRange}` : ''}
                            {item.fuelType ? ` · ${item.fuelType}` : ''}
                          </span>

                          <div className="flex flex-wrap items-center gap-2.5">
                            {item.isNewArrival && (
                              <span className="inline-flex items-center gap-1 font-semibold text-[#D4AF37]">
                                <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                <span>{isEn ? 'New Arrival' : 'Nouveauté Ratoma'}</span>
                              </span>
                            )}
                            {item.availability && (
                              <span
                                className={`inline-flex items-center gap-1 font-semibold whitespace-nowrap ${
                                  isAvailableNow
                                    ? 'text-emerald-600 dark:text-emerald-300'
                                    : isDark
                                      ? 'text-[#E8CC6E]'
                                      : 'text-zinc-900'
                                }`}
                              >
                                {isAvailableNow ? (
                                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                ) : (
                                  <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                )}
                                <span>{item.availability}</span>
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="space-y-1">
                          <h3 className="font-display text-lg sm:text-xl font-bold leading-snug">
                            {item.title}
                          </h3>
                          {item.trim && (
                            <p className={`text-xs font-medium tabular-nums ${subtleMeta}`}>
                              {item.trim}
                              {item.transmission ? ` · ${item.transmission}` : ''}
                              {item.mileage ? ` · ${item.mileage}` : ''}
                            </p>
                          )}
                        </div>

                        <p className={`text-sm leading-relaxed ${mutedText}`}>{item.detail}</p>

                        {/* Item 33: Verified paperwork note */}
                        {item.paperworkNote && (
                          <p className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                            <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{item.paperworkNote}</span>
                          </p>
                        )}

                        {item.specs && item.specs.length > 0 && (
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-1.5 pt-1">
                            {item.specs.map((spec) => (
                              <li
                                key={spec}
                                className={`flex items-start gap-1.5 text-xs leading-snug ${mutedText}`}
                              >
                                <Check
                                  className="w-3.5 h-3.5 shrink-0 mt-0.5"
                                  style={{ color: '#D4AF37' }}
                                  aria-hidden="true"
                                />
                                <span>{spec}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>

                    {/* Item 45: Uniform card footer */}
                    <div className={`p-5 sm:p-6 pt-4 mt-5 border-t ${dividerClass} space-y-3`}>
                      {/* Item 43: Purchase | Rental Segmented Toggle when dual pricing exists */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="space-y-1 min-w-0">
                          {hasDualMode && (
                            <div
                              className={`inline-flex items-center gap-1 p-0.5 border ${dividerClass} ${tokens.radiusInner}`}
                              role="group"
                              aria-label={isEn ? 'Inquiry mode' : 'Mode devis'}
                            >
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setCardInquiryMode((prev) => ({
                                    ...prev,
                                    [item.id]: 'purchase',
                                  }));
                                }}
                                aria-pressed={currentMode === 'purchase'}
                                className={`min-h-[32px] px-2.5 text-[11px] font-semibold rounded transition-colors ${
                                  currentMode === 'purchase'
                                    ? 'bg-[#D4AF37]/20 text-zinc-950 dark:text-[#E8CC6E]'
                                    : mutedText
                                }`}
                              >
                                {isEn ? 'Buy' : 'Achat'}
                              </button>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setCardInquiryMode((prev) => ({
                                    ...prev,
                                    [item.id]: 'rental',
                                  }));
                                }}
                                aria-pressed={currentMode === 'rental'}
                                className={`min-h-[32px] px-2.5 text-[11px] font-semibold rounded transition-colors ${
                                  currentMode === 'rental'
                                    ? 'bg-[#D4AF37]/20 text-zinc-950 dark:text-[#E8CC6E]'
                                    : mutedText
                                }`}
                              >
                                {isEn ? 'Rent' : 'Location'}
                              </button>
                            </div>
                          )}
                          <p className="text-sm font-semibold tabular-nums">{displayedPriceNote}</p>
                        </div>

                        {/* Item 36 & 48: Aperçu Rapide -> selects & smooth scrolls to simulator */}
                        <button
                          type="button"
                          onClick={() => toggleOfferSelection(item.id, true)}
                          aria-pressed={isOfferSelected}
                          className={`inline-flex items-center gap-1.5 min-h-[44px] px-3 py-1.5 text-xs font-semibold border transition-all duration-150 active:scale-[0.97] ${tokens.radiusButton} ${
                            isOfferSelected
                              ? 'border-[#D4AF37] ring-1 ring-[#D4AF37]/40'
                              : `${dividerClass} hover:border-[#D4AF37]/60 hover:bg-black/5 dark:hover:bg-white/5`
                          }`}
                          style={
                            isOfferSelected
                              ? {
                                  backgroundColor: isDark ? 'rgba(212, 175, 55, 0.16)' : 'var(--brand-primary)',
                                  color: isDark ? '#E8CC6E' : 'var(--brand-on-primary)',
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
                                ? 'Selected for quote'
                                : 'Sélectionné pour devis'
                              : isEn
                                ? 'Quick Quote'
                                : 'Aperçu Rapide'}
                          </span>
                        </button>
                      </div>

                      {/* Items 25, 27, 32, 39: Secondary Utility Row (Fiche, Comparer, Test-Drive, Partager) */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        <button
                          type="button"
                          onClick={(e) => {
                            lastTriggerRef.current = e.currentTarget;
                            setModalItemId(item.id);
                          }}
                          className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] px-2.5 text-xs font-semibold border ${dividerClass} hover:border-[#D4AF37]/60 hover:bg-black/5 dark:hover:bg-white/5 transition-all duration-150 ${tokens.radiusButton}`}
                        >
                          <FileText className="w-3.5 h-3.5 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                          <span className="truncate">{isEn ? 'Full Specs' : 'Fiche complète'}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => toggleCompareOffer(item.id)}
                          aria-pressed={isCompared}
                          className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] px-2.5 text-xs font-semibold border transition-all duration-150 ${tokens.radiusButton} ${
                            isCompared
                              ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-zinc-950 dark:text-[#E8CC6E]'
                              : `${dividerClass} hover:border-[#D4AF37]/60 hover:bg-black/5 dark:hover:bg-white/5`
                          }`}
                        >
                          <GitCompareArrows className="w-3.5 h-3.5 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                          <span className="truncate">{isCompared ? 'Comparé' : 'Comparer'}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleBookTestDriveForItem(item)}
                          className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] px-2.5 text-xs font-semibold border ${dividerClass} hover:border-[#D4AF37]/60 hover:bg-black/5 dark:hover:bg-white/5 transition-all duration-150 ${tokens.radiusButton}`}
                        >
                          <CalendarCheck className="w-3.5 h-3.5 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                          <span className="truncate">{isEn ? 'Test-Drive' : 'Essai Ratoma'}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleShareVehicle(item)}
                          className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] px-2.5 text-xs font-semibold border ${dividerClass} hover:border-[#D4AF37]/60 hover:bg-black/5 dark:hover:bg-white/5 transition-all duration-150 ${tokens.radiusButton}`}
                        >
                          <Share2 className="w-3.5 h-3.5 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                          <span className="truncate">
                            {sharedItemId === item.id
                              ? isEn
                                ? 'Shared!'
                                : 'Partagé !'
                              : isEn
                                ? 'Share'
                                : 'Partager'}
                          </span>
                        </button>
                      </div>

                      <a
                        href={itemUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`btn-sheen w-full inline-flex items-center justify-center gap-2 min-h-[46px] px-4 py-2.5 text-xs sm:text-sm font-semibold whitespace-nowrap border border-white/20 transition-all duration-150 hover:opacity-95 active:scale-[0.97] ${tokens.radiusButton}`}
                        style={{
                          backgroundColor: isDark ? 'var(--brand-accent)' : 'var(--brand-primary)',
                          color: isDark ? 'var(--brand-on-accent)' : 'var(--brand-on-primary)',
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
        )}

        {/* Item 27: Side-by-Side Vehicle Comparison Drawer/Panel */}
        {comparedItems.length > 0 && (
          <div
            className={`animate-state-swap p-5 sm:p-6 border border-[#D4AF37]/50 ${cardSurface} ${tokens.radiusCard} shadow-md space-y-4`}
            aria-label={isEn ? 'Vehicle comparison' : 'Comparatif côte à côte'}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <GitCompareArrows className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                <h3 className="font-display text-base sm:text-lg font-bold">
                  {isEn ? 'Side-by-Side Comparison' : 'Comparateur Showroom'} ({comparedItems.length}/2)
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setCompareIds([])}
                className={`inline-flex items-center gap-1 min-h-[36px] px-3 text-xs font-semibold border ${dividerClass} ${tokens.radiusButton}`}
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isEn ? 'Close' : 'Fermer'}</span>
              </button>
            </div>

            {comparedItems.length === 1 ? (
              <p className={`text-sm ${mutedText}`}>
                {comparedItems[0].title}{' '}
                {isEn
                  ? 'selected. Click "Compare" on a second vehicle to view side-by-side specs.'
                  : 'sélectionné. Cliquez sur « Comparer » sur un 2e véhicule pour comparer les caractéristiques.'}
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm border-collapse">
                  <thead>
                    <tr className={`border-b ${dividerClass}`}>
                      <th className={`py-2.5 pr-4 font-semibold ${subtleMeta}`}>
                        {isEn ? 'Specification' : 'Critère'}
                      </th>
                      {comparedItems.map((cItem) => (
                        <th key={cItem.id} className="py-2.5 px-3 font-display font-bold">
                          {cItem.title}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className={`divide-y ${dividerClass}`}>
                    {[
                      { label: isEn ? 'Years' : 'Millésimes', getVal: (i: SectorExtraItem) => i.yearRange || '2016–2024' },
                      { label: isEn ? 'Trim' : 'Finition', getVal: (i: SectorExtraItem) => i.trim || i.meta },
                      { label: isEn ? 'Engine' : 'Motorisation', getVal: (i: SectorExtraItem) => i.engine || '—' },
                      { label: isEn ? 'Fuel' : 'Carburant', getVal: (i: SectorExtraItem) => i.fuelType || '—' },
                      { label: isEn ? 'Transmission' : 'Boîte', getVal: (i: SectorExtraItem) => i.transmission || 'Automatique' },
                      { label: isEn ? 'Mileage' : 'Kilométrage', getVal: (i: SectorExtraItem) => i.mileage || 'Inspecté' },
                      { label: isEn ? 'Capacity' : 'Places', getVal: (i: SectorExtraItem) => i.seats || '5 places' },
                      { label: isEn ? 'Availability' : 'Disponibilité', getVal: (i: SectorExtraItem) => i.availability || 'Ratoma' },
                    ].map((row) => (
                      <tr key={row.label}>
                        <td className={`py-2 pr-4 font-medium ${subtleMeta}`}>{row.label}</td>
                        {comparedItems.map((cItem) => (
                          <td key={cItem.id} className="py-2 px-3 tabular-nums">
                            {row.getVal(cItem)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Mini-Simulateur de Demande WhatsApp (#simulateur, Items 46–58) */}
        <div
          id="simulateur"
          ref={panelRef}
          className={`scroll-mt-24 relative overflow-hidden p-5 sm:p-7 border ${dividerClass} ${cardSurface} ${tokens.radiusCard} shadow-sm space-y-5 ${
            !reducedMotion ? `reveal-item ${panelVisible ? 'is-revealed' : ''}` : ''
          }`}
        >
          <div className="absolute inset-x-0 top-0 h-[1.5px] luxe-hairline" aria-hidden="true" />
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <p className={tokens.kickerClass} style={{ color: 'var(--brand-accent)' }}>
                {isEn ? 'WhatsApp Message & Test-Drive Simulator' : 'Simulateur Devis & Test-Drive WhatsApp'}
              </p>
              <h3 className="font-display text-lg sm:text-xl font-bold mt-1">
                {isEn
                  ? 'Configure your inquiry or Ratoma test-drive in 1 tap'
                  : 'Préparez votre demande de devis ou essai à Ratoma en 1 clic'}
              </h3>
            </div>
            <span className={`text-xs font-medium tabular-nums ${subtleMeta}`}>
              {conakryGreeting} · Conakry
            </span>
          </div>

          {/* Intent Chips (includes Demander une vidéo Item 42) */}
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wide opacity-80">
              {isEn ? '1. Your request type' : '1. Votre demande'}
            </p>
            <div className="flex flex-wrap gap-2">
              {defaultIntentChips.map((opt) => {
                const active = intentChip === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setIntentChip(opt)}
                    aria-pressed={active}
                    className={`min-h-[44px] px-3.5 py-2 text-xs sm:text-sm font-semibold border transition-all duration-150 active:scale-[0.97] ${tokens.radiusButton} ${
                      active
                        ? 'specular-pill-active shadow-xs'
                        : `${dividerClass} hover:bg-black/5 dark:hover:bg-white/5 hover:border-[#CBD5E1]`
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
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Items 46, 47, 55: Mode d'achat / Créneau / Commune */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wide opacity-80">
                {isEn ? '2. Transaction mode' : '2. Modalité souhaitée'}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {purchaseModeOptions.map((mode) => {
                  const active = purchaseMode === mode;
                  return (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setPurchaseMode(active ? '' : mode)}
                      aria-pressed={active}
                      className={`min-h-[40px] px-3 py-1.5 text-xs font-medium border transition-all duration-150 ${tokens.radiusButton} ${
                        active
                          ? 'border-[#D4AF37] bg-[#D4AF37]/18 text-zinc-950 dark:text-[#E8CC6E] font-semibold'
                          : `${dividerClass} ${mutedText} hover:border-[#D4AF37]/55`
                      }`}
                    >
                      {mode}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wide opacity-80">
                {isEn ? '3. Preferred slot' : '3. Créneau d’essai / échange'}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {timeSlotOptions.map((slot) => {
                  const active = timeSlot === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTimeSlot(active ? '' : slot)}
                      aria-pressed={active}
                      className={`min-h-[40px] px-3 py-1.5 text-xs font-medium border transition-all duration-150 ${tokens.radiusButton} ${
                        active
                          ? 'border-[#D4AF37] bg-[#D4AF37]/18 text-zinc-950 dark:text-[#E8CC6E] font-semibold'
                          : `${dividerClass} ${mutedText} hover:border-[#D4AF37]/55`
                      }`}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wide opacity-80">
                {isEn ? '4. Commune in Conakry' : '4. Votre commune à Conakry'}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {communeOptions.map((commune) => {
                  const active = buyerCommune === commune;
                  return (
                    <button
                      key={commune}
                      type="button"
                      onClick={() => setBuyerCommune(active ? '' : commune)}
                      aria-pressed={active}
                      className={`min-h-[40px] px-3 py-1.5 text-xs font-medium border transition-all duration-150 ${tokens.radiusButton} ${
                        active
                          ? 'border-[#D4AF37] bg-[#D4AF37]/18 text-zinc-950 dark:text-[#E8CC6E] font-semibold'
                          : `${dividerClass} ${mutedText} hover:border-[#D4AF37]/55`
                      }`}
                    >
                      {commune}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Items 56 & 57: Explicit accessible labels for Name, Optional Phone (+224 hint), and Note */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="space-y-1.5">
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

            <div className="space-y-1.5">
              <label htmlFor="builder-phone" className="block text-xs font-semibold">
                {isEn ? 'Phone / WhatsApp (optional)' : 'Téléphone / WhatsApp (facultatif)'}
              </label>
              <input
                id="builder-phone"
                type="tel"
                inputMode="tel"
                value={visitorPhone}
                onChange={(e) => setVisitorPhone(e.target.value)}
                placeholder="+224 622 00 00 00"
                className={`w-full min-h-[44px] px-3.5 py-2 text-sm tabular-nums bg-transparent border ${
                  phoneLooksIncomplete ? 'border-amber-500/70' : dividerClass
                } focus:outline-none focus:border-[#D4AF37]/75 focus:ring-2 focus:ring-[#D4AF37]/25 transition-all duration-150 ${tokens.radiusButton}`}
              />
              {phoneLooksIncomplete && (
                <p className="text-[11px] text-amber-600 dark:text-amber-300">
                  {isEn ? 'Enter at least 8 digits (+224 6XX XX XX XX)' : 'Format conseillé : +224 6XX XX XX XX'}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="builder-note" className="block text-xs font-semibold">
                {isEn ? 'Precision / date (optional)' : 'Précision / année souhaitée (facultatif)'}
              </label>
              <input
                id="builder-note"
                type="text"
                value={customNote}
                onChange={(e) => setCustomNote(e.target.value)}
                placeholder={
                  isEn ? 'Model year, budget, trade-in...' : 'Ex. Millésime 2022, reprise possible...'
                }
                className={`w-full min-h-[44px] px-3.5 py-2 text-sm bg-transparent border ${dividerClass} focus:outline-none focus:border-[#D4AF37]/75 focus:ring-2 focus:ring-[#D4AF37]/25 transition-all duration-150 ${tokens.radiusButton}`}
              />
            </div>
          </div>

          {renderMessagePreviewBox(activeMessage, activeActionUrl)}
        </div>
      </div>

      {/* Item 25: Accessible Vehicle Detail Modal */}
      {activeModalItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-state-swap"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalItemId(null);
          }}
        >
          <div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="vehicle-modal-title"
            className={`relative w-full max-w-2xl max-h-[90vh] overflow-y-auto border ${dividerClass} ${
              isDark ? 'bg-zinc-950 text-zinc-100' : 'bg-white text-zinc-900'
            } ${tokens.radiusCard} shadow-2xl`}
          >
            <div className="sticky top-0 z-20 flex items-center justify-between gap-3 px-5 py-3.5 border-b border-black/10 dark:border-white/10 backdrop-blur-md bg-inherit">
              <div className="min-w-0">
                <p className={`text-[11px] font-semibold uppercase tracking-wide ${subtleMeta}`}>
                  {activeModalItem.category} · {contact.neighborhood}, {contact.city}
                </p>
                <h3 id="vehicle-modal-title" className="font-display text-lg font-bold truncate">
                  {activeModalItem.title}
                </h3>
              </div>
              <button
                type="button"
                data-modal-close
                onClick={() => setModalItemId(null)}
                aria-label={isEn ? 'Close specifications' : 'Fermer la fiche véhicule'}
                className={`inline-flex items-center justify-center w-10 h-10 border ${dividerClass} hover:border-[#D4AF37]/60 ${tokens.radiusButton}`}
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-5 sm:p-6 space-y-5">
              {(() => {
                const modalPhotos =
                  activeModalItem.galleryUrls && activeModalItem.galleryUrls.length > 0
                    ? activeModalItem.galleryUrls
                    : activeModalItem.imageUrl
                      ? [activeModalItem.imageUrl]
                      : [];
                const currentPhoto = modalPhotos[modalPhotoIdx % Math.max(1, modalPhotos.length)];
                if (!currentPhoto) return null;
                return (
                  <div className="space-y-2.5">
                    <div className={`relative overflow-hidden border ${dividerClass} ${tokens.radiusInner}`}>
                      <SmartImage
                        src={currentPhoto}
                        alt={activeModalItem.title}
                        categoryId={categoryId}
                        neighborhood={contact.neighborhood}
                        aspectClass="aspect-[16/10]"
                      />
                    </div>
                    {modalPhotos.length > 1 && (
                      <div className="grid grid-cols-3 gap-2">
                        {modalPhotos.map((photoUrl, pIdx) => (
                          <button
                            key={photoUrl}
                            type="button"
                            onClick={() => setModalPhotoIdx(pIdx)}
                            className={`overflow-hidden border transition-all ${tokens.radiusInner} ${
                              pIdx === modalPhotoIdx
                                ? 'border-[#D4AF37] ring-2 ring-[#D4AF37]/40'
                                : `${dividerClass} opacity-75 hover:opacity-100`
                            }`}
                          >
                            <SmartImage
                              src={photoUrl}
                              alt={`${activeModalItem.title} — ${pIdx + 1}`}
                              categoryId={categoryId}
                              neighborhood={contact.neighborhood}
                              aspectClass="aspect-[16/10]"
                            />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })()}

              <p className={`text-sm leading-relaxed ${mutedText}`}>{activeModalItem.detail}</p>

              <div className={`grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 border ${dividerClass} ${tokens.radiusInner}`}>
                {[
                  { label: isEn ? 'Years' : 'Millésimes', val: activeModalItem.yearRange || '2016–2024' },
                  { label: isEn ? 'Engine' : 'Motorisation', val: activeModalItem.engine || 'V6 / V8 / Diesel' },
                  { label: isEn ? 'Fuel' : 'Carburant', val: activeModalItem.fuelType || 'Essence / Diesel' },
                  { label: isEn ? 'Gearbox' : 'Boîte', val: activeModalItem.transmission || 'Automatique' },
                  { label: isEn ? 'Mileage' : 'Kilométrage', val: activeModalItem.mileage || 'Inspecté' },
                  { label: isEn ? 'Capacity' : 'Places', val: activeModalItem.seats || '5 places' },
                ].map((specRow) => (
                  <div key={specRow.label} className="space-y-0.5">
                    <p className={`text-[11px] uppercase tracking-wide ${subtleMeta}`}>{specRow.label}</p>
                    <p className="text-xs sm:text-sm font-semibold tabular-nums">{specRow.val}</p>
                  </div>
                ))}
              </div>

              {activeModalItem.paperworkNote && (
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700 dark:text-emerald-300">
                    <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{activeModalItem.paperworkNote}</span>
                  </span>
                  <span className={`inline-flex items-center gap-1 ${mutedText}`}>
                    <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
                    <span>{contact.address}</span>
                  </span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => handleBookTestDriveForItem(activeModalItem)}
                  className={`inline-flex items-center justify-center gap-2 min-h-[46px] px-4 py-2.5 text-sm font-semibold border ${dividerClass} hover:border-[#D4AF37]/60 hover:bg-black/5 dark:hover:bg-white/5 transition-all ${tokens.radiusButton}`}
                >
                  <CalendarCheck className="w-4 h-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                  <span>{isEn ? 'Book Test-Drive in Ratoma' : 'Réserver un test-drive à Ratoma'}</span>
                </button>

                <a
                  href={buildSectorInquiryUrl(
                    contact.whatsapp,
                    brand.shortName,
                    activeModalItem.title,
                    [activeModalItem.meta, activeModalItem.priceOrDelay],
                    language
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`btn-sheen inline-flex items-center justify-center gap-2 min-h-[46px] px-4 py-2.5 text-sm font-semibold border border-white/20 transition-all hover:opacity-95 ${tokens.radiusButton}`}
                  style={{
                    backgroundColor: isDark ? 'var(--brand-accent)' : 'var(--brand-primary)',
                    color: isDark ? 'var(--brand-on-accent)' : 'var(--brand-on-primary)',
                  }}
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{sectorExtra.ctaLabel}</span>
                </a>
              </div>

              <div className="flex items-center justify-between pt-1 text-xs">
                <a
                  href={`tel:${contact.phoneDisplay.replace(/[^\d+]/g, '')}`}
                  className="inline-flex items-center gap-1.5 font-semibold tabular-nums hover:underline"
                >
                  <Phone className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
                  <span>{contact.phoneDisplay}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleShareVehicle(activeModalItem)}
                  className="inline-flex items-center gap-1.5 font-semibold hover:underline"
                >
                  <Share2 className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
                  <span>{isEn ? 'Share via WhatsApp' : 'Partager sur WhatsApp'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
