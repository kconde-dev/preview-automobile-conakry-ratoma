import { useEffect, useMemo, useState } from 'react';
import type { ResolvedClientConfig } from '../types/client';
import { usePrefersReducedMotion } from '../hooks/useRevealOnScroll';
import { getSectionSequence } from '../utils/themeEngine';

interface SectionIndicatorProps {
  config: ResolvedClientConfig;
  variant?: 'rail' | 'footer';
}

interface IndicatorTarget {
  id: string;
  label: string;
}

export function SectionIndicator({
  config,
  variant = 'rail',
}: SectionIndicatorProps) {
  const { sectionOrder, language, testimonials, faqs, images, palette } = config;
  const isEn = language === 'en';
  const isDark = palette.surfaceMode === 'dark';
  const reducedMotion = usePrefersReducedMotion();

  const sections = useMemo<IndicatorTarget[]>(() => {
    const items: IndicatorTarget[] = [
      { id: 'top', label: isEn ? 'Overview' : 'Accueil' },
    ];

    for (const key of getSectionSequence(sectionOrder)) {
      if (key === 'services') {
        items.push({ id: 'services', label: isEn ? 'Services' : 'Services' });
      } else if (key === 'proof') {
        items.push({ id: 'atouts', label: isEn ? 'Standards' : 'À Propos' });
        if (testimonials && testimonials.length > 0) {
          items.push({ id: 'temoignages', label: isEn ? 'Reviews' : 'Avis' });
        }
      } else if (key === 'sectorExtra') {
        items.push({ id: 'offres', label: isEn ? 'Solutions' : 'Offres' });
      }
    }

    if (images?.gallery && images.gallery.length > 0) {
      items.push({ id: 'galerie', label: isEn ? 'Gallery' : 'Galerie' });
    }
    if (faqs && faqs.length > 0) {
      items.push({ id: 'faq', label: 'FAQ' });
    }
    items.push({ id: 'contact', label: 'Contact' });

    return items;
  }, [sectionOrder, isEn, testimonials, images?.gallery, faqs]);

  const [activeId, setActiveId] = useState<string>('top');

  useEffect(() => {
    if (typeof window === 'undefined' || sections.length === 0) return;

    let rafId = 0;

    const syncActive = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      if (scrollY < 140) {
        setActiveId('top');
        return;
      }

      const nearBottom =
        window.innerHeight + scrollY >= document.documentElement.scrollHeight - 48;
      if (nearBottom) {
        const lastExisting = [...sections]
          .reverse()
          .find((item) => item.id !== 'top' && Boolean(document.getElementById(item.id)));
        if (lastExisting) {
          setActiveId(lastExisting.id);
          return;
        }
      }

      const thresholdY = Math.min(220, window.innerHeight * 0.32);
      let matchedId = 'top';
      let closestTop = -Infinity;

      for (const item of sections) {
        if (item.id === 'top') continue;
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= thresholdY && rect.top > closestTop) {
          closestTop = rect.top;
          matchedId = item.id;
        }
      }

      setActiveId(matchedId);
    };

    const scheduleSync = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(syncActive);
    };

    syncActive();
    window.addEventListener('scroll', scheduleSync, { passive: true });
    window.addEventListener('resize', scheduleSync, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleSync);
      window.removeEventListener('resize', scheduleSync);
    };
  }, [sections]);

  const scrollToSection = (id: string) => {
    const behavior: ScrollBehavior = reducedMotion ? 'auto' : 'smooth';
    if (id === 'top') {
      setActiveId('top');
      window.scrollTo({ top: 0, behavior });
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      setActiveId(id);
      target.scrollIntoView({ behavior, block: 'start' });
      if (window.history?.replaceState) {
        window.history.replaceState(null, '', `#${id}`);
      }
    }
  };

  const activeItem = sections.find((item) => item.id === activeId) ?? sections[0];

  if (variant === 'footer') {
    return (
      <nav
        aria-label={isEn ? 'Section navigation indicator' : 'Repères des sections'}
        className={`inline-flex flex-wrap items-center gap-2 px-3 py-1.5 rounded-full border backdrop-blur-sm ${
          isDark
            ? 'bg-white/[0.04] border-white/15'
            : 'bg-white/80 border-[var(--metal-secondary)]/55 shadow-xs'
        }`}
      >
        <span
          className="text-[11px] font-semibold uppercase tracking-wider px-1"
          style={{ color: 'var(--metal-primary)' }}
        >
          {activeItem?.label}
        </span>
        <span
          className="h-3 w-[1px] bg-current opacity-20"
          aria-hidden="true"
        />
        <div className="flex items-center gap-0.5">
          {sections.map((section) => {
            const isActive = activeId === section.id;
            return (
              <button
                key={section.id}
                type="button"
                onClick={() => scrollToSection(section.id)}
                title={section.label}
                aria-label={
                  isEn
                    ? `Jump to ${section.label}`
                    : `Aller à la section ${section.label}`
                }
                aria-current={isActive ? 'location' : undefined}
                className="group relative inline-flex items-center justify-center min-h-[36px] min-w-[24px] px-1 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--metal-primary)]/70"
              >
                <span
                  className={`relative flex items-center justify-center rounded-full transition-all duration-300 ${
                    isActive
                      ? 'w-6 h-2.5 shadow-[0_0_12px_rgba(212,175,55,0.65)] ring-1 ring-[#D4AF37]/65'
                      : 'w-2 h-2 bg-zinc-400/55 dark:bg-zinc-600 group-hover:scale-125 group-hover:bg-[#D4AF37]'
                  }`}
                  style={
                    isActive
                      ? {
                          background:
                            'linear-gradient(90deg, #D4AF37 0%, #E8CC6E 48%, #CBD5E1 100%)',
                        }
                      : undefined
                  }
                >
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none w-1 h-1 rotate-45 bg-white rounded-[0.5px] shadow-[0_0_3px_#fff]"
                    />
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    );
  }

  return (
    <nav
      aria-label={isEn ? 'Page sections progress' : 'Navigation par section'}
      className="hidden xl:flex fixed right-4 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-1 py-2.5 px-1.5 rounded-full border border-[var(--metal-secondary)]/55 dark:border-white/15 bg-white/85 dark:bg-zinc-950/80 backdrop-blur-md shadow-lg ring-1 ring-[rgb(var(--metal-rgb)/0.16)]"
    >
      <div
        className="pointer-events-none absolute inset-x-2 top-0 h-[1px] luxe-hairline opacity-80"
        aria-hidden="true"
      />
      {sections.map((section) => {
        const isActive = activeId === section.id;
        return (
          <button
            key={section.id}
            type="button"
            onClick={() => scrollToSection(section.id)}
            aria-label={
              isEn
                ? `Jump to ${section.label}`
                : `Aller à la section ${section.label}`
            }
            aria-current={isActive ? 'location' : undefined}
            className="group relative flex items-center justify-center w-7 h-7 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--metal-primary)]/70"
          >
            <span
              className={`pointer-events-none absolute right-full mr-3 px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap border shadow-md opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 transition-all duration-150 ${
                isDark
                  ? 'bg-zinc-900/95 text-zinc-100 border-[var(--metal-primary)]/45'
                  : 'bg-white/95 text-zinc-900 border-[var(--metal-secondary)]/70'
              }`}
            >
              {section.label}
            </span>

            <span className="relative flex items-center justify-center">
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isActive
                    ? 'w-2.5 h-5 ring-2 ring-[#D4AF37]/65 shadow-[0_0_14px_rgba(212,175,55,0.75)] scale-105'
                    : 'w-2 h-2 bg-zinc-400/60 dark:bg-zinc-500/70 group-hover:scale-125 group-hover:bg-[#D4AF37]'
                }`}
                style={
                  isActive
                    ? {
                        background:
                          'linear-gradient(180deg, #D4AF37 0%, #E8CC6E 48%, #CBD5E1 100%)',
                      }
                    : undefined
                }
              />
              {isActive && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute w-1 h-1 rotate-45 bg-white rounded-[0.5px] shadow-[0_0_4px_#fff]"
                />
              )}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
