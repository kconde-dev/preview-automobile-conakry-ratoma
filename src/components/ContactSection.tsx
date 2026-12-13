import { type FormEvent, useEffect, useId, useMemo, useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  Clock,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  RotateCcw,
  Send,
  UserPlus,
} from 'lucide-react';
import type { ResolvedClientConfig } from '../types/client';
import type { ThemeTokens } from '../utils/themeEngine';
import { getConakryOpenStatus } from '../utils/hoursStatus';
import { useHydrated } from '../hooks/useHydrated';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { SectionSkeleton } from './SectionSkeleton';
import {
  buildContactFormMessage,
  buildMailtoHref,
  buildPhoneHref,
  buildWhatsAppUrl,
} from '../utils/whatsapp';
import { downloadVCard } from '../utils/vcard';

interface ContactSectionProps {
  config: ResolvedClientConfig;
  tokens: ThemeTokens;
  isLoading?: boolean;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
}

interface SubmittedPayload {
  structuredMessage: string;
  waUrl: string;
  mailtoHref: string;
  subject: string;
}

export function ContactSection({
  config,
  tokens,
  isLoading = false,
}: ContactSectionProps) {
  const { brand, contact, language, palette, services } = config;
  const isEn = language === 'en';
  const isDark = palette.surfaceMode === 'dark';
  const hydrated = useHydrated();

  const generalInquiryLabel = isEn
    ? 'General inquiry / Custom quote'
    : 'Renseignement général / Devis';

  const subjectOptions = useMemo(() => {
    const titles = services.map((service) => service.title.trim()).filter(Boolean);
    return [...titles, generalInquiryLabel];
  }, [services, generalInquiryLabel]);

  const [savedVcard, setSavedVcard] = useState(false);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState(() => subjectOptions[0] ?? generalInquiryLabel);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedState, setSubmittedState] = useState<SubmittedPayload | null>(null);
  const [copiedMessage, setCopiedMessage] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [clockTick, setClockTick] = useState(() => Date.now());

  useEffect(() => {
    const interval = window.setInterval(() => setClockTick(Date.now()), 60_000);
    return () => window.clearInterval(interval);
  }, []);

  const openStatus = getConakryOpenStatus(contact.hours, language, new Date(clockTick));

  const waAnchorRef = useRef<HTMLAnchorElement | null>(null);
  const fullNameId = useId();
  const phoneId = useId();
  const subjectId = useId();
  const messageId = useId();

  const { ref: contactRef, isVisible: contactVisible, reducedMotion } =
    useRevealOnScroll<HTMLDivElement>();

  const cardSurface = isDark ? tokens.surfaceCardDark : tokens.surfaceCardLight;
  const mutedText = isDark ? 'text-zinc-300' : 'text-zinc-600';
  const subtleMeta = isDark ? 'text-zinc-400' : 'text-zinc-500';
  const dividerClass = isDark ? tokens.borderDark : tokens.borderLight;
  const infoTileSurface = isDark
    ? 'bg-white/[0.02] hover:bg-white/[0.04]'
    : 'bg-zinc-50/70 hover:bg-white';
  const formPanelSurface = isDark
    ? 'bg-black/25 border-[#D4AF37]/25'
    : 'bg-zinc-50/85 border-[#D4AF37]/30';
  const inputSurface = isDark
    ? 'bg-zinc-950/60 text-white placeholder:text-zinc-500'
    : 'bg-white text-zinc-900 placeholder:text-zinc-400';

  const waHref = buildWhatsAppUrl(
    contact.whatsapp,
    isEn
      ? `Hello ${brand.name}, I would like to visit or contact your office in ${contact.neighborhood}.`
      : `Bonjour ${brand.name}, je souhaite vous joindre concernant vos services à ${contact.neighborhood}.`
  );

  const copyToClipboard = async (text: string) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        return;
      }
    } catch {
      // Fallback below
    }
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
  };

  const handleSaveContact = () => {
    downloadVCard(config);
    setSavedVcard(true);
    window.setTimeout(() => setSavedVcard(false), 2400);
  };

  const handleCopyMessage = async () => {
    if (!submittedState) return;
    await copyToClipboard(submittedState.structuredMessage);
    setCopiedMessage(true);
    window.setTimeout(() => setCopiedMessage(false), 2200);
  };

  const handleCopyPhone = async () => {
    await copyToClipboard(contact.phoneDisplay);
    setCopiedPhone(true);
    window.setTimeout(() => setCopiedPhone(false), 2000);
  };

  const handleCopyAddress = async () => {
    await copyToClipboard(`${contact.address}, ${contact.city}`);
    setCopiedAddress(true);
    window.setTimeout(() => setCopiedAddress(false), 2000);
  };

  const conakryCommunes = ['Kaloum', 'Dixinn', 'Ratoma', 'Matam', 'Kipé'];
  const addressSearchText = `${contact.neighborhood} ${contact.address}`.toLowerCase();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const cleanName = fullName.trim();
    const cleanPhone = phone.trim();
    const phoneDigits = cleanPhone.replace(/\D/g, '');
    const nextErrors: FormErrors = {};

    if (!cleanName) {
      nextErrors.fullName = 'Veuillez renseigner votre nom complet.';
    }
    if (!cleanPhone || phoneDigits.length < 6) {
      nextErrors.phone = 'Veuillez saisir un numéro de téléphone ou WhatsApp valide.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});

    const activeSubject = subjectOptions.includes(subject)
      ? subject
      : (subjectOptions[0] ?? generalInquiryLabel);

    const structuredMessage = buildContactFormMessage({
      brandName: brand.name,
      fullName: cleanName,
      phone: cleanPhone,
      subject: activeSubject,
      message,
      neighborhood: contact.neighborhood,
      lang: 'fr',
    });

    const nextWaUrl = buildWhatsAppUrl(contact.whatsapp, structuredMessage);
    const emailSubject = `${brand.shortName} — ${activeSubject}`;
    const mailtoHref = buildMailtoHref(contact.email, emailSubject, structuredMessage);

    const endpoint = contact.contactEndpoint?.trim();
    if (endpoint) {
      void fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          brandName: brand.name,
          categoryId: config.categoryId,
          fullName: cleanName,
          phone: cleanPhone,
          subject: activeSubject,
          message: message.trim(),
          formattedMessage: structuredMessage,
          submittedAt: new Date().toISOString(),
        }),
      }).catch(() => {
        // Static-friendly graceful fallback: WhatsApp and email helpers remain ready
      });
    }

    setCopiedMessage(false);
    setSubmittedState({
      structuredMessage,
      waUrl: nextWaUrl,
      mailtoHref,
      subject: activeSubject,
    });

    if (waAnchorRef.current) {
      waAnchorRef.current.href = nextWaUrl;
      waAnchorRef.current.click();
    }
  };

  const handleResetForm = () => {
    setSubmittedState(null);
    setCopiedMessage(false);
    setMessage('');
    setErrors({});
  };

  const iconBadgeClass =
    'w-8 h-8 shrink-0 inline-flex items-center justify-center rounded-md border border-[var(--metal-secondary)]/45 dark:border-white/20 bg-gradient-to-br from-[rgb(var(--metal-rgb)/0.14)] via-[rgb(var(--brand-secondary-rgb)/0.08)] to-[rgb(var(--metal-secondary-rgb)/0.14)]';

  const inputBaseClass = `w-full min-h-[44px] px-3.5 py-2.5 text-sm border ${dividerClass} ${inputSurface} focus:outline-none focus:border-[var(--metal-primary)]/85 focus:ring-2 focus:ring-[rgb(var(--metal-rgb)/0.25)] transition-all duration-150 ${tokens.radiusButton}`;

  if (isLoading || !hydrated) {
    return <SectionSkeleton variant="contact" tokens={tokens} isDark={isDark} />;
  }

  return (
    <section id="contact" className="scroll-mt-24 py-12 sm:py-16 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div
          ref={contactRef}
          className={`relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 p-5 sm:p-8 lg:p-10 ${cardSurface} ${tokens.radiusCard} ${tokens.shadowCard} ${
            !reducedMotion ? `reveal-item ${contactVisible ? 'is-revealed' : ''}` : ''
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

          <a
            ref={waAnchorRef}
            href={submittedState?.waUrl ?? waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="sr-only"
            aria-hidden="true"
            tabIndex={-1}
          />

          {/* Left Column: Direct Actions + Location & Contact Tiles */}
          <div className="lg:col-span-6 space-y-6 min-w-0">
            <div className="space-y-3">
              <p
                className={`inline-flex items-center gap-2 ${tokens.kickerClass}`}
                style={{ color: 'var(--brand-accent)' }}
              >
                <span className="inline-flex items-center gap-1.5" aria-hidden="true">
                  <span className="w-1.5 h-1.5 rotate-45 border border-[#D4AF37]/80 bg-gradient-to-br from-[#D4AF37] to-[#CBD5E1] shadow-[0_0_8px_rgba(212,175,55,0.7)]" />
                  <span className="inline-block w-4 h-[1.5px] rounded-full bg-gradient-to-r from-[#D4AF37] to-[#CBD5E1]" />
                </span>
                <span>{isEn ? 'Direct Contact & Location' : 'Contact & Localisation'}</span>
              </p>
              <h2
                className={`font-display text-2xl sm:text-3xl font-bold text-balance ${tokens.headingTracking}`}
              >
                {isEn
                  ? `Visit us in ${contact.neighborhood}`
                  : `Passez nous voir à ${contact.neighborhood}`}
              </h2>
              <p className={`text-sm sm:text-base leading-relaxed ${mutedText}`}>
                {isEn
                  ? 'Write via our quick form, chat directly on WhatsApp, call our line, or save our business card in one tap.'
                  : 'Envoyez votre message via le formulaire, échangez directement sur WhatsApp, appelez notre ligne ou enregistrez notre fiche contact.'}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap gap-2.5">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn-sheen transform-gpu inline-flex items-center justify-center gap-2 min-h-[46px] px-4 py-2.5 text-sm font-semibold whitespace-nowrap border border-[#D4AF37]/50 transition-all duration-150 hover:opacity-95 hover:-translate-y-0.5 hover:shadow-md active:scale-[0.97] ${tokens.radiusButton}`}
                style={{
                  backgroundColor: 'var(--brand-primary)',
                  color: 'var(--brand-on-primary)',
                }}
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{isEn ? 'Chat on WhatsApp' : 'Écrire sur WhatsApp'}</span>
              </a>

              <a
                href={buildPhoneHref(contact.phoneDisplay)}
                className={`transform-gpu inline-flex items-center justify-center gap-2 min-h-[46px] px-4 py-2.5 text-sm font-semibold border ${dividerClass} hover:bg-black/5 dark:hover:bg-white/5 hover:border-[#CBD5E1] dark:hover:border-white/30 hover:-translate-y-0.5 whitespace-nowrap tabular-nums transition-all duration-150 active:scale-[0.97] ${tokens.radiusButton}`}
              >
                <Phone className="w-4 h-4 shrink-0" style={{ color: '#D4AF37' }} aria-hidden="true" />
                <span>{contact.phoneDisplay}</span>
              </a>

              <button
                type="button"
                onClick={handleSaveContact}
                className={`transform-gpu inline-flex items-center justify-center gap-2 min-h-[46px] px-4 py-2.5 text-sm font-semibold border ${dividerClass} hover:bg-black/5 dark:hover:bg-white/5 hover:border-[#D4AF37]/55 hover:-translate-y-0.5 whitespace-nowrap transition-all duration-150 active:scale-[0.97] ${tokens.radiusButton}`}
              >
                {savedVcard ? (
                  <>
                    <Check className="w-4 h-4 shrink-0" style={{ color: '#D4AF37' }} aria-hidden="true" />
                    <span>{isEn ? 'Contact saved (.vcf)' : 'Contact enregistré (.vcf)'}</span>
                  </>
                ) : (
                  <>
                    <UserPlus
                      className="w-4 h-4 shrink-0"
                      style={{ color: '#D4AF37' }}
                      aria-hidden="true"
                    />
                    <span>{isEn ? 'Save Contact (.vcf)' : 'Ajouter aux contacts'}</span>
                  </>
                )}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
              {/* Address & Google Maps */}
              <div
                className={`luxury-card-rim p-4 border ${dividerClass} ${infoTileSurface} ${tokens.radiusInner} min-w-0 space-y-2.5`}
              >
                <div className={`flex items-center justify-between gap-2 text-xs font-semibold ${subtleMeta}`}>
                  <span className="inline-flex items-center gap-2.5">
                    <span className={iconBadgeClass} aria-hidden="true">
                      <MapPin className="w-4 h-4" style={{ color: 'var(--brand-accent)' }} />
                    </span>
                    <span>{isEn ? 'Address' : 'Adresse à Conakry'}</span>
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    aria-label={isEn ? 'Copy address' : 'Copier l’adresse'}
                    className={`inline-flex items-center gap-1 min-h-[36px] px-2.5 rounded-lg border text-[11px] font-semibold transition-all duration-150 active:scale-[0.97] ${
                      copiedAddress
                        ? 'border-[#D4AF37]/75 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300'
                        : `${dividerClass} hover:border-[#D4AF37]/60`
                    }`}
                  >
                    {copiedAddress ? (
                      <>
                        <Check className="w-3 h-3 shrink-0" aria-hidden="true" />
                        <span>{isEn ? 'Copied' : 'Copiée'}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3 shrink-0" style={{ color: '#D4AF37' }} aria-hidden="true" />
                        <span>{isEn ? 'Copy' : 'Copier'}</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="text-sm font-medium leading-relaxed break-words">{contact.address}</p>
                <div className="flex flex-wrap items-center gap-1.5" aria-label="Repères Conakry">
                  {conakryCommunes.map((commune) => {
                    const isLocal = addressSearchText.includes(
                      commune.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
                    ) || addressSearchText.includes(commune.toLowerCase());
                    return (
                      <span
                        key={commune}
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold border ${
                          isLocal
                            ? 'border-[#D4AF37]/65 bg-[#D4AF37]/15 text-zinc-900 dark:text-[#E8CC6E]'
                            : `${dividerClass} ${subtleMeta} opacity-75`
                        }`}
                      >
                        {commune}
                      </span>
                    );
                  })}
                </div>
                <a
                  href={contact.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transform-gpu inline-flex items-center gap-1.5 text-xs font-semibold hover:underline min-h-[44px] active:scale-[0.97] transition-transform duration-150"
                  style={{ color: isDark ? '#E8CC6E' : 'var(--brand-primary)' }}
                >
                  <span>{isEn ? 'Open in Google Maps' : 'Ouvrir dans Google Maps'}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>

              {/* Hours */}
              <div
                className={`luxury-card-rim p-4 border ${dividerClass} ${infoTileSurface} ${tokens.radiusInner} min-w-0 space-y-2`}
              >
                <div className={`flex items-center justify-between gap-2 text-xs font-semibold ${subtleMeta}`}>
                  <span className="inline-flex items-center gap-2.5">
                    <span className={iconBadgeClass} aria-hidden="true">
                      <Clock className="w-4 h-4" style={{ color: 'var(--brand-accent)' }} />
                    </span>
                    <span>{isEn ? 'Hours' : 'Horaires'}</span>
                  </span>
                </div>
                <p className="text-sm font-medium tabular-nums leading-relaxed break-words">
                  {contact.hours}
                </p>
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border ${
                    openStatus.isOpen
                      ? 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/35'
                      : 'bg-amber-500/12 text-amber-800 dark:text-amber-300 border-amber-500/35'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      openStatus.isOpen ? 'bg-emerald-500' : 'bg-amber-500'
                    }`}
                    aria-hidden="true"
                  />
                  <span>{openStatus.label}</span>
                </span>
              </div>

              {/* Phone */}
              <div
                className={`luxury-card-rim p-4 border ${dividerClass} ${infoTileSurface} ${tokens.radiusInner} min-w-0 space-y-2`}
              >
                <div className={`flex items-center justify-between gap-2 text-xs font-semibold ${subtleMeta}`}>
                  <span className="inline-flex items-center gap-2.5">
                    <span className={iconBadgeClass} aria-hidden="true">
                      <Phone className="w-4 h-4" style={{ color: 'var(--brand-accent)' }} />
                    </span>
                    <span>{isEn ? 'Phone' : 'Téléphone'}</span>
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyPhone}
                    aria-label={isEn ? 'Copy phone number' : 'Copier le numéro'}
                    className={`inline-flex items-center gap-1 min-h-[36px] px-2.5 rounded-lg border text-[11px] font-semibold transition-all duration-150 active:scale-[0.97] ${
                      copiedPhone
                        ? 'border-[#D4AF37]/75 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300'
                        : `${dividerClass} hover:border-[#D4AF37]/60`
                    }`}
                  >
                    {copiedPhone ? (
                      <>
                        <Check className="w-3 h-3 shrink-0" aria-hidden="true" />
                        <span>{isEn ? 'Copied' : 'Copié'}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3 shrink-0" style={{ color: '#D4AF37' }} aria-hidden="true" />
                        <span>{isEn ? 'Copy' : 'Copier'}</span>
                      </>
                    )}
                  </button>
                </div>
                <a
                  href={buildPhoneHref(contact.phoneDisplay)}
                  className="transform-gpu inline-flex items-center min-h-[44px] text-sm font-semibold tabular-nums hover:underline active:scale-[0.97] transition-transform duration-150"
                >
                  {contact.phoneDisplay}
                </a>
              </div>

              {/* Email */}
              <div
                className={`luxury-card-rim p-4 border ${dividerClass} ${infoTileSurface} ${tokens.radiusInner} min-w-0 space-y-2`}
              >
                <div className={`flex items-center gap-2.5 text-xs font-semibold ${subtleMeta}`}>
                  <span className={iconBadgeClass} aria-hidden="true">
                    <Mail className="w-4 h-4" style={{ color: 'var(--brand-accent)' }} />
                  </span>
                  <span>Email</span>
                </div>
                <a
                  href={`mailto:${contact.email}`}
                  className="transform-gpu inline-flex items-center min-h-[44px] max-w-full text-sm font-medium break-all leading-snug hover:underline active:scale-[0.97] transition-transform duration-150"
                >
                  {contact.email}
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Static-Friendly Contact Form */}
          <div className="lg:col-span-6 min-w-0">
            <div
              className={`relative overflow-hidden p-5 sm:p-6 lg:p-7 border ${formPanelSurface} ${tokens.radiusCard} shadow-sm ring-1 ring-[#CBD5E1]/20 dark:ring-[#CBD5E1]/10`}
            >
              <div className="absolute inset-x-0 top-0 h-[1.5px] luxe-hairline" aria-hidden="true" />

              {submittedState ? (
                <div className="animate-state-swap space-y-4">
                  <div className="flex items-start gap-3">
                    <span
                      className="w-10 h-10 shrink-0 inline-flex items-center justify-center rounded-full border border-[#D4AF37]/55 bg-[#D4AF37]/15"
                      aria-hidden="true"
                    >
                      <Check className="w-5 h-5" style={{ color: '#D4AF37' }} />
                    </span>
                    <div className="space-y-1 min-w-0">
                      <h3 className="font-display text-lg sm:text-xl font-bold leading-snug">
                        {isEn
                          ? 'Your message is ready on WhatsApp!'
                          : 'Message prêt et envoyé vers WhatsApp !'}
                      </h3>
                      <p className={`text-xs sm:text-sm leading-relaxed ${mutedText}`}>
                        {isEn
                          ? 'If WhatsApp did not open automatically, use the instant actions below.'
                          : 'Si WhatsApp ne s’est pas ouvert automatiquement, utilisez les raccourcis ci-dessous.'}
                      </p>
                    </div>
                  </div>

                  <div
                    className={`p-3.5 sm:p-4 border ${dividerClass} ${
                      isDark ? 'bg-zinc-950/60' : 'bg-white'
                    } ${tokens.radiusInner} space-y-1.5`}
                  >
                    <p className={`text-[11px] font-semibold uppercase tracking-wide ${subtleMeta}`}>
                      {isEn ? 'Structured message' : 'Aperçu du message structuré'}
                    </p>
                    <p className="text-xs sm:text-sm whitespace-pre-line break-words leading-relaxed">
                      {submittedState.structuredMessage}
                    </p>
                  </div>

                  <div className="space-y-2.5 pt-1">
                    <a
                      href={submittedState.waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`btn-sheen transform-gpu w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 text-sm font-semibold border border-[#D4AF37]/50 hover:opacity-95 active:scale-[0.97] transition-all duration-150 ${tokens.radiusButton}`}
                      style={{
                        backgroundColor: 'var(--brand-primary)',
                        color: 'var(--brand-on-primary)',
                      }}
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{isEn ? 'Open WhatsApp chat' : 'Ouvrir dans WhatsApp'}</span>
                    </a>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={handleCopyMessage}
                        className={`transform-gpu inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 text-sm font-semibold border ${
                          copiedMessage ? 'border-[#D4AF37]/75 ring-1 ring-[#D4AF37]/30' : dividerClass
                        } hover:bg-black/5 dark:hover:bg-white/5 hover:border-[#CBD5E1] active:scale-[0.97] transition-all duration-150 ${tokens.radiusButton}`}
                      >
                        {copiedMessage ? (
                          <>
                            <Check className="w-4 h-4 shrink-0" style={{ color: '#D4AF37' }} aria-hidden="true" />
                            <span>{isEn ? 'Message copied' : 'Message copié'}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4 shrink-0" style={{ color: '#D4AF37' }} aria-hidden="true" />
                            <span>{isEn ? 'Copy message' : 'Copier le message'}</span>
                          </>
                        )}
                      </button>

                      <a
                        href={submittedState.mailtoHref}
                        className={`transform-gpu inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 text-sm font-semibold border ${dividerClass} hover:bg-black/5 dark:hover:bg-white/5 hover:border-[#CBD5E1] active:scale-[0.97] transition-all duration-150 ${tokens.radiusButton}`}
                      >
                        <Mail className="w-4 h-4 shrink-0" style={{ color: 'var(--brand-accent)' }} aria-hidden="true" />
                        <span>{isEn ? 'Send by email' : 'Envoyer par e-mail'}</span>
                      </a>
                    </div>

                    <button
                      type="button"
                      onClick={handleResetForm}
                      className={`transform-gpu w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 text-xs sm:text-sm font-semibold ${mutedText} hover:text-zinc-950 dark:hover:text-white active:scale-[0.97] transition-all duration-150 ${tokens.radiusButton}`}
                    >
                      <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{isEn ? 'Send another message' : 'Envoyer un autre message'}</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="space-y-1.5">
                    <p
                      className={`inline-flex items-center gap-2 ${tokens.kickerClass}`}
                      style={{ color: 'var(--brand-accent)' }}
                    >
                      <span
                        className="inline-block w-4 h-[1.5px] rounded-full bg-gradient-to-r from-[#D4AF37] to-[#CBD5E1]"
                        aria-hidden="true"
                      />
                      <span>{isEn ? 'Quick Inquiry' : 'Formulaire Direct'}</span>
                    </p>
                    <h3 className="font-display text-lg sm:text-xl font-bold leading-snug">
                      {isEn ? 'Send us a message' : 'Demander un devis ou un rappel'}
                    </h3>
                    <p className={`text-xs sm:text-sm ${mutedText}`}>
                      {isEn
                        ? 'Prepare your inquiry in seconds for instant WhatsApp or email follow-up.'
                        : 'Remplissez vos coordonnées pour ouvrir votre demande pré-remplie sur WhatsApp.'}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="space-y-1.5">
                      <label htmlFor={fullNameId} className="block text-sm font-semibold">
                        {isEn ? 'Full name' : 'Nom complet'}{' '}
                        <span style={{ color: 'var(--brand-accent)' }} aria-hidden="true">
                          *
                        </span>
                      </label>
                      <input
                        id={fullNameId}
                        name="fullName"
                        type="text"
                        required
                        autoComplete="name"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (errors.fullName) {
                            setErrors((prev) => ({ ...prev, fullName: undefined }));
                          }
                        }}
                        aria-invalid={Boolean(errors.fullName)}
                        placeholder={isEn ? 'e.g. Mamadou Diallo' : 'Ex. Mamadou Saliou Diallo'}
                        className={`${inputBaseClass} ${
                          errors.fullName ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : ''
                        }`}
                      />
                      {errors.fullName && (
                        <p role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor={phoneId} className="block text-sm font-semibold">
                        {isEn ? 'Phone or WhatsApp' : 'Téléphone ou WhatsApp'}{' '}
                        <span style={{ color: 'var(--brand-accent)' }} aria-hidden="true">
                          *
                        </span>
                      </label>
                      <input
                        id={phoneId}
                        name="phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone) {
                            setErrors((prev) => ({ ...prev, phone: undefined }));
                          }
                        }}
                        aria-invalid={Boolean(errors.phone)}
                        placeholder="+224 622 00 00 00"
                        className={`${inputBaseClass} tabular-nums ${
                          errors.phone ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : ''
                        }`}
                      />
                      {errors.phone && (
                        <p role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor={subjectId} className="block text-sm font-semibold">
                      {isEn ? 'Subject / Service' : 'Objet / Service'}
                    </label>
                    <div className="relative">
                      <select
                        id={subjectId}
                        name="subject"
                        value={subjectOptions.includes(subject) ? subject : subjectOptions[0]}
                        onChange={(e) => setSubject(e.target.value)}
                        className={`${inputBaseClass} appearance-none pr-10 cursor-pointer`}
                      >
                        {subjectOptions.map((option) => (
                          <option
                            key={option}
                            value={option}
                            className={isDark ? 'bg-zinc-900 text-white' : 'bg-white text-zinc-900'}
                          >
                            {option}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        className="pointer-events-none w-4 h-4 absolute right-3.5 top-1/2 -translate-y-1/2 opacity-70"
                        aria-hidden="true"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor={messageId} className="block text-sm font-semibold">
                      {isEn ? 'Message' : 'Message'}
                    </label>
                    <textarea
                      id={messageId}
                      name="message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={
                        isEn
                          ? 'Describe your project, neighborhood, or preferred schedule...'
                          : 'Précisez votre besoin, votre quartier à Conakry ou le délai souhaité...'
                      }
                      className={`${inputBaseClass} min-h-[96px] resize-y`}
                    />
                  </div>

                  <button
                    type="submit"
                    className={`btn-sheen transform-gpu w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 text-sm font-semibold border border-[#D4AF37]/50 hover:opacity-95 hover:-translate-y-0.5 hover:shadow-md active:scale-[0.97] transition-all duration-150 ${tokens.radiusButton}`}
                    style={{
                      backgroundColor: 'var(--brand-primary)',
                      color: 'var(--brand-on-primary)',
                      boxShadow: '0 10px 24px -8px rgb(var(--brand-primary-rgb) / 0.42)',
                    }}
                  >
                    <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{isEn ? 'Send via WhatsApp' : 'Envoyer la demande'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
