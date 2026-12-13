import { useEffect, useId, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Eye,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  UserPlus,
} from 'lucide-react';
import type { ResolvedClientConfig } from '../types/client';
import type { ThemeTokens } from '../utils/themeEngine';
import { buildSignatureMetrics, splitHeadlineAccent } from '../utils/themeEngine';
import { getConakryOpenStatus } from '../utils/hoursStatus';
import { usePrefersReducedMotion } from '../hooks/useRevealOnScroll';
import { buildPhoneHref, buildSectorInquiryUrl, buildWhatsAppUrl } from '../utils/whatsapp';
import { downloadVCard } from '../utils/vcard';
import { AnimatedStatValue } from './AnimatedStatValue';
import { SmartImage } from './SmartImage';

interface HeroProps {
  config: ResolvedClientConfig;
  tokens: ThemeTokens;
}

export function Hero({ config, tokens }: HeroProps) {
  const [savedVcard, setSavedVcard] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [activeVehicleIdx, setActiveVehicleIdx] = useState(0);
  const [handoverView, setHandoverView] = useState(false);
  const [clockTick, setClockTick] = useState(() => Date.now());
  const reducedMotion = usePrefersReducedMotion();
  const auraUid = useId().replace(/:/g, '');

  const {
    brand,
    contact,
    heroVariant,
    highlights,
    services,
    sectorExtra,
    images,
    language,
    palette,
    categoryId,
    themeStyle,
  } = config;
  const isEn = language === 'en';
  const isDark = palette.surfaceMode === 'dark';

  useEffect(() => {
    setActiveVehicleIdx(0);
    setHandoverView(false);
  }, [categoryId]);

  useEffect(() => {
    const interval = window.setInterval(() => setClockTick(Date.now()), 60_000);
    return () => window.clearInterval(interval);
  }, []);

  const openStatus = getConakryOpenStatus(contact.hours, language, new Date(clockTick));

  // Flagship items for interactive hero vehicle switcher (Item 14)
  const showcaseVehicles = sectorExtra.items.slice(0, 3);
  const activeVehicle = showcaseVehicles[activeVehicleIdx] ?? showcaseVehicles[0];
  const heroPrimaryPhoto =
    handoverView && images?.secondaryUrl
      ? images.secondaryUrl
      : activeVehicle?.imageUrl || images?.heroUrl;

  const primaryWaHref = activeVehicle && categoryId === 'auto'
    ? buildSectorInquiryUrl(
        contact.whatsapp,
        brand.shortName,
        activeVehicle.title,
        [activeVehicle.meta, activeVehicle.priceOrDelay],
        language
      )
    : buildWhatsAppUrl(
        contact.whatsapp,
        isEn
          ? `Hello ${brand.name}, I would like to discuss my needs with your team.`
          : `Bonjour ${brand.name}, je souhaite discuter avec votre équipe à ${contact.neighborhood}.`
      );
  const phoneHref = buildPhoneHref(contact.phoneDisplay);

  const dividerClass = isDark ? tokens.borderDark : tokens.borderLight;
  const mutedText = isDark ? 'text-zinc-300' : 'text-zinc-600';

  const mobilePrimaryCtaLabel =
    config.sectorExtra.mode === 'showcase-booking'
      ? isEn
        ? 'Book Now'
        : 'Réserver maintenant'
      : config.sectorExtra.mode === 'specialty-checker'
        ? isEn
          ? 'Book Appointment'
          : 'Prendre rendez-vous'
        : config.categoryId === 'auto'
          ? isEn
            ? 'Browse Vehicles & Quote'
            : 'Voir les véhicules & devis'
          : isEn
            ? 'Request a Quote'
            : 'Demander un devis';
  const desktopPrimaryCtaLabel = isEn ? 'Chat on WhatsApp' : 'Écrire sur WhatsApp';
  const secondaryAnchorHref = categoryId === 'auto' ? '#offres' : '#services';
  const secondaryAnchorLabel =
    categoryId === 'auto'
      ? isEn
        ? 'Toyota Tundra & Range Rover'
        : 'Toyota Tundra & Range Rover'
      : isEn
        ? 'Explore services'
        : 'Explorer nos services';

  const signatureMetrics = buildSignatureMetrics(config);
  const { leading: headlineLeading, highlighted: headlineHighlighted } = splitHeadlineAccent(
    brand.tagline
  );
  const isArchitectural = themeStyle === 'bold-industrial' || themeStyle === 'modern-clinical';

  const renderHeadlineContent = () =>
    headlineLeading ? (
      <>
        <span>{headlineLeading} </span>
        <span className="relative inline-block">
          <span className="hero-accent-text">{headlineHighlighted}</span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-1 inset-x-0 h-[2px] rounded-full bg-gradient-to-r from-[#D4AF37]/85 via-[#CBD5E1]/90 to-transparent opacity-80"
          />
        </span>
      </>
    ) : (
      <span className="relative inline-block">
        <span className="hero-accent-text">{headlineHighlighted}</span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-1 inset-x-0 h-[2px] rounded-full bg-gradient-to-r from-[#D4AF37]/85 via-[#CBD5E1]/90 to-transparent opacity-80"
        />
      </span>
    );

  const handleSaveVCard = () => {
    downloadVCard(config);
    setSavedVcard(true);
    window.setTimeout(() => setSavedVcard(false), 2200);
  };

  const handleCopyPhone = async () => {
    let copied = false;
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(contact.phoneDisplay);
        copied = true;
      }
    } catch {
      copied = false;
    }
    if (!copied && typeof document !== 'undefined') {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = contact.phoneDisplay;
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
    setCopiedPhone(true);
    window.setTimeout(() => setCopiedPhone(false), 2000);
  };

  // Stronger directional left-to-right scrim vignette behind headline copy (Item 15)
  const renderDeepBrandBackdrop = () => (
    <>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(148deg, rgb(var(--brand-primary-rgb) / 1) 0%, rgb(var(--brand-secondary-rgb) / 0.92) 52%, #070B12 100%)',
        }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(90deg, rgba(7, 11, 18, 0.72) 0%, rgba(7, 11, 18, 0.42) 55%, rgba(7, 11, 18, 0.25) 100%)',
        }}
        aria-hidden="true"
      />
      <div
        className={`absolute inset-0 pointer-events-none ${
          isArchitectural ? 'bg-hero-grid' : 'bg-hero-dots'
        }`}
        style={{
          maskImage: 'radial-gradient(ellipse at 65% 28%, black 22%, transparent 78%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 65% 28%, black 22%, transparent 78%)',
        }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 82% 18%, rgb(var(--brand-accent-rgb) / 0.24), transparent 54%), radial-gradient(ellipse at 12% 85%, rgb(var(--brand-secondary-rgb) / 0.48), transparent 58%)',
        }}
        aria-hidden="true"
      />
      <div
        className="aura-orb-a absolute -top-24 -right-20 w-[320px] h-[320px] sm:w-[460px] sm:h-[460px] rounded-full blur-3xl pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgb(var(--brand-accent-rgb) / 0.28) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />
      <div
        className="aura-orb-b absolute -bottom-28 -left-24 w-[360px] h-[360px] sm:w-[520px] sm:h-[520px] rounded-full blur-3xl pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgb(var(--brand-secondary-rgb) / 0.52) 0%, transparent 72%)',
        }}
        aria-hidden="true"
      />
    </>
  );

  const renderHeroEyebrow = (centered = false) => (
    <div
      className={`hero-animate-1 inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold text-white/95 ${
        centered ? 'justify-center' : ''
      }`}
    >
      <span
        className="inline-flex items-center gap-1.5 font-bold tracking-wide"
        style={{ color: 'var(--metal-soft)' }}
      >
        <ShieldCheck className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--metal-primary)' }} aria-hidden="true" />
        <span>{brand.badgeText}</span>
      </span>
      <span aria-hidden="true" className="opacity-70" style={{ color: 'var(--metal-secondary)' }}>
        ·
      </span>
      <span className="inline-flex items-center gap-1" style={{ color: 'var(--metal-secondary)' }}>
        <MapPin className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--brand-accent)' }} aria-hidden="true" />
        <span>
          {contact.neighborhood}, {contact.city}
        </span>
      </span>
    </div>
  );

  const renderHeroCtas = (centered = false) => (
    <div className="hero-animate-4 pt-1 space-y-2">
      <div
        className={`flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 ${
          centered ? 'justify-center' : ''
        }`}
      >
        {/* Mobile (< md): Single primary quote/action anchor so Appeler & WhatsApp never duplicate the bottom dock */}
        <a
          href="#offres"
          className={`group md:hidden btn-sheen transform-gpu inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 text-sm font-semibold whitespace-nowrap border border-[#D4AF37]/55 shadow-lg transition-all duration-150 active:scale-[0.97] ${tokens.radiusButton}`}
          style={{
            backgroundColor: 'var(--brand-accent)',
            color: 'var(--brand-on-accent)',
            boxShadow:
              '0 12px 26px -8px rgb(var(--brand-accent-rgb) / 0.55), inset 0 1px 0 rgba(255,255,255,0.28)',
          }}
        >
          <span>{mobilePrimaryCtaLabel}</span>
          <ArrowRight
            className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </a>

        {/* Desktop (md+): Single bold primary WhatsApp CTA */}
        <a
          href={primaryWaHref}
          target="_blank"
          rel="noopener noreferrer"
          className={`group hidden md:inline-flex btn-sheen transform-gpu items-center justify-center gap-2 min-h-[48px] px-6 py-3 text-sm sm:text-base font-semibold whitespace-nowrap border border-[#D4AF37]/55 shadow-lg hover:-translate-y-0.5 transition-all duration-150 hover:opacity-95 active:scale-[0.97] ${tokens.radiusButton}`}
          style={{
            backgroundColor: 'var(--brand-accent)',
            color: 'var(--brand-on-accent)',
            boxShadow:
              '0 12px 28px -8px rgb(var(--brand-accent-rgb) / 0.55), inset 0 1px 0 rgba(255,255,255,0.28)',
          }}
        >
          <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{desktopPrimaryCtaLabel}</span>
        </a>

        {/* Secondary Anchor CTA (all screens) */}
        <a
          href={secondaryAnchorHref}
          className={`group inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 text-sm sm:text-base font-medium whitespace-nowrap text-white bg-white/[0.09] border border-white/25 backdrop-blur-sm hover:bg-white/[0.16] transition-all duration-150 active:scale-[0.97] ${tokens.radiusButton}`}
        >
          <span>{secondaryAnchorLabel}</span>
          <ArrowDown
            className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:translate-y-0.5"
            aria-hidden="true"
          />
        </a>
      </div>

      {/* 1-line fast response trust note (Item 16) */}
      <p
        className={`text-xs text-white/80 font-medium ${
          centered ? 'text-center' : ''
        }`}
      >
        {isEn
          ? `WhatsApp reply under 15 min · Showroom ${contact.neighborhood}, ${contact.city}`
          : `Réponse WhatsApp sous 15 min · Essai sur rendez-vous à ${contact.neighborhood}, ${contact.city}`}
      </p>
    </div>
  );

  const renderShowcasePhotoFrame = (secondarySrc?: string) => {
    const frameGradA = `${auraUid}-frame-a`;
    const frameGradB = `${auraUid}-frame-b`;
    const frameRingGrad = `${auraUid}-frame-ring`;
    const canToggleHandover = Boolean(images?.secondaryUrl) && !secondarySrc;
    const activeWaShowcaseHref = activeVehicle
      ? buildSectorInquiryUrl(
          contact.whatsapp,
          brand.shortName,
          activeVehicle.title,
          [activeVehicle.meta, activeVehicle.priceOrDelay],
          language
        )
      : primaryWaHref;

    return (
      <div key={`${categoryId}-${heroVariant}-showcase-aura`} className="hero-animate-5 group relative">
        {/* Decorative SVG aura elements behind the hero showcase image container */}
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 600 420"
          preserveAspectRatio="xMidYMid slice"
          className="aura-showcase-a z-0 pointer-events-none absolute -inset-8 sm:-inset-10 w-[calc(100%+4rem)] sm:w-[calc(100%+5rem)] h-[calc(100%+4rem)] sm:h-[calc(100%+5rem)] blur-2xl sm:blur-3xl transition-opacity duration-500 group-hover:opacity-95 transform-gpu"
        >
          <defs>
            <radialGradient id={frameGradA} cx="32%" cy="28%" r="58%">
              <stop offset="0%" stopColor="var(--metal-primary)" stopOpacity="0.46" />
              <stop offset="45%" stopColor="var(--brand-accent)" stopOpacity="0.3" />
              <stop offset="100%" stopColor="var(--brand-accent)" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={frameRingGrad} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--metal-primary)" stopOpacity="0.52" />
              <stop offset="50%" stopColor="var(--metal-secondary)" stopOpacity="0.36" />
              <stop offset="100%" stopColor="var(--brand-accent)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <ellipse cx="220" cy="145" rx="235" ry="155" fill={`url(#${frameGradA})`} />
          <ellipse
            cx="300"
            cy="210"
            rx="255"
            ry="170"
            fill="none"
            stroke={`url(#${frameRingGrad})`}
            strokeWidth="2.5"
          />
        </svg>

        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 600 420"
          preserveAspectRatio="xMidYMid slice"
          className="aura-showcase-b z-0 pointer-events-none absolute -inset-6 sm:-inset-8 w-[calc(100%+3rem)] sm:w-[calc(100%+4rem)] h-[calc(100%+3rem)] sm:h-[calc(100%+4rem)] blur-2xl sm:blur-3xl transition-opacity duration-500 group-hover:opacity-90 transform-gpu"
        >
          <defs>
            <radialGradient id={frameGradB} cx="74%" cy="72%" r="58%">
              <stop offset="0%" stopColor="var(--brand-secondary)" stopOpacity="0.48" />
              <stop offset="48%" stopColor="var(--metal-secondary)" stopOpacity="0.28" />
              <stop offset="100%" stopColor="var(--metal-secondary)" stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse cx="415" cy="285" rx="230" ry="155" fill={`url(#${frameGradB})`} />
          <circle cx="150" cy="315" r="115" fill={`url(#${frameGradB})`} opacity="0.65" />
          <ellipse
            cx="305"
            cy="215"
            rx="240"
            ry="160"
            fill="none"
            stroke={`url(#${frameRingGrad})`}
            strokeWidth="1.75"
            strokeOpacity="0.45"
          />
        </svg>

        <div
          aria-hidden="true"
          className="z-0 pointer-events-none absolute -inset-1.5 rounded-2xl blur-md opacity-55 transition-opacity duration-500 group-hover:opacity-85 transform-gpu"
          style={{
            background:
              'linear-gradient(135deg, rgb(var(--metal-rgb) / 0.36) 0%, rgb(var(--metal-secondary-rgb) / 0.24) 50%, rgb(var(--brand-accent-rgb) / 0.32) 100%)',
          }}
        />

        {/* Interactive flagship vehicle switcher bar above frame (Item 14) */}
        {showcaseVehicles.length > 1 && !secondarySrc && (
          <div className="relative z-20 mb-2.5 flex flex-wrap items-center justify-between gap-2">
            <div
              className="inline-flex items-center gap-1 p-1 rounded-xl bg-zinc-950/80 border border-white/15 backdrop-blur-md overflow-x-auto max-w-full"
              role="group"
              aria-label={isEn ? 'Featured showroom vehicles' : 'Modèles phares du showroom'}
            >
              {showcaseVehicles.map((vehicle, idx) => {
                const active = activeVehicleIdx === idx && !handoverView;
                const shortTitle = vehicle.title
                  .replace(' CrewMax 4x4', '')
                  .replace(' Autobiography / Vogue', '')
                  .replace('Toyota Land Cruiser ', '');
                return (
                  <button
                    key={vehicle.id}
                    type="button"
                    onClick={() => {
                      setActiveVehicleIdx(idx);
                      setHandoverView(false);
                    }}
                    aria-pressed={active}
                    className={`min-h-[38px] px-2.5 py-1 text-[11px] sm:text-xs font-semibold whitespace-nowrap rounded-lg transition-all duration-150 ${
                      active
                        ? 'text-white shadow-xs'
                        : 'text-zinc-300 hover:text-white hover:bg-white/10'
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
                    {shortTitle}
                  </button>
                );
              })}
            </div>

            {canToggleHandover && (
              <button
                type="button"
                onClick={() => setHandoverView((prev) => !prev)}
                aria-pressed={handoverView}
                className={`inline-flex items-center gap-1.5 min-h-[38px] px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap rounded-xl border backdrop-blur-md transition-all duration-150 ${
                  handoverView
                    ? 'border-[#D4AF37]/75 bg-[#D4AF37]/20 text-[#E8CC6E]'
                    : 'border-white/20 bg-zinc-950/80 text-zinc-200 hover:border-[#D4AF37]/50'
                }`}
              >
                <Eye className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{handoverView ? (isEn ? 'Vehicle view' : 'Vue véhicule') : isEn ? 'Handover' : 'Remise clés'}</span>
              </button>
            )}
          </div>
        )}

        {/* Refined metallic outer luxury frame */}
        <div
          className="relative z-10 p-[1.5px] rounded-2xl transform-gpu transition-transform duration-300 group-hover:-translate-y-0.5"
          style={{
            background:
              'linear-gradient(135deg, rgba(212,175,55,0.95) 0%, rgba(203,213,225,0.88) 26%, rgb(var(--brand-accent-rgb) / 0.82) 56%, rgba(203,213,225,0.7) 80%, rgba(212,175,55,0.9) 100%)',
            boxShadow:
              '0 26px 58px -14px rgba(0, 0, 0, 0.76), 0 0 44px -12px rgb(var(--metal-rgb) / 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.55)',
          }}
        >
          <div className="relative overflow-hidden rounded-[15px] bg-zinc-950 ring-1 ring-inset ring-white/20">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-5 top-0 z-20 h-[1.5px] bg-gradient-to-r from-transparent via-[#CBD5E1]/95 to-transparent opacity-85"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 bottom-0 z-20 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/75 to-transparent opacity-70"
            />
            {secondarySrc ? (
              <div className="grid grid-cols-2 gap-1 aspect-[16/10]">
                <SmartImage
                  src={heroPrimaryPhoto}
                  alt={`${activeVehicle?.title ?? brand.name} — ${contact.neighborhood}`}
                  categoryId={categoryId}
                  neighborhood={contact.neighborhood}
                  fill
                  priority
                  imgClassName={`${
                    reducedMotion ? '' : 'hero-ken-burns transition-transform duration-700 ease-out group-hover:scale-[1.04]'
                  } transform-gpu`}
                />
                <SmartImage
                  src={secondarySrc}
                  alt={`${brand.shortName} — ${contact.city}`}
                  categoryId={categoryId}
                  neighborhood={contact.neighborhood}
                  fill
                  imgClassName={`${
                    reducedMotion ? '' : 'transition-transform duration-700 ease-out group-hover:scale-[1.04]'
                  } transform-gpu`}
                />
              </div>
            ) : (
              <SmartImage
                src={heroPrimaryPhoto}
                alt={
                  handoverView
                    ? `${brand.name} — Remise des clés à ${contact.neighborhood}`
                    : `${activeVehicle?.title ?? brand.name} — ${contact.neighborhood}, ${contact.city}`
                }
                categoryId={categoryId}
                neighborhood={contact.neighborhood}
                aspectClass="aspect-[16/10]"
                priority
                imgClassName={`${
                  reducedMotion ? '' : 'hero-ken-burns transition-transform duration-700 ease-out group-hover:scale-[1.04]'
                } transform-gpu`}
              />
            )}

            <div
              className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/15 pointer-events-none"
              aria-hidden="true"
            />

            {/* Direct active model caption + 1-tap WhatsApp inquiry bar inside bottom edge */}
            {activeVehicle && !secondarySrc && (
              <div className="absolute inset-x-3 bottom-3 z-20 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-black/72 backdrop-blur-md border border-white/15 px-3 py-2 text-xs text-white">
                <div className="min-w-0">
                  <p className="font-display font-bold truncate">
                    {handoverView
                      ? isEn
                        ? 'Ratoma Showroom Key Handover'
                        : 'Remise des clés accompagnée — Ratoma'
                      : activeVehicle.title}
                  </p>
                  <p className="text-[11px] text-zinc-300 truncate tabular-nums">
                    {handoverView ? contact.address : activeVehicle.meta}
                  </p>
                </div>
                <a
                  href={activeWaShowcaseHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 min-h-[36px] px-2.5 rounded-lg text-[11px] font-semibold whitespace-nowrap shrink-0 transition-opacity hover:opacity-90"
                  style={{
                    backgroundColor: 'var(--brand-accent)',
                    color: 'var(--brand-on-accent)',
                  }}
                >
                  <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{isEn ? 'Inquire' : 'Devis WhatsApp'}</span>
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Clean showroom credential bar anchored cleanly below photo with zero overlap on mobile */}
        <div
          className="mt-3 sm:-mt-3 sm:mx-4 relative z-20 rounded-xl backdrop-blur-xl bg-zinc-950/92 border border-[#CBD5E1]/25 px-3.5 py-3 sm:px-4 text-white transition-colors duration-200 hover:border-[#D4AF37]/50"
          style={{
            boxShadow:
              '0 16px 34px -10px rgba(0,0,0,0.72), inset 0 1px 0 rgba(203,213,225,0.22)',
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <ShieldCheck
                className="w-3.5 h-3.5 shrink-0"
                style={{ color: '#D4AF37' }}
                aria-hidden="true"
              />
              <span>{brand.badgeText}</span>
            </span>
            <span
              className="text-[11px] font-semibold shrink-0 tabular-nums"
              style={{ color: '#E8CC6E' }}
            >
              {isEn ? `Est. ${brand.establishedYear}` : `Depuis ${brand.establishedYear}`} ·{' '}
              {contact.neighborhood}, {contact.city}
            </span>
          </div>
          <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#CBD5E1]">
            <span className="inline-flex items-center gap-1.5">
              <Clock
                className="w-3 h-3 shrink-0"
                style={{ color: 'var(--brand-accent)' }}
                aria-hidden="true"
              />
              <span className="tabular-nums">{contact.hours}</span>
            </span>
            <span
              className={`inline-flex items-center gap-1.5 shrink-0 text-[11px] font-semibold ${
                openStatus.isOpen ? 'text-emerald-300' : 'text-amber-200'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{openStatus.label}</span>
            </span>
          </div>
        </div>
      </div>
    );
  };

  /**
   * Overlapping frosted-glass Signature Credential & Metrics Card bridging the deep dark hero
   * into the clean light/dark content surface below.
   */
  const renderSignatureCredentialCard = () => (
    <div className="hero-animate-5 max-w-6xl mx-auto px-4 sm:px-6 -mt-8 sm:-mt-12 relative z-20 pb-4">
      <div
        className={`relative overflow-hidden backdrop-blur-xl shadow-xl border ${
          isDark
            ? 'bg-zinc-900/95 border-white/15 text-zinc-100'
            : 'bg-white/95 border-black/10 text-zinc-900'
        } ${tokens.radiusCard}`}
      >
        <div className="h-[1.5px] w-full luxe-hairline" aria-hidden="true" />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#D4AF37]/50 rounded-tl-[inherit]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#CBD5E1]/50 rounded-br-[inherit]"
        />
        {/* Top Credential Header Strip */}
        <div
          className={`px-4 sm:px-6 py-2.5 border-b ${dividerClass} flex flex-wrap items-center justify-between gap-2 text-xs`}
        >
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 min-w-0">
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <ShieldCheck
                className="w-4 h-4 shrink-0"
                style={{ color: '#D4AF37' }}
                aria-hidden="true"
              />
              <span>
                {isEn ? `Est. ${brand.establishedYear}` : `Depuis ${brand.establishedYear}`} ·{' '}
                {contact.neighborhood}, {contact.city}
              </span>
            </span>
            <span aria-hidden="true" className="opacity-35">
              ·
            </span>
            <span className={`tabular-nums ${mutedText}`}>{contact.hours}</span>
            <span aria-hidden="true" className="opacity-35">
              ·
            </span>
            <span
              className={`inline-flex items-center gap-1 text-[11px] font-semibold ${
                openStatus.isOpen
                  ? 'text-emerald-700 dark:text-emerald-300'
                  : 'text-amber-700 dark:text-amber-300'
              }`}
            >
              <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{openStatus.label}</span>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Direct Phone + 1-tap Copier button (Item 22) */}
            <div className="inline-flex items-center gap-1.5">
              <a
                href={phoneHref}
                className="inline-flex items-center gap-1 text-xs font-semibold tabular-nums hover:underline min-h-[44px] px-1.5"
                style={{ color: isDark ? '#ffffff' : 'var(--brand-primary)' }}
              >
                <Phone className="w-3.5 h-3.5 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                <span>{contact.phoneDisplay}</span>
              </a>
              <button
                type="button"
                onClick={handleCopyPhone}
                aria-label={isEn ? 'Copy phone number' : 'Copier le numéro de téléphone'}
                className={`inline-flex items-center gap-1 min-h-[36px] px-2.5 text-[11px] font-semibold border transition-all duration-150 active:scale-[0.97] ${tokens.radiusButton} ${
                  copiedPhone
                    ? 'border-emerald-500/50 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300'
                    : `${dividerClass} hover:border-[#D4AF37]/60`
                }`}
              >
                {copiedPhone ? (
                  <>
                    <Check className="w-3 h-3 shrink-0" aria-hidden="true" />
                    <span>{isEn ? 'Copied!' : 'Copié !'}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                    <span>{isEn ? 'Copy' : 'Copier'}</span>
                  </>
                )}
              </button>
            </div>

            {/* Save Contact (.vcf) visible on mobile & desktop (Item 23) */}
            <button
              type="button"
              onClick={handleSaveVCard}
              aria-label={
                isEn
                  ? `Save ${brand.shortName} contact (.vcf)`
                  : `Ajouter ${brand.shortName} aux contacts (.vcf)`
              }
              className="inline-flex items-center gap-1.5 text-xs font-semibold hover:underline min-h-[44px] px-2 rounded-lg transition-all duration-150 transform-gpu active:scale-[0.97]"
              style={{ color: isDark ? '#E8CC6E' : 'var(--brand-primary)' }}
            >
              {savedVcard ? (
                <>
                  <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{isEn ? 'Contact saved (.vcf)' : 'Fiche enregistrée (.vcf)'}</span>
                </>
              ) : (
                <>
                  <UserPlus className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{isEn ? 'Save Contact (.vcf)' : 'Ajouter aux contacts'}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* 3-Column Metrics Row */}
        <div className={`grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x ${dividerClass}`}>
          {signatureMetrics.map((metric, idx) => (
            <div key={metric.label} className="px-4 py-3 sm:px-6 sm:py-4 flex items-center gap-3.5">
              <span
                className={`w-10 h-10 flex items-center justify-center shrink-0 border border-[#CBD5E1]/45 dark:border-white/15 ${tokens.radiusInner}`}
                style={{
                  backgroundColor:
                    idx === 0
                      ? 'rgb(var(--brand-primary-rgb) / 0.12)'
                      : 'rgb(var(--brand-accent-rgb) / 0.14)',
                  color:
                    idx === 0
                      ? isDark
                        ? '#E8CC6E'
                        : 'var(--brand-primary)'
                      : '#D4AF37',
                }}
                aria-hidden="true"
              >
                {idx === 0 ? (
                  <Award className="w-5 h-5" />
                ) : idx === 1 ? (
                  <Clock className="w-5 h-5" />
                ) : (
                  <MapPin className="w-5 h-5" />
                )}
              </span>

              <div className="min-w-0 flex-1 space-y-0.5">
                <p
                  className="font-display text-lg sm:text-2xl font-bold tabular-nums leading-tight"
                  style={{ color: isDark ? '#ffffff' : 'var(--brand-primary)' }}
                >
                  <AnimatedStatValue value={metric.value} />
                </p>
                <p className={`text-xs leading-snug ${mutedText}`}>{metric.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const heroKey = `${categoryId}-${heroVariant}`;

  // Silhouette 2: full-banner with full-bleed atmospheric photograph + gradient scrim
  if (heroVariant === 'full-banner') {
    return (
      <section key={heroKey} id="top" className="scroll-mt-24 relative">
        <div className="relative overflow-hidden pt-8 pb-16 sm:pt-14 sm:pb-24 px-4 sm:px-6 bg-zinc-950">
          <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
            <SmartImage
              src={images?.heroUrl}
              alt={`${brand.name} — ${contact.neighborhood}`}
              categoryId={categoryId}
              neighborhood={contact.neighborhood}
              fill
              priority
              imgClassName={reducedMotion ? '' : 'hero-ken-burns'}
            />
          </div>

          <div className="absolute inset-0 bg-black/55 pointer-events-none" aria-hidden="true" />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse at center, rgb(7 11 18 / 0.78) 0%, rgb(var(--brand-primary-rgb) / 0.88) 100%)',
            }}
            aria-hidden="true"
          />

          <div className="relative max-w-4xl mx-auto text-center space-y-4 sm:space-y-5">
            <div className="flex justify-center">{renderHeroEyebrow(true)}</div>

            <h1
              className={`hero-animate-2 font-display text-white font-bold text-balance leading-[1.08] drop-shadow-sm ${tokens.headingTracking}`}
              style={{ fontSize: 'clamp(1.85rem, 4.2vw, 3.65rem)' }}
            >
              {renderHeadlineContent()}
            </h1>

            <p className="hero-animate-3 text-sm sm:text-lg text-white/90 max-w-2xl mx-auto leading-relaxed">
              {brand.description}
            </p>

            {renderHeroCtas(true)}
          </div>
        </div>

        {renderSignatureCredentialCard()}
      </section>
    );
  }

  // Silhouette 3: minimal-directory on deep brand atmospheric backdrop + split photography
  if (heroVariant === 'minimal-directory') {
    const quickTiles = [
      {
        title: isEn ? 'Message on WhatsApp' : 'Écrire sur WhatsApp',
        subtitle: isEn ? 'Fast response' : 'Réponse directe et devis',
        href: primaryWaHref,
        external: true,
        accent: true,
      },
      {
        title: isEn ? 'Call Office' : 'Appeler le standard',
        subtitle: contact.phoneDisplay,
        href: phoneHref,
        external: false,
        accent: false,
      },
      {
        title: isEn ? 'Our Vehicles' : 'Voir nos modèles',
        subtitle: `${services.length} pôles showroom`,
        href: secondaryAnchorHref,
        external: false,
        accent: false,
      },
      {
        title: isEn ? 'Find Us' : 'Itinéraire Conakry',
        subtitle: contact.neighborhood,
        href: contact.googleMapsUrl,
        external: true,
        accent: false,
      },
    ];

    return (
      <section key={heroKey} id="top" className="scroll-mt-24 relative">
        <div className="relative overflow-hidden pt-5 pb-14 sm:pt-12 sm:pb-22 px-4 sm:px-6 text-white">
          {renderDeepBrandBackdrop()}

          <div className="relative max-w-6xl mx-auto space-y-7">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
              <div className="lg:col-span-7 space-y-4">
                {renderHeroEyebrow()}
                <h1
                  className={`hero-animate-2 font-display text-white font-bold text-balance leading-[1.08] ${tokens.headingTracking}`}
                  style={{ fontSize: 'clamp(1.85rem, 3.8vw, 3.35rem)' }}
                >
                  {renderHeadlineContent()}
                </h1>
                <p className="hero-animate-3 text-sm sm:text-lg leading-relaxed max-w-2xl text-white/85">
                  {brand.description}
                </p>
                {renderHeroCtas(false)}
              </div>

              <div className="lg:col-span-5">{renderShowcasePhotoFrame(images?.secondaryUrl)}</div>
            </div>

            <div className="hero-animate-4 hidden md:grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {quickTiles.map((tile) => (
                <a
                  key={tile.title}
                  href={tile.href}
                  target={tile.external ? '_blank' : undefined}
                  rel={tile.external ? 'noopener noreferrer' : undefined}
                  className={`group transform-gpu flex flex-col justify-between min-h-[88px] p-4 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.97] border ${tokens.radiusCard} ${
                    tile.accent
                      ? 'btn-sheen border-[#D4AF37]/50 shadow-lg'
                      : 'bg-white/[0.07] border-white/15 hover:bg-white/[0.12] hover:border-[#D4AF37]/50 backdrop-blur-sm text-white'
                  }`}
                  style={
                    tile.accent
                      ? {
                          backgroundColor: 'var(--brand-accent)',
                          color: 'var(--brand-on-accent)',
                        }
                      : undefined
                  }
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold">{tile.title}</span>
                    <ArrowRight
                      className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </div>
                  <span
                    className={`text-xs mt-1.5 tabular-nums ${
                      tile.accent ? 'opacity-90' : 'text-white/75'
                    }`}
                  >
                    {tile.subtitle}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {renderSignatureCredentialCard()}
      </section>
    );
  }

  // Silhouette 4: showcase-grid on deep brand atmospheric backdrop + photo bento
  if (heroVariant === 'showcase-grid') {
    const featuredOffers = services.slice(0, 3);
    const tilePhotos = [
      images?.heroUrl,
      images?.gallery?.[1]?.url || images?.secondaryUrl,
      images?.gallery?.[2]?.url || images?.gallery?.[0]?.url || images?.secondaryUrl,
    ];

    return (
      <section key={heroKey} id="top" className="scroll-mt-24 relative">
        <div className="relative overflow-hidden pt-5 pb-14 sm:pt-12 sm:pb-22 px-4 sm:px-6 text-white">
          {renderDeepBrandBackdrop()}

          <div className="relative max-w-6xl mx-auto space-y-7 sm:space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-end">
              <div className="lg:col-span-7 space-y-3.5 sm:space-y-4">
                {renderHeroEyebrow()}
                <h1
                  className={`hero-animate-2 font-display text-white font-bold text-balance leading-[1.08] ${tokens.headingTracking}`}
                  style={{ fontSize: 'clamp(1.85rem, 4vw, 3.45rem)' }}
                >
                  {renderHeadlineContent()}
                </h1>
              </div>
              <div className="lg:col-span-5 space-y-3.5 sm:space-y-4">
                <p className="hero-animate-3 text-sm sm:text-base leading-relaxed text-white/85">
                  {brand.description}
                </p>
                {renderHeroCtas(false)}
              </div>
            </div>

            {/* Mobile immediate photo frame */}
            <div className="md:hidden">{renderShowcasePhotoFrame()}</div>

            {/* Desktop 3-card photo bento showcase */}
            <div key={`${heroKey}-bento-aura`} className="hero-animate-5 hidden md:block relative">
              <div className="relative z-10 grid md:grid-cols-12 gap-4">
                {featuredOffers.map((item, idx) => {
                  const isPrimaryTile = idx === 0;
                  const fallbackTilePhoto = tilePhotos[idx] || images?.secondaryUrl || images?.heroUrl;
                  const tileImage = isPrimaryTile
                    ? images?.heroUrl || item.imageUrl
                    : item.imageUrl && item.imageUrl !== images?.heroUrl
                    ? item.imageUrl
                    : fallbackTilePhoto;

                  return (
                    <a
                      key={item.title}
                      href={secondaryAnchorHref}
                      className={`group luxury-card-rim transform-gpu flex flex-col justify-between overflow-hidden border border-white/15 bg-white/[0.08] backdrop-blur-md text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.12] active:scale-[0.97] ${tokens.radiusCard} ${
                        isPrimaryTile ? 'md:col-span-6' : 'md:col-span-3'
                      }`}
                    >
                      <div className="relative">
                        <SmartImage
                          src={tileImage}
                          alt={item.title}
                          categoryId={categoryId}
                          neighborhood={contact.neighborhood}
                          aspectClass={isPrimaryTile ? 'aspect-[16/9]' : 'aspect-[16/10]'}
                          priority={isPrimaryTile}
                          imgClassName={`${
                            isPrimaryTile && !reducedMotion ? 'hero-ken-burns ' : ''
                          }transition-transform duration-500 ease-out group-hover:scale-[1.04]`}
                        />
                        <div
                          className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none"
                          aria-hidden="true"
                        />
                        <span className="absolute top-3 left-3 text-[11px] font-mono-tabular font-semibold px-2 py-0.5 rounded bg-black/60 text-[#E8CC6E] border border-[#CBD5E1]/30 backdrop-blur-xs">
                          0{idx + 1}
                        </span>
                      </div>

                      <div className="p-5 flex-1 flex flex-col justify-between">
                        <div className="space-y-2">
                          <span
                            className="text-xs font-semibold block"
                            style={{ color: 'var(--brand-accent)' }}
                          >
                            {item.tag}
                          </span>
                          <h2 className="font-display text-lg font-bold leading-snug text-white">
                            {item.title}
                          </h2>
                          <p className="text-xs sm:text-sm leading-relaxed text-white/80">
                            {item.description}
                          </p>
                        </div>
                        <div className="pt-3.5 mt-3.5 border-t border-white/15 flex items-center justify-between gap-2 text-xs font-semibold text-white/90">
                          <span className="tabular-nums">{item.priceOrNote}</span>
                          <ArrowRight
                            className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </div>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {renderSignatureCredentialCard()}
      </section>
    );
  }

  // Silhouette 1 (default): split-card cinematic deep brand-tinted hero + overlapping frosted credential card
  return (
    <section key={heroKey} id="top" className="scroll-mt-24 relative">
      <div className="relative overflow-hidden pt-4 pb-14 sm:pt-10 sm:pb-22 lg:pt-12 lg:pb-24 px-4 sm:px-6 text-white">
        {renderDeepBrandBackdrop()}

        <div className="relative max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-4">
              {renderHeroEyebrow()}

              <h1
                className={`hero-animate-2 font-display text-white font-bold text-balance leading-[1.06] ${tokens.headingTracking}`}
                style={{ fontSize: 'clamp(1.85rem, 3.6vw, 3.25rem)' }}
              >
                {renderHeadlineContent()}
              </h1>

              <p className="hero-animate-3 text-sm sm:text-base leading-relaxed max-w-2xl text-white/90">
                {brand.description}
              </p>

              {renderHeroCtas(false)}

              <ul className="hero-animate-5 hidden lg:grid grid-cols-2 gap-x-4 gap-y-2 pt-3 border-t border-white/15">
                {highlights.slice(0, 4).map((point) => (
                  <li key={point} className="flex items-start gap-2 text-xs sm:text-sm leading-snug text-white/90">
                    <CheckCircle2
                      className="w-4 h-4 shrink-0 mt-0.5"
                      style={{ color: 'var(--brand-accent)' }}
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6">{renderShowcasePhotoFrame()}</div>
          </div>
        </div>
      </div>

      {renderSignatureCredentialCard()}
    </section>
  );
}
