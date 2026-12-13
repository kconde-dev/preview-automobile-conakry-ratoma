import { type MouseEvent, useEffect, useRef, useState } from 'react';
import {
  CalendarCheck,
  Check,
  Clock,
  MapPin,
  Menu,
  MessageCircle,
  Moon,
  Phone,
  Sun,
  UserPlus,
  X,
} from 'lucide-react';
import type { ResolvedClientConfig } from '../types/client';
import { getCategoryNavigation, type ThemeTokens } from '../utils/themeEngine';
import { getConakryOpenStatus } from '../utils/hoursStatus';
import { buildPhoneHref, buildWhatsAppUrl } from '../utils/whatsapp';
import { downloadVCard } from '../utils/vcard';

interface HeaderProps {
  config: ResolvedClientConfig;
  tokens: ThemeTokens;
  onToggleSurfaceMode?: () => void;
}

export function Header({ config, tokens, onToggleSurfaceMode }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [savedVcard, setSavedVcard] = useState(false);
  const [activeHref, setActiveHref] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [clockTick, setClockTick] = useState(() => Date.now());

  const drawerRef = useRef<HTMLDivElement | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const wasOpenRef = useRef(false);

  const { brand, categoryId, contact, headerVariant, language, palette } = config;
  const isDark = palette.surfaceMode === 'dark';

  const isEn = language === 'en';
  const navItems = getCategoryNavigation(config);

  useEffect(() => {
    setMobileMenuOpen(false);
    setActiveHref(null);
  }, [categoryId, headerVariant]);

  useEffect(() => {
    const interval = window.setInterval(() => setClockTick(Date.now()), 60_000);
    return () => window.clearInterval(interval);
  }, []);

  const openStatus = getConakryOpenStatus(contact.hours, language, new Date(clockTick));

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const sectionTargets = navItems
      .filter((item) => item.href.startsWith('#') && item.href.length > 1)
      .map((item) => ({
        href: item.href,
        id: item.href.slice(1),
      }));

    let rafId = 0;
    const syncScrollAndSection = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 40);

      if (sectionTargets.length === 0) return;

      if (scrollY < 160) {
        setActiveHref(null);
        return;
      }

      const nearBottom =
        window.innerHeight + scrollY >= document.documentElement.scrollHeight - 48;
      if (nearBottom) {
        const lastAvailable = [...sectionTargets]
          .reverse()
          .find((item) => Boolean(document.getElementById(item.id)));
        if (lastAvailable) {
          setActiveHref(lastAvailable.href);
          return;
        }
      }

      const headerOffset = 160;
      let currentActive: string | null = null;
      let currentTop = -Infinity;

      for (const target of sectionTargets) {
        const el = document.getElementById(target.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= headerOffset && rect.top > currentTop) {
          currentTop = rect.top;
          currentActive = target.href;
        }
      }

      setActiveHref(currentActive);
    };

    const scheduleSync = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(syncScrollAndSection);
    };

    syncScrollAndSection();
    window.addEventListener('scroll', scheduleSync, { passive: true });
    window.addEventListener('resize', scheduleSync, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleSync);
      window.removeEventListener('resize', scheduleSync);
    };
  }, [navItems]);

  // Accessible mobile drawer: Escape key, Tab focus trap, and focus restore
  useEffect(() => {
    if (mobileMenuOpen) {
      wasOpenRef.current = true;
      const drawerEl = drawerRef.current;
      const focusableSelector =
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

      const timer = window.setTimeout(() => {
        const firstFocusable = drawerEl?.querySelector<HTMLElement>(focusableSelector);
        firstFocusable?.focus();
      }, 20);

      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') {
          event.preventDefault();
          setMobileMenuOpen(false);
          return;
        }
        if (event.key === 'Tab' && drawerEl) {
          const focusables = Array.from(
            drawerEl.querySelectorAll<HTMLElement>(focusableSelector)
          );
          if (focusables.length === 0) return;
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
          }
        }
      };

      window.addEventListener('keydown', handleKeyDown);
      return () => {
        window.clearTimeout(timer);
        window.removeEventListener('keydown', handleKeyDown);
      };
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      menuButtonRef.current?.focus();
    }
  }, [mobileMenuOpen]);

  const primaryWaHref = buildWhatsAppUrl(
    contact.whatsapp,
    isEn
      ? `Hello ${brand.name}, I found your website and would like to get in touch.`
      : `Bonjour ${brand.name}, je vous contacte depuis votre site vitrine à Conakry.`
  );

  const ctaLabel = isEn ? 'WhatsApp' : 'Écrire sur WhatsApp';
  const monogram = brand.shortName
    .split(' ')
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase();

  const closeMenu = () => setMobileMenuOpen(false);

  const handleSaveContact = () => {
    downloadVCard(config);
    setSavedVcard(true);
    window.setTimeout(() => setSavedVcard(false), 2200);
  };

  const handleAnchorClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    closeMenu();
    if (!href.startsWith('#')) {
      return;
    }

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior: ScrollBehavior = reducedMotion ? 'auto' : 'smooth';
    const targetId = href.slice(1);

    if (targetId === 'top') {
      event.preventDefault();
      setActiveHref(null);
      window.scrollTo({ top: 0, behavior });
      return;
    }

    const target =
      document.getElementById(targetId) ??
      (targetId === 'simulateur' ? document.getElementById('offres') : null);
    if (target) {
      event.preventDefault();
      if (navItems.some((item) => item.href === href)) {
        setActiveHref(href);
      }
      target.scrollIntoView({ behavior, block: 'start' });
      if (window.history?.replaceState) {
        window.history.replaceState(null, '', href);
      }
    }
  };

  const renderBrandLockup = () => (
    <a
      href="#top"
      onClick={(e) => handleAnchorClick(e, '#top')}
      className="flex items-center gap-2.5 whitespace-nowrap shrink-0 min-w-0 max-w-[66vw] sm:max-w-none transition-transform duration-150 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]/70 rounded-lg"
    >
      <span
        className="relative inline-flex items-center justify-center w-9 h-9 shrink-0"
        aria-hidden="true"
      >
        <svg viewBox="0 0 40 40" className="w-9 h-9 drop-shadow-sm">
          <defs>
            <linearGradient id="ac-crest-bg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1B212C" />
              <stop offset="100%" stopColor="#090C12" />
            </linearGradient>
            <linearGradient id="ac-crest-metal" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E8CC6E" />
              <stop offset="50%" stopColor="#D4AF37" />
              <stop offset="100%" stopColor="#CBD5E1" />
            </linearGradient>
          </defs>
          <path
            d="M20 2.5L34 7.5V19.5C34 28.1 27.9 34.4 20 37.5C12.1 34.4 6 28.1 6 19.5V7.5L20 2.5Z"
            fill="url(#ac-crest-bg)"
            stroke="url(#ac-crest-metal)"
            strokeWidth="1.6"
          />
          <path
            d="M11 11.5L20 8L29 11.5"
            fill="none"
            stroke="#DC2626"
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity="0.95"
          />
          <circle
            cx="20"
            cy="21"
            r="9.2"
            fill="none"
            stroke="rgba(203,213,225,0.28)"
            strokeWidth="0.9"
          />
          <text
            x="20"
            y="24.2"
            textAnchor="middle"
            fill="#F8FAFC"
            fontSize="10.5"
            fontWeight="700"
            letterSpacing="0.8"
            fontFamily="Archivo, system-ui, sans-serif"
          >
            {monogram}
          </text>
        </svg>
      </span>
      <span className="flex flex-col min-w-0 leading-none">
        <span className="font-display text-sm sm:text-base lg:text-lg font-bold truncate text-zinc-900 dark:text-zinc-50">
          {brand.shortName}
        </span>
        <span className="text-[10px] font-semibold tracking-wider uppercase text-zinc-500 dark:text-zinc-400 mt-0.5 truncate">
          {contact.neighborhood} · {contact.city}
        </span>
      </span>
    </a>
  );

  const renderDesktopNav = (compact = false) => (
    <nav
      className={`hidden md:flex items-center ${compact ? 'gap-2 lg:gap-3' : 'gap-2 lg:gap-4'} min-w-0`}
      aria-label={isEn ? 'Main navigation' : 'Navigation principale'}
    >
      {navItems.map((item) => {
        const isActive = activeHref === item.href;
        return (
          <a
            key={`${item.href}-${item.label}`}
            href={item.href}
            onClick={(e) => handleAnchorClick(e, item.href)}
            aria-current={isActive ? 'location' : undefined}
            className={`relative inline-flex items-center min-h-[44px] px-2.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]/60 rounded-md after:absolute after:inset-x-2.5 after:bottom-2 after:h-[2px] after:origin-left after:bg-gradient-to-r after:from-[var(--metal-primary)] after:to-[var(--brand-accent)] after:transition-transform after:duration-200 ${
              isActive
                ? 'text-zinc-950 dark:text-white font-semibold after:scale-x-100'
                : 'text-zinc-600 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white after:scale-x-0 hover:after:scale-x-100'
            }`}
          >
            {item.label}
          </a>
        );
      })}
    </nav>
  );

  const renderDesktopCallLink = () => (
    <a
      href={buildPhoneHref(contact.phoneDisplay)}
      className="hidden lg:inline-flex items-center gap-1.5 min-h-[44px] px-2.5 text-xs font-semibold tabular-nums whitespace-nowrap shrink-0 text-zinc-700 dark:text-zinc-200 hover:text-zinc-950 dark:hover:text-white rounded-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]/60"
      title={isEn ? `Call ${contact.phoneDisplay}` : `Appeler le ${contact.phoneDisplay}`}
    >
      <Phone className="w-3.5 h-3.5 shrink-0 text-[#D4AF37]" aria-hidden="true" />
      <span>{contact.phoneDisplay}</span>
    </a>
  );

  const renderSurfaceToggle = () =>
    onToggleSurfaceMode ? (
      <button
        type="button"
        onClick={onToggleSurfaceMode}
        aria-label={
          isDark
            ? isEn
              ? 'Switch to light mode'
              : 'Passer en mode clair'
            : isEn
              ? 'Switch to dark mode'
              : 'Passer en mode sombre'
        }
        title={isDark ? (isEn ? 'Light mode' : 'Mode clair') : isEn ? 'Dark mode' : 'Mode sombre'}
        className={`transform-gpu inline-flex items-center justify-center min-h-[44px] min-w-[44px] border border-[#CBD5E1]/65 dark:border-white/15 text-zinc-700 dark:text-zinc-200 transition-all duration-150 hover:border-[#D4AF37]/65 hover:bg-black/5 dark:hover:bg-white/5 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]/60 ${tokens.radiusButton}`}
      >
        {isDark ? (
          <Sun className="w-4 h-4 text-[#E8CC6E]" aria-hidden="true" />
        ) : (
          <Moon className="w-4 h-4 text-zinc-700" aria-hidden="true" />
        )}
      </button>
    ) : null;

  const renderPrimaryCta = () => (
    <a
      href={primaryWaHref}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn-sheen transform-gpu hidden md:inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 text-sm font-semibold whitespace-nowrap shrink-0 border border-white/20 shadow-sm transition-all duration-200 hover:opacity-95 hover:-translate-y-0.5 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--metal-primary)]/50 focus-visible:ring-offset-2 ${tokens.radiusButton}`}
      style={{
        backgroundColor: isDark ? 'var(--brand-accent)' : 'var(--brand-primary)',
        color: isDark ? 'var(--brand-on-accent)' : 'var(--brand-on-primary)',
      }}
    >
      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
      <span>{ctaLabel}</span>
    </a>
  );

  const renderMobileMenuButton = () => (
    <button
      ref={menuButtonRef}
      type="button"
      onClick={() => setMobileMenuOpen((prev) => !prev)}
      aria-expanded={mobileMenuOpen}
      aria-controls="mobile-navigation-drawer"
      aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
      className={`transform-gpu md:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] border border-[#CBD5E1]/65 dark:border-white/15 text-current transition-all duration-150 hover:border-[#D4AF37]/55 hover:bg-black/5 dark:hover:bg-white/5 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]/60 ${tokens.radiusButton}`}
    >
      {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
    </button>
  );

  const renderMobileDrawer = () =>
    mobileMenuOpen && (
      <div
        id="mobile-navigation-drawer"
        ref={drawerRef}
        role="region"
        aria-label={isEn ? 'Mobile Showroom Menu' : 'Menu Showroom Mobile'}
        className="animate-state-swap md:hidden relative border-t border-black/10 dark:border-white/10 bg-white/98 dark:bg-zinc-950/98 backdrop-blur-md px-4 py-4 space-y-3.5 shadow-xl"
      >
        <div className="absolute inset-x-0 top-0 h-[1px] luxe-hairline opacity-80" aria-hidden="true" />

        {/* Ratoma Showroom label + live Conakry open/closed status */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-black/10 dark:border-white/10 text-xs">
          <span className="inline-flex items-center gap-1.5 font-semibold text-zinc-900 dark:text-zinc-100">
            <MapPin className="w-3.5 h-3.5 shrink-0 text-[#D4AF37]" aria-hidden="true" />
            <span>
              Showroom {contact.neighborhood}, {contact.city}
            </span>
          </span>
          <span
            className={`inline-flex items-center gap-1 font-semibold tabular-nums ${
              openStatus.isOpen
                ? 'text-emerald-700 dark:text-emerald-300'
                : 'text-amber-700 dark:text-amber-300'
            }`}
          >
            <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{openStatus.label}</span>
          </span>
        </div>

        <nav className="flex flex-col gap-1" aria-label="Navigation mobile">
          {navItems.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={`${item.href}-${item.label}`}
                href={item.href}
                onClick={(e) => handleAnchorClick(e, item.href)}
                aria-current={isActive ? 'location' : undefined}
                className={`transform-gpu flex items-center justify-between min-h-[44px] px-3.5 text-base font-medium border transition-all duration-150 active:scale-[0.97] rounded-md ${
                  isActive
                    ? 'border-[#D4AF37]/55 bg-[#D4AF37]/10 text-zinc-950 dark:text-white font-semibold'
                    : 'border-transparent text-zinc-900 dark:text-zinc-100 hover:border-[#CBD5E1]/50 dark:hover:border-white/15 hover:bg-black/[0.03] dark:hover:bg-white/[0.04]'
                }`}
              >
                <span>{item.label}</span>
                <span className="text-xs text-zinc-400" aria-hidden="true">
                  →
                </span>
              </a>
            );
          })}
        </nav>

        {/* Quick jump to Test-Drive Simulator */}
        <a
          href="#simulateur"
          onClick={(e) => handleAnchorClick(e, '#simulateur')}
          className={`btn-sheen transform-gpu w-full inline-flex items-center justify-center gap-2 min-h-[46px] px-4 py-2.5 text-sm font-semibold border border-white/20 transition-all duration-150 active:scale-[0.97] ${tokens.radiusButton}`}
          style={{
            backgroundColor: isDark ? 'var(--brand-accent)' : 'var(--brand-primary)',
            color: isDark ? 'var(--brand-on-accent)' : 'var(--brand-on-primary)',
          }}
        >
          <CalendarCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{isEn ? 'Book Test-Drive in Ratoma' : 'Prendre RDV Test-Drive'}</span>
        </a>

        <div className="pt-2 border-t border-black/10 dark:border-white/10 grid grid-cols-2 gap-2">
          <a
            href={buildPhoneHref(contact.phoneDisplay)}
            className={`transform-gpu inline-flex items-center justify-center gap-2 min-h-[44px] px-3 text-xs font-semibold border border-[#CBD5E1]/60 dark:border-white/15 text-zinc-900 dark:text-zinc-100 hover:border-[#D4AF37]/55 active:scale-[0.97] transition-all duration-150 ${tokens.radiusButton}`}
          >
            <Phone className="w-4 h-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
            <span className="tabular-nums truncate">{contact.phoneDisplay}</span>
          </a>
          <button
            type="button"
            onClick={handleSaveContact}
            className={`transform-gpu inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 text-xs font-semibold border border-[#CBD5E1]/60 dark:border-white/15 text-zinc-900 dark:text-zinc-100 hover:border-[#D4AF37]/55 hover:bg-black/5 dark:hover:bg-white/5 active:scale-[0.97] transition-all duration-150 ${tokens.radiusButton}`}
          >
            {savedVcard ? (
              <>
                <Check className="w-4 h-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                <span>{isEn ? 'Saved' : 'Enregistré'}</span>
              </>
            ) : (
              <>
                <UserPlus className="w-4 h-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                <span>{isEn ? 'Save Contact' : 'Fiche (.vcf)'}</span>
              </>
            )}
          </button>
        </div>

        <p className="text-[11px] text-center text-zinc-500 dark:text-zinc-400 tabular-nums">
          {contact.hours} · {contact.address}
        </p>
      </div>
    );

  const stickyShellClass = isScrolled
    ? 'bg-white/95 dark:bg-zinc-950/95 backdrop-blur-xl shadow-md border-b border-black/12 dark:border-white/12'
    : 'bg-white/90 dark:bg-zinc-950/90 backdrop-blur-md border-b border-black/10 dark:border-white/10';
  const rowHeightClass = isScrolled ? 'h-14' : 'h-14 sm:h-16';

  // Variant 4: top-utility-strip (utility bar desktop/tablet only; mobile header stays compact)
  if (headerVariant === 'top-utility-strip') {
    return (
      <>
        <div
          className="hidden sm:block text-xs py-2 px-4 border-b border-[#D4AF37]/30"
          style={{
            backgroundColor: 'var(--brand-primary)',
            color: 'var(--brand-on-primary)',
          }}
        >
          <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
            <div className="flex items-center gap-4 min-w-0">
              <span className="inline-flex items-center gap-1.5 truncate">
                <MapPin className="w-3.5 h-3.5 shrink-0 text-[#E8CC6E]" aria-hidden="true" />
                <span>
                  {contact.neighborhood}, {contact.city}
                </span>
              </span>
              <span aria-hidden="true" className="opacity-50">
                ·
              </span>
              <span className="inline-flex items-center gap-1.5 truncate">
                <Clock className="w-3.5 h-3.5 shrink-0 text-[#E8CC6E]" aria-hidden="true" />
                <span>{contact.hours}</span>
              </span>
            </div>
            <a
              href={buildPhoneHref(contact.phoneDisplay)}
              className="inline-flex items-center gap-1.5 font-medium tabular-nums whitespace-nowrap shrink-0 hover:underline"
            >
              <Phone className="w-3.5 h-3.5 shrink-0 text-[#E8CC6E]" aria-hidden="true" />
              <span>{contact.phoneDisplay}</span>
            </a>
          </div>
        </div>
        <header className={`sticky top-0 z-30 transition-all duration-200 ${stickyShellClass}`}>
          <div
            className={`max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-3 sm:gap-5 transition-all duration-200 ${rowHeightClass}`}
          >
            {renderBrandLockup()}
            {renderDesktopNav()}
            <div className="flex items-center gap-2 shrink-0">
              {renderDesktopCallLink()}
              {renderSurfaceToggle()}
              {renderPrimaryCta()}
              {renderMobileMenuButton()}
            </div>
          </div>
          <div className="h-[1px] w-full luxe-hairline opacity-70" aria-hidden="true" />
          {renderMobileDrawer()}
        </header>
      </>
    );
  }

  // Variant 3: floating-pill
  if (headerVariant === 'floating-pill') {
    return (
      <header className="sticky top-0 z-30 pt-2.5 sm:pt-3 px-3 sm:px-6 pointer-events-none">
        <div
          className={`max-w-6xl mx-auto pointer-events-auto rounded-full backdrop-blur-xl transition-all duration-200 border border-[#D4AF37]/35 ring-1 ring-[#CBD5E1]/35 dark:ring-white/10 px-3.5 sm:px-6 h-14 flex items-center justify-between gap-3 sm:gap-5 ${
            isScrolled
              ? 'bg-white/95 dark:bg-zinc-900/95 shadow-md'
              : 'bg-white/90 dark:bg-zinc-900/90 shadow-sm'
          }`}
        >
          {renderBrandLockup()}
          {renderDesktopNav(true)}
          <div className="flex items-center gap-2 shrink-0">
            {renderDesktopCallLink()}
            {renderSurfaceToggle()}
            <a
              href={primaryWaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sheen transform-gpu hidden md:inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-1.5 rounded-full border border-white/20 text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-150 hover:opacity-95 active:scale-[0.97]"
              style={{
                backgroundColor: isDark ? 'var(--brand-accent)' : 'var(--brand-primary)',
                color: isDark ? 'var(--brand-on-accent)' : 'var(--brand-on-primary)',
              }}
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{ctaLabel}</span>
            </a>
            {renderMobileMenuButton()}
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="max-w-5xl mx-auto mt-2 rounded-2xl overflow-hidden shadow-lg pointer-events-auto border border-[#D4AF37]/30 dark:border-white/15">
            {renderMobileDrawer()}
          </div>
        )}
      </header>
    );
  }

  // Variant 2: centered-crest
  if (headerVariant === 'centered-crest') {
    return (
      <header className={`sticky top-0 z-30 transition-all duration-200 ${stickyShellClass}`}>
        <div
          className={`max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr] gap-3 sm:gap-5 transition-all duration-200 ${rowHeightClass}`}
        >
          {renderDesktopNav(true)}

          <div className="md:flex md:justify-center min-w-0">{renderBrandLockup()}</div>

          <div className="flex items-center justify-end gap-2 shrink-0">
            {renderDesktopCallLink()}
            {renderSurfaceToggle()}
            {renderPrimaryCta()}
            {renderMobileMenuButton()}
          </div>
        </div>
        <div className="h-[1px] w-full luxe-hairline opacity-70" aria-hidden="true" />
        {renderMobileDrawer()}
      </header>
    );
  }

  // Variant 1 (default): clean-bar
  return (
    <header className={`sticky top-0 z-30 transition-all duration-200 ${stickyShellClass}`}>
      <div
        className={`max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-3 sm:gap-5 transition-all duration-200 ${rowHeightClass}`}
      >
        {renderBrandLockup()}

        {renderDesktopNav()}

        <div className="flex items-center gap-2 shrink-0">
          {renderDesktopCallLink()}
          {renderSurfaceToggle()}
          {renderPrimaryCta()}
          {renderMobileMenuButton()}
        </div>
      </div>
      <div className="h-[1px] w-full luxe-hairline opacity-70" aria-hidden="true" />
      {renderMobileDrawer()}
    </header>
  );
}
