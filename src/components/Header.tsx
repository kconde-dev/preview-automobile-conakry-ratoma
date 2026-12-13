import { type MouseEvent, useEffect, useState } from 'react';
import {
  Check,
  Clock,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  SlidersHorizontal,
  UserPlus,
  X,
} from 'lucide-react';
import type { ResolvedClientConfig } from '../types/client';
import { getCategoryNavigation, type ThemeTokens } from '../utils/themeEngine';
import { buildPhoneHref, buildWhatsAppUrl } from '../utils/whatsapp';
import { downloadVCard } from '../utils/vcard';

interface HeaderProps {
  config: ResolvedClientConfig;
  tokens: ThemeTokens;
  onOpenTester?: () => void;
}

export function Header({ config, tokens, onOpenTester }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [savedVcard, setSavedVcard] = useState(false);
  const [activeHref, setActiveHref] = useState<string | null>(null);
  const { brand, categoryId, contact, headerVariant, language, isLiveClient } = config;

  const isEn = language === 'en';
  const navItems = getCategoryNavigation(config);

  useEffect(() => {
    setMobileMenuOpen(false);
    setActiveHref(null);
  }, [categoryId, headerVariant]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const sectionTargets = navItems
      .filter((item) => item.href.startsWith('#') && item.href.length > 1)
      .map((item) => ({
        href: item.href,
        id: item.href.slice(1),
      }));

    if (sectionTargets.length === 0) return;

    let rafId = 0;
    const syncActiveSection = () => {
      rafId = 0;
      const scrollY = window.scrollY;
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

      const headerOffset = 152;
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
      rafId = window.requestAnimationFrame(syncActiveSection);
    };

    syncActiveSection();
    window.addEventListener('scroll', scheduleSync, { passive: true });
    window.addEventListener('resize', scheduleSync, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleSync);
      window.removeEventListener('resize', scheduleSync);
    };
  }, [navItems]);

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

    const target = document.getElementById(targetId);
    if (target) {
      event.preventDefault();
      setActiveHref(href);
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
      className="flex items-center gap-2.5 whitespace-nowrap shrink-0 min-w-0 max-w-[54vw] sm:max-w-none transition-transform duration-150 active:scale-[0.97]"
    >
      <span
        className={`inline-flex items-center justify-center w-8 h-8 text-xs font-bold tracking-wider shrink-0 ring-1 ring-[var(--metal-primary)]/55 shadow-xs ${tokens.radiusInner}`}
        style={{
          backgroundColor: 'var(--brand-primary)',
          color: 'var(--brand-on-primary)',
        }}
        aria-hidden="true"
      >
        {monogram}
      </span>
      <span className="font-display text-base sm:text-xl font-bold truncate text-zinc-900 dark:text-zinc-50">
        {brand.shortName}
      </span>
    </a>
  );

  const renderDesktopNav = (compact = false) => (
    <nav
      className={`hidden md:flex items-center ${compact ? 'gap-4 lg:gap-5' : 'gap-4 lg:gap-6'} min-w-0`}
      aria-label="Navigation principale"
    >
      {navItems.map((item) => {
        const isActive = activeHref === item.href;
        return (
          <a
            key={`${item.href}-${item.label}`}
            href={item.href}
            onClick={(e) => handleAnchorClick(e, item.href)}
            className={`relative inline-flex items-center min-h-[44px] text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 active:scale-[0.97] after:absolute after:inset-x-0 after:bottom-2 after:h-[1.5px] after:origin-left after:bg-gradient-to-r after:from-[var(--metal-primary)] after:to-[var(--metal-secondary)] after:transition-transform after:duration-200 ${
              isActive
                ? 'text-zinc-950 dark:text-white after:scale-x-100'
                : 'text-zinc-600 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white after:scale-x-0 hover:after:scale-x-100'
            }`}
          >
            {item.label}
          </a>
        );
      })}
    </nav>
  );

  const renderTesterButton = () =>
    !isLiveClient && onOpenTester ? (
      <button
        type="button"
        onClick={onOpenTester}
        aria-label="Tester les 15 Catégories"
        title="Tester les 15 Catégories"
        className={`transform-gpu inline-flex items-center justify-center gap-1.5 min-h-[44px] min-w-[44px] px-2.5 sm:px-3 border border-[var(--metal-secondary)]/70 dark:border-white/20 bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 text-xs font-semibold whitespace-nowrap shrink-0 transition-all duration-150 hover:border-[var(--metal-primary)]/75 hover:opacity-95 active:scale-[0.97] ${tokens.radiusButton}`}
      >
        <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span className="md:hidden tabular-nums">15</span>
        <span className="hidden md:inline tabular-nums">15 Catégories</span>
      </button>
    ) : null;

  const renderPrimaryCta = () => (
    <a
      href={primaryWaHref}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn-sheen transform-gpu hidden md:inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 text-sm font-semibold whitespace-nowrap shrink-0 border border-[var(--metal-primary)]/45 shadow-sm transition-all duration-200 hover:opacity-95 hover:-translate-y-0.5 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--metal-primary)]/50 focus-visible:ring-offset-2 ${tokens.radiusButton}`}
      style={{
        backgroundColor: 'var(--brand-primary)',
        color: 'var(--brand-on-primary)',
      }}
    >
      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
      <span>{ctaLabel}</span>
    </a>
  );

  const renderMobileMenuButton = () => (
    <button
      type="button"
      onClick={() => setMobileMenuOpen((prev) => !prev)}
      aria-expanded={mobileMenuOpen}
      aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
      className={`transform-gpu md:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] border border-[#CBD5E1]/65 dark:border-white/15 text-current transition-all duration-150 hover:border-[#D4AF37]/55 hover:bg-black/5 dark:hover:bg-white/5 active:scale-[0.97] ${tokens.radiusButton}`}
    >
      {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
    </button>
  );

  const renderMobileDrawer = () =>
    mobileMenuOpen && (
      <div className="animate-state-swap md:hidden relative border-t border-black/10 dark:border-white/10 bg-white/98 dark:bg-zinc-950/98 backdrop-blur-md px-4 py-4 space-y-3">
        <div className="absolute inset-x-0 top-0 h-[1px] luxe-hairline opacity-80" aria-hidden="true" />
        <nav className="flex flex-col gap-1" aria-label="Navigation mobile">
          {navItems.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={`${item.href}-${item.label}`}
                href={item.href}
                onClick={(e) => handleAnchorClick(e, item.href)}
                className={`transform-gpu flex items-center justify-between min-h-[44px] px-3.5 text-base font-medium border transition-all duration-150 active:scale-[0.97] rounded-md ${
                  isActive
                    ? 'border-[#D4AF37]/55 bg-[#D4AF37]/10 text-zinc-950 dark:text-white'
                    : 'border-transparent text-zinc-900 dark:text-zinc-100 hover:border-[#CBD5E1]/50 dark:hover:border-white/15 hover:bg-black/[0.03] dark:hover:bg-white/[0.04]'
                }`}
              >
                <span>{item.label}</span>
                <span
                  className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#CBD5E1] opacity-80"
                  aria-hidden="true"
                />
              </a>
            );
          })}
        </nav>
        <div className="pt-2.5 border-t border-black/10 dark:border-white/10 grid grid-cols-2 gap-2">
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
      </div>
    );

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
        <header className="sticky top-0 z-30 backdrop-blur-md bg-white/95 dark:bg-zinc-950/95 border-b border-black/10 dark:border-white/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-4 sm:gap-6">
            {renderBrandLockup()}
            {renderDesktopNav()}
            <div className="flex items-center gap-2 shrink-0">
              {renderTesterButton()}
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
        <div className="max-w-5xl mx-auto pointer-events-auto rounded-full backdrop-blur-md bg-white/92 dark:bg-zinc-900/92 border border-[#D4AF37]/35 ring-1 ring-[#CBD5E1]/35 dark:ring-white/10 shadow-sm px-3.5 sm:px-6 h-14 flex items-center justify-between gap-3 sm:gap-5">
          {renderBrandLockup()}
          {renderDesktopNav(true)}
          <div className="flex items-center gap-2 shrink-0">
            {renderTesterButton()}
            <a
              href={primaryWaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sheen transform-gpu hidden md:inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-1.5 rounded-full border border-[#D4AF37]/45 text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-150 hover:opacity-95 active:scale-[0.97]"
              style={{
                backgroundColor: 'var(--brand-primary)',
                color: 'var(--brand-on-primary)',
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
      <header className="sticky top-0 z-30 backdrop-blur-md bg-white/95 dark:bg-zinc-950/95 border-b border-black/10 dark:border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr] gap-4 sm:gap-6">
          {renderDesktopNav(true)}

          <div className="md:flex md:justify-center min-w-0">{renderBrandLockup()}</div>

          <div className="flex items-center justify-end gap-2 shrink-0">
            {renderTesterButton()}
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
    <header className="sticky top-0 z-30 backdrop-blur-md bg-white/95 dark:bg-zinc-950/95 border-b border-black/10 dark:border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-4 sm:gap-6">
        {renderBrandLockup()}

        {renderDesktopNav()}

        <div className="flex items-center gap-2 shrink-0">
          {renderTesterButton()}
          {renderPrimaryCta()}
          {renderMobileMenuButton()}
        </div>
      </div>
      <div className="h-[1px] w-full luxe-hairline opacity-70" aria-hidden="true" />
      {renderMobileDrawer()}
    </header>
  );
}
