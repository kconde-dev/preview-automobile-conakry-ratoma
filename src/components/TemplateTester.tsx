import { useEffect, useState } from 'react';
import { Check, Copy, Moon, RotateCcw, SlidersHorizontal, Sun, X } from 'lucide-react';
import type {
  AccentStyle,
  CardVariant,
  CategoryId,
  HeaderVariant,
  HeroVariant,
  ResolvedClientConfig,
  SectionOrder,
  SurfaceMode,
  ThemeStyle,
} from '../types/client';
import { CATEGORY_LIST } from '../data/samplePresets';
import {
  ALL_ACCENT_STYLES,
  ALL_CARD_VARIANTS,
  ALL_HEADER_VARIANTS,
  ALL_HERO_VARIANTS,
  ALL_SECTION_ORDERS,
  ALL_THEME_STYLES,
} from '../utils/themeEngine';

interface TemplateTesterProps {
  config: ResolvedClientConfig;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelectCategory: (categoryId: CategoryId) => void;
  onUpdateLayout: (patch: {
    themeStyle?: ThemeStyle;
    heroVariant?: HeroVariant;
    headerVariant?: HeaderVariant;
    sectionOrder?: SectionOrder;
    cardVariant?: CardVariant;
    accentStyle?: AccentStyle;
    surfaceMode?: SurfaceMode;
    primary?: string;
    secondary?: string;
    accent?: string;
  }) => void;
  onResetDefault: () => void;
}

const THEME_LABELS: Record<ThemeStyle, string> = {
  'executive-editorial': 'Éditorial',
  'modern-clinical': 'Clinique',
  'warm-hospitality': 'Hospitalité',
  'bold-industrial': 'Industriel',
};

const HERO_LABELS: Record<HeroVariant, string> = {
  'split-card': 'Split Card',
  'full-banner': 'Full Banner',
  'minimal-directory': 'Annuaire',
  'showcase-grid': 'Bento Grid',
};

const HEADER_LABELS: Record<HeaderVariant, string> = {
  'clean-bar': 'Clean Bar',
  'centered-crest': 'Blason Centré',
  'floating-pill': 'Pilule Flottante',
  'top-utility-strip': 'Bandeau Info',
};

const ORDER_LABELS: Record<SectionOrder, string> = {
  'services-first': 'Services d’abord',
  'proof-first': 'Preuves d’abord',
  'offers-first': 'Offres d’abord',
};

const CARD_LABELS: Record<CardVariant, string> = {
  'elevated-glass': 'Verre Élevé',
  'editorial-bordered': 'Bordure Éditoriale',
  'soft-tinted': 'Teinte Douce',
  'accent-framed': 'Cadre Signature',
};

const ACCENT_STYLE_LABELS: Record<AccentStyle, string> = {
  'gold-luxury': 'Or Luxe',
  'silver-modern': 'Argent Moderne',
  'balanced-metallic': 'Or & Argent',
};

const BRAND_COLOR_SWATCHES = [
  { label: 'Atlantique', primary: '#0F3D5E', accent: '#D97706' },
  { label: 'Émeraude', primary: '#0B4F3F', accent: '#D4AF37' },
  { label: 'Bordeaux', primary: '#5E1929', accent: '#D4AF37' },
  { label: 'Obsidienne', primary: '#18181B', accent: '#C89B2B' },
  { label: 'Terracotta', primary: '#2B3A4A', accent: '#C2591A' },
  { label: 'Cobalt', primary: '#163C6B', accent: '#0D9488' },
] as const;

export function TemplateTester({
  config,
  open,
  onOpenChange,
  onSelectCategory,
  onUpdateLayout,
  onResetDefault,
}: TemplateTesterProps) {
  const [copied, setCopied] = useState(false);
  const [justReset, setJustReset] = useState(false);
  const [feedbackBanner, setFeedbackBanner] = useState<string | null>(null);
  const [feedbackPulseId, setFeedbackPulseId] = useState(0);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onOpenChange(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onOpenChange]);

  useEffect(() => {
    if (!feedbackBanner) return;
    const timer = window.setTimeout(() => setFeedbackBanner(null), 2000);
    return () => window.clearTimeout(timer);
  }, [feedbackBanner, feedbackPulseId]);

  if (config.isLiveClient) {
    return null;
  }

  const showConfirmation = (label: string) => {
    setFeedbackBanner(label);
    setFeedbackPulseId((prev) => prev + 1);
  };

  const handleCategoryChange = (categoryId: CategoryId) => {
    onSelectCategory(categoryId);
    const match = CATEGORY_LIST.find((cat) => cat.id === categoryId);
    showConfirmation(match ? `Secteur : ${match.label}` : 'Secteur appliqué');
  };

  const handleLayoutChange = (
    patch: {
      themeStyle?: ThemeStyle;
      heroVariant?: HeroVariant;
      headerVariant?: HeaderVariant;
      sectionOrder?: SectionOrder;
      cardVariant?: CardVariant;
      accentStyle?: AccentStyle;
      surfaceMode?: SurfaceMode;
      primary?: string;
      secondary?: string;
      accent?: string;
    },
    label: string
  ) => {
    onUpdateLayout(patch);
    showConfirmation(label);
  };

  const handleReset = () => {
    onResetDefault();
    setJustReset(true);
    showConfirmation('Configuration réinitialisée');
    window.setTimeout(() => setJustReset(false), 1800);
  };

  const handleCopyJson = async () => {
    const jsonString = JSON.stringify(config, null, 2);
    try {
      await navigator.clipboard.writeText(jsonString);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = jsonString;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    showConfirmation('client.json copié');
    window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-start bg-zinc-950/70 backdrop-blur-md p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Testeur de configuration VitFlow"
          onClick={() => onOpenChange(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-drawer-in relative w-full sm:max-w-md max-h-[88vh] flex flex-col rounded-t-2xl sm:rounded-2xl bg-zinc-950/92 text-zinc-100 border border-[#CBD5E1]/25 backdrop-blur-2xl overflow-hidden"
            style={{
              boxShadow:
                '0 28px 64px -12px rgba(0, 0, 0, 0.85), 0 0 42px -14px rgba(212, 175, 55, 0.24), inset 0 1px 0 rgba(203, 213, 225, 0.18)',
            }}
          >
            {/* Top gold + silver studio hairline */}
            <div className="h-[2px] w-full luxe-hairline shrink-0" aria-hidden="true" />

            {/* Subtle studio ambient aura inside drawer */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full blur-3xl opacity-35"
              style={{
                background:
                  'radial-gradient(circle, rgba(212, 175, 55, 0.34) 0%, rgba(203, 213, 225, 0.1) 50%, transparent 72%)',
              }}
            />

            <div className="relative px-5 py-4 border-b border-white/10 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-white/[0.06] border border-[#D4AF37]/45 shrink-0"
                  aria-hidden="true"
                >
                  <SlidersHorizontal className="w-4 h-4 text-[#E8CC6E]" />
                </span>
                <div className="min-w-0">
                  <h2 className="font-display text-base font-bold tracking-tight text-white truncate">
                    Testeur VitFlow Conakry
                  </h2>
                  <p className="text-xs text-[#CBD5E1]/75 truncate">
                    15 secteurs · 4 styles · 4 cartes · 3 métaux
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onOpenChange(false)}
                aria-label="Fermer le testeur"
                className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-xl border border-white/10 bg-white/[0.04] text-[#CBD5E1] hover:text-white hover:border-[#D4AF37]/50 hover:bg-white/[0.1] active:scale-[0.97] transition-all duration-150 shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Live Studio Confirmation Bar */}
            <div className="relative px-5 py-2 border-b border-white/10 bg-white/[0.03] flex items-center justify-between gap-2 min-h-[38px]">
              <div className="flex items-center gap-2 text-[11px] font-medium text-[#CBD5E1]/85 min-w-0">
                <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                  <span className="luxe-pulse-ring absolute inline-flex h-full w-full rounded-full bg-[#D4AF37]" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E8CC6E]" />
                </span>
                <span className="truncate">
                  {brandPreviewLabel(config)}
                </span>
              </div>

              {feedbackBanner && (
                <span
                  key={feedbackPulseId}
                  className="animate-state-swap inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#D4AF37]/15 border border-[#D4AF37]/60 text-[11px] font-semibold text-[#E8CC6E] shrink-0"
                >
                  <Check className="w-3 h-3 shrink-0" aria-hidden="true" />
                  <span className="max-w-[165px] truncate">{feedbackBanner}</span>
                </span>
              )}
            </div>

            <div className="relative p-5 space-y-5 overflow-y-auto">
              {/* 15 Category Selector */}
              <div className="space-y-2">
                <label
                  htmlFor="tester-category-select"
                  className="block text-xs font-semibold text-[#CBD5E1]"
                >
                  Catégorie d’entreprise (15)
                </label>
                <select
                  id="tester-category-select"
                  value={config.categoryId}
                  onChange={(e) => handleCategoryChange(e.target.value as CategoryId)}
                  className="w-full min-h-[44px] px-3.5 py-2 text-sm rounded-xl border border-[#CBD5E1]/25 bg-zinc-900/90 text-white focus:outline-none focus:border-[#D4AF37]/75 focus:ring-2 focus:ring-[#D4AF37]/30 transition-all duration-150"
                >
                  {CATEGORY_LIST.map((cat, idx) => (
                    <option key={cat.id} value={cat.id} className="bg-zinc-900 text-white">
                      {String(idx + 1).padStart(2, '0')}. {cat.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Surface Mode */}
              <div className="space-y-2">
                <span className="block text-xs font-semibold text-[#CBD5E1]">
                  Mode de surface
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => handleLayoutChange({ surfaceMode: 'light' }, 'Mode Clair')}
                    aria-pressed={config.palette.surfaceMode === 'light'}
                    className={`min-h-[44px] px-3 py-2 rounded-xl text-xs font-semibold border flex items-center justify-center gap-2 transform-gpu transition-all duration-150 active:scale-[0.97] ${
                      config.palette.surfaceMode === 'light'
                        ? 'bg-gradient-to-br from-white to-zinc-100 text-zinc-950 border-[#D4AF37] ring-1 ring-[#D4AF37]/50 shadow-[0_0_18px_-6px_rgba(212,175,55,0.55)]'
                        : 'border-white/15 bg-white/[0.04] text-[#CBD5E1] hover:bg-white/[0.09] hover:border-[#CBD5E1]/40'
                    }`}
                  >
                    <Sun className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Clair (Light)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLayoutChange({ surfaceMode: 'dark' }, 'Mode Sombre')}
                    aria-pressed={config.palette.surfaceMode === 'dark'}
                    className={`min-h-[44px] px-3 py-2 rounded-xl text-xs font-semibold border flex items-center justify-center gap-2 transform-gpu transition-all duration-150 active:scale-[0.97] ${
                      config.palette.surfaceMode === 'dark'
                        ? 'bg-gradient-to-br from-white to-zinc-100 text-zinc-950 border-[#D4AF37] ring-1 ring-[#D4AF37]/50 shadow-[0_0_18px_-6px_rgba(212,175,55,0.55)]'
                        : 'border-white/15 bg-white/[0.04] text-[#CBD5E1] hover:bg-white/[0.09] hover:border-[#CBD5E1]/40'
                    }`}
                  >
                    <Moon className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Sombre (Dark)</span>
                  </button>
                </div>
              </div>

              {/* ThemeStyle */}
              <div className="space-y-2">
                <span className="block text-xs font-semibold text-[#CBD5E1]">
                  Personnalité typographique (themeStyle)
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {ALL_THEME_STYLES.map((style) => {
                    const active = config.themeStyle === style;
                    return (
                      <button
                        key={style}
                        type="button"
                        onClick={() =>
                          handleLayoutChange({ themeStyle: style }, `Style : ${THEME_LABELS[style]}`)
                        }
                        aria-pressed={active}
                        className={`min-h-[44px] px-3 py-2 rounded-xl text-xs font-semibold border flex items-center justify-between gap-2 text-left transform-gpu transition-all duration-150 active:scale-[0.97] ${
                          active
                            ? 'bg-white text-zinc-950 border-[#D4AF37] ring-1 ring-[#D4AF37]/50 shadow-[0_0_16px_-6px_rgba(212,175,55,0.5)]'
                            : 'border-white/15 bg-white/[0.04] text-[#CBD5E1] hover:bg-white/[0.09] hover:border-[#CBD5E1]/40'
                        }`}
                      >
                        <span className="truncate">{THEME_LABELS[style]}</span>
                        {active && <Check className="w-3.5 h-3.5 text-[#B48A1E] shrink-0" aria-hidden="true" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* HeroVariant */}
              <div className="space-y-2">
                <span className="block text-xs font-semibold text-[#CBD5E1]">
                  Silhouette Héros (heroVariant)
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {ALL_HERO_VARIANTS.map((hero) => {
                    const active = config.heroVariant === hero;
                    return (
                      <button
                        key={hero}
                        type="button"
                        onClick={() =>
                          handleLayoutChange({ heroVariant: hero }, `Héros : ${HERO_LABELS[hero]}`)
                        }
                        aria-pressed={active}
                        className={`min-h-[44px] px-3 py-2 rounded-xl text-xs font-semibold border flex items-center justify-between gap-2 text-left transform-gpu transition-all duration-150 active:scale-[0.97] ${
                          active
                            ? 'bg-white text-zinc-950 border-[#D4AF37] ring-1 ring-[#D4AF37]/50 shadow-[0_0_16px_-6px_rgba(212,175,55,0.5)]'
                            : 'border-white/15 bg-white/[0.04] text-[#CBD5E1] hover:bg-white/[0.09] hover:border-[#CBD5E1]/40'
                        }`}
                      >
                        <span className="truncate">{HERO_LABELS[hero]}</span>
                        {active && <Check className="w-3.5 h-3.5 text-[#B48A1E] shrink-0" aria-hidden="true" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* HeaderVariant */}
              <div className="space-y-2">
                <span className="block text-xs font-semibold text-[#CBD5E1]">
                  En-tête (headerVariant)
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {ALL_HEADER_VARIANTS.map((header) => {
                    const active = config.headerVariant === header;
                    return (
                      <button
                        key={header}
                        type="button"
                        onClick={() =>
                          handleLayoutChange(
                            { headerVariant: header },
                            `En-tête : ${HEADER_LABELS[header]}`
                          )
                        }
                        aria-pressed={active}
                        className={`min-h-[44px] px-3 py-2 rounded-xl text-xs font-semibold border flex items-center justify-between gap-2 text-left transform-gpu transition-all duration-150 active:scale-[0.97] ${
                          active
                            ? 'bg-white text-zinc-950 border-[#D4AF37] ring-1 ring-[#D4AF37]/50 shadow-[0_0_16px_-6px_rgba(212,175,55,0.5)]'
                            : 'border-white/15 bg-white/[0.04] text-[#CBD5E1] hover:bg-white/[0.09] hover:border-[#CBD5E1]/40'
                        }`}
                      >
                        <span className="truncate">{HEADER_LABELS[header]}</span>
                        {active && <Check className="w-3.5 h-3.5 text-[#B48A1E] shrink-0" aria-hidden="true" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* SectionOrder */}
              <div className="space-y-2">
                <span className="block text-xs font-semibold text-[#CBD5E1]">
                  Ordre des sections (sectionOrder)
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {ALL_SECTION_ORDERS.map((order) => {
                    const active = config.sectionOrder === order;
                    return (
                      <button
                        key={order}
                        type="button"
                        onClick={() =>
                          handleLayoutChange({ sectionOrder: order }, `Ordre : ${ORDER_LABELS[order]}`)
                        }
                        aria-pressed={active}
                        className={`min-h-[44px] px-2 py-2 rounded-xl text-[11px] font-semibold border text-center transform-gpu transition-all duration-150 active:scale-[0.97] ${
                          active
                            ? 'bg-white text-zinc-950 border-[#D4AF37] ring-1 ring-[#D4AF37]/50 shadow-[0_0_16px_-6px_rgba(212,175,55,0.5)]'
                            : 'border-white/15 bg-white/[0.04] text-[#CBD5E1] hover:bg-white/[0.09] hover:border-[#CBD5E1]/40'
                        }`}
                      >
                        {ORDER_LABELS[order]}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* CardVariant */}
              <div className="space-y-2">
                <span className="block text-xs font-semibold text-[#CBD5E1]">
                  Style des cartes (cardVariant)
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {ALL_CARD_VARIANTS.map((card) => {
                    const active = config.cardVariant === card;
                    return (
                      <button
                        key={card}
                        type="button"
                        onClick={() =>
                          handleLayoutChange({ cardVariant: card }, `Cartes : ${CARD_LABELS[card]}`)
                        }
                        aria-pressed={active}
                        className={`min-h-[44px] px-3 py-2 rounded-xl text-xs font-semibold border flex items-center justify-between gap-2 text-left transform-gpu transition-all duration-150 active:scale-[0.97] ${
                          active
                            ? 'bg-white text-zinc-950 border-[#D4AF37] ring-1 ring-[#D4AF37]/50 shadow-[0_0_16px_-6px_rgba(212,175,55,0.5)]'
                            : 'border-white/15 bg-white/[0.04] text-[#CBD5E1] hover:bg-white/[0.09] hover:border-[#CBD5E1]/40'
                        }`}
                      >
                        <span className="truncate">{CARD_LABELS[card]}</span>
                        {active && <Check className="w-3.5 h-3.5 text-[#B48A1E] shrink-0" aria-hidden="true" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* AccentStyle */}
              <div className="space-y-2">
                <span className="block text-xs font-semibold text-[#CBD5E1]">
                  Finition métallique (accentStyle)
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {ALL_ACCENT_STYLES.map((metal) => {
                    const active = config.accentStyle === metal;
                    return (
                      <button
                        key={metal}
                        type="button"
                        onClick={() =>
                          handleLayoutChange(
                            { accentStyle: metal },
                            `Métal : ${ACCENT_STYLE_LABELS[metal]}`
                          )
                        }
                        aria-pressed={active}
                        className={`min-h-[44px] px-2 py-2 rounded-xl text-[11px] font-semibold border text-center transform-gpu transition-all duration-150 active:scale-[0.97] ${
                          active
                            ? 'bg-white text-zinc-950 border-[#D4AF37] ring-1 ring-[#D4AF37]/50 shadow-[0_0_16px_-6px_rgba(212,175,55,0.5)]'
                            : 'border-white/15 bg-white/[0.04] text-[#CBD5E1] hover:bg-white/[0.09] hover:border-[#CBD5E1]/40'
                        }`}
                      >
                        {ACCENT_STYLE_LABELS[metal]}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Brand Color Swatches */}
              <div className="space-y-2">
                <span className="block text-xs font-semibold text-[#CBD5E1]">
                  Palette marque (nuancier Conakry)
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {BRAND_COLOR_SWATCHES.map((swatch) => {
                    const active =
                      config.palette.primary.toUpperCase() === swatch.primary &&
                      config.palette.accent.toUpperCase() === swatch.accent;
                    return (
                      <button
                        key={swatch.label}
                        type="button"
                        onClick={() =>
                          handleLayoutChange(
                            { primary: swatch.primary, accent: swatch.accent },
                            `Palette : ${swatch.label}`
                          )
                        }
                        aria-pressed={active}
                        className={`min-h-[44px] px-2.5 py-2 rounded-xl text-[11px] font-semibold border flex items-center gap-2 transform-gpu transition-all duration-150 active:scale-[0.97] ${
                          active
                            ? 'bg-white text-zinc-950 border-[#D4AF37] ring-1 ring-[#D4AF37]/50 shadow-[0_0_16px_-6px_rgba(212,175,55,0.5)]'
                            : 'border-white/15 bg-white/[0.04] text-[#CBD5E1] hover:bg-white/[0.09] hover:border-[#CBD5E1]/40'
                        }`}
                      >
                        <span
                          className="inline-flex items-center -space-x-1 shrink-0"
                          aria-hidden="true"
                        >
                          <span
                            className="w-3.5 h-3.5 rounded-full border border-white/40"
                            style={{ backgroundColor: swatch.primary }}
                          />
                          <span
                            className="w-3.5 h-3.5 rounded-full border border-white/40"
                            style={{ backgroundColor: swatch.accent }}
                          />
                        </span>
                        <span className="truncate">{swatch.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="relative px-5 py-4 border-t border-white/10 flex items-center gap-2.5 bg-zinc-900/75">
              <button
                type="button"
                onClick={handleReset}
                aria-label="Réinitialiser sur client.json"
                title="Réinitialiser sur client.json"
                className={`inline-flex items-center justify-center min-h-[44px] min-w-[44px] px-3 rounded-xl border text-xs font-medium transform-gpu transition-all duration-150 active:scale-[0.97] ${
                  justReset
                    ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#E8CC6E] ring-1 ring-[#D4AF37]/40'
                    : 'border-white/15 bg-white/[0.04] text-[#CBD5E1] hover:bg-white/[0.1] hover:text-white'
                }`}
              >
                {justReset ? (
                  <Check className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                )}
              </button>

              <button
                type="button"
                onClick={handleCopyJson}
                className={`btn-sheen flex-1 inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-xl border text-xs sm:text-sm font-semibold transform-gpu transition-all duration-150 active:scale-[0.97] ${
                  copied
                    ? 'bg-emerald-500/20 text-emerald-200 border-[#D4AF37] ring-1 ring-[#D4AF37]/60'
                    : 'bg-gradient-to-r from-white via-[#F1F5F9] to-[#E2E8F0] text-zinc-950 border-[#D4AF37]/70 hover:brightness-105 shadow-[0_10px_24px_-8px_rgba(212,175,55,0.45)]'
                }`}
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 shrink-0 text-[#E8CC6E]" aria-hidden="true" />
                    <span>Copié dans le presse-papiers !</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 shrink-0 text-[#9A7414]" aria-hidden="true" />
                    <span>Copier client.json</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function brandPreviewLabel(config: ResolvedClientConfig): string {
  return `${config.brand.shortName} · ${config.contact.neighborhood}`;
}
