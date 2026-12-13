import type {
  AccentStyle,
  CardVariant,
  CategoryId,
  ClientConfig,
  HeaderVariant,
  HeroVariant,
  NavItem,
  ResolvedClientConfig,
  ResolvedDesignConfig,
  SectionOrder,
  SurfaceMode,
  ThemeStyle,
} from '../types/client';

export type OrderedSectionKey = 'services' | 'proof' | 'sectorExtra';

export interface ThemeTokens {
  id: ThemeStyle;
  cardVariant: CardVariant;
  label: string;
  wrapperClass: string;
  radiusCard: string;
  radiusButton: string;
  radiusInner: string;
  shadowCard: string;
  surfaceLight: string;
  surfaceCardLight: string;
  borderLight: string;
  surfaceDark: string;
  surfaceCardDark: string;
  borderDark: string;
  kickerClass: string;
  headingTracking: string;
}

type BaseThemeTokens = Omit<ThemeTokens, 'cardVariant'>;

export const THEME_TOKENS: Record<ThemeStyle, BaseThemeTokens> = {
  'executive-editorial': {
    id: 'executive-editorial',
    label: 'Éditorial Exécutif',
    wrapperClass: 'theme-executive-editorial',
    radiusCard: 'rounded-lg',
    radiusButton: 'rounded-md',
    radiusInner: 'rounded-sm',
    shadowCard: 'shadow-none',
    surfaceLight: 'bg-[#FAF9F6] text-stone-900',
    surfaceCardLight: 'bg-white border border-stone-200/90',
    borderLight: 'border-stone-200',
    surfaceDark: 'bg-[#121316] text-stone-100',
    surfaceCardDark: 'bg-[#191B20] border border-stone-800',
    borderDark: 'border-stone-800',
    kickerClass: 'text-xs font-medium tracking-wide',
    headingTracking: 'tracking-tight',
  },
  'modern-clinical': {
    id: 'modern-clinical',
    label: 'Clinique Moderne',
    wrapperClass: 'theme-modern-clinical',
    radiusCard: 'rounded-2xl',
    radiusButton: 'rounded-xl',
    radiusInner: 'rounded-lg',
    shadowCard: 'shadow-sm shadow-slate-900/[0.04]',
    surfaceLight: 'bg-[#F6F9FC] text-slate-900',
    surfaceCardLight: 'bg-white border border-slate-200/80',
    borderLight: 'border-slate-200',
    surfaceDark: 'bg-[#0D131A] text-slate-100',
    surfaceCardDark: 'bg-[#141D26] border border-slate-800',
    borderDark: 'border-slate-800',
    kickerClass: 'text-xs font-semibold tracking-normal',
    headingTracking: 'tracking-tight',
  },
  'warm-hospitality': {
    id: 'warm-hospitality',
    label: 'Hospitalité Chaleureuse',
    wrapperClass: 'theme-warm-hospitality',
    radiusCard: 'rounded-xl',
    radiusButton: 'rounded-lg',
    radiusInner: 'rounded-md',
    shadowCard: 'shadow-sm shadow-stone-900/[0.05]',
    surfaceLight: 'bg-[#FBF8F3] text-stone-900',
    surfaceCardLight: 'bg-white border border-stone-200/80',
    borderLight: 'border-stone-200',
    surfaceDark: 'bg-[#181310] text-stone-100',
    surfaceCardDark: 'bg-[#221B17] border border-stone-800',
    borderDark: 'border-stone-800',
    kickerClass: 'text-xs font-medium tracking-wide',
    headingTracking: 'tracking-normal',
  },
  'bold-industrial': {
    id: 'bold-industrial',
    label: 'Industriel Structuré',
    wrapperClass: 'theme-bold-industrial',
    radiusCard: 'rounded-md',
    radiusButton: 'rounded-sm',
    radiusInner: 'rounded-sm',
    shadowCard: 'shadow-none',
    surfaceLight: 'bg-[#F3F5F7] text-zinc-900',
    surfaceCardLight: 'bg-white border border-zinc-300/90',
    borderLight: 'border-zinc-300',
    surfaceDark: 'bg-[#101214] text-zinc-100',
    surfaceCardDark: 'bg-[#181B1F] border border-zinc-800',
    borderDark: 'border-zinc-800',
    kickerClass: 'text-xs font-bold tracking-wide',
    headingTracking: 'tracking-tight',
  },
};

export function getThemeTokens(
  style: ThemeStyle,
  cardVariant: CardVariant = 'editorial-bordered'
): ThemeTokens {
  const base = THEME_TOKENS[style];

  switch (cardVariant) {
    case 'elevated-glass':
      return {
        ...base,
        cardVariant,
        surfaceCardLight:
          'bg-white/90 backdrop-blur-md border border-white/85 ring-1 ring-black/[0.06]',
        surfaceCardDark:
          'bg-white/[0.06] backdrop-blur-md border border-white/15 ring-1 ring-white/[0.06]',
        shadowCard: 'shadow-[0_14px_34px_-12px_rgba(15,23,42,0.12)] dark:shadow-[0_18px_38px_-14px_rgba(0,0,0,0.55)]',
      };
    case 'soft-tinted':
      return {
        ...base,
        cardVariant,
        surfaceCardLight:
          'bg-[color-mix(in_srgb,rgb(var(--brand-secondary-rgb))_5%,#ffffff)] border border-[rgb(var(--brand-secondary-rgb)/0.18)]',
        surfaceCardDark:
          'bg-[color-mix(in_srgb,rgb(var(--brand-secondary-rgb))_16%,#111419)] border border-[rgb(var(--brand-secondary-rgb)/0.32)]',
        shadowCard: 'shadow-sm shadow-slate-900/[0.04]',
      };
    case 'accent-framed':
      return {
        ...base,
        cardVariant,
        surfaceCardLight:
          'bg-white border border-[var(--metal-primary)]/45 border-t-[3px] border-t-[var(--brand-primary)]',
        surfaceCardDark:
          'bg-[#14181E] border border-[var(--metal-primary)]/40 border-t-[3px] border-t-[var(--brand-accent)]',
        shadowCard: 'shadow-md shadow-slate-900/[0.05] dark:shadow-black/45',
      };
    case 'editorial-bordered':
    default:
      return {
        ...base,
        cardVariant: 'editorial-bordered',
        surfaceCardLight: `${base.surfaceCardLight} border-[1.5px]`,
        surfaceCardDark: `${base.surfaceCardDark} border-[1.5px]`,
      };
  }
}

export interface AccentMetallicTokens {
  primary: string;
  soft: string;
  secondary: string;
  primaryRgb: string;
  secondaryRgb: string;
}

export function getAccentMetallicTokens(accentStyle: AccentStyle): AccentMetallicTokens {
  switch (accentStyle) {
    case 'gold-luxury':
      return {
        primary: '#d4af37',
        soft: '#e8cc6e',
        secondary: '#b8860b',
        primaryRgb: '212 175 55',
        secondaryRgb: '232 204 110',
      };
    case 'silver-modern':
      return {
        primary: '#cbd5e1',
        soft: '#f1f5f9',
        secondary: '#94a3b8',
        primaryRgb: '203 213 225',
        secondaryRgb: '241 245 249',
      };
    case 'balanced-metallic':
    default:
      return {
        primary: '#d4af37',
        soft: '#e8cc6e',
        secondary: '#cbd5e1',
        primaryRgb: '212 175 55',
        secondaryRgb: '203 213 225',
      };
  }
}

export function hexToRgbTuple(hex: string): string {
  const normalized = hex.replace('#', '').trim();
  const full =
    normalized.length === 3
      ? normalized
          .split('')
          .map((ch) => ch + ch)
          .join('')
      : normalized;

  if (!/^[0-9a-fA-F]{6}$/.test(full)) {
    return '15 61 94';
  }

  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  return `${r} ${g} ${b}`;
}

function rgbToHex(r: number, g: number, b: number): string {
  const toHex = (value: number) =>
    Math.max(0, Math.min(255, Math.round(value)))
      .toString(16)
      .padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
}

function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;

  if (max === min) {
    return [0, 0, l];
  }

  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = 0;

  switch (max) {
    case rn:
      h = (gn - bn) / d + (gn < bn ? 6 : 0);
      break;
    case gn:
      h = (bn - rn) / d + 2;
      break;
    default:
      h = (rn - gn) / d + 4;
      break;
  }
  return [h / 6, s, l];
}

function hslToHex(h: number, s: number, l: number): string {
  const hue2rgb = (p: number, q: number, t: number) => {
    let tt = t;
    if (tt < 0) tt += 1;
    if (tt > 1) tt -= 1;
    if (tt < 1 / 6) return p + (q - p) * 6 * tt;
    if (tt < 1 / 2) return q;
    if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
    return p;
  };

  if (s === 0) {
    const val = Math.round(l * 255);
    return rgbToHex(val, val, val);
  }

  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  const r = hue2rgb(p, q, h + 1 / 3) * 255;
  const g = hue2rgb(p, q, h) * 255;
  const b = hue2rgb(p, q, h - 1 / 3) * 255;
  return rgbToHex(r, g, b);
}

/**
 * Computes a harmonious, high-contrast secondary hex color from primary + seed
 * when design.palette.secondary is omitted.
 */
export function deriveSecondaryHex(primaryHex: string, seed = 0): string {
  const [r, g, b] = hexToRgbTuple(primaryHex).split(' ').map(Number);
  const [h, s, l] = rgbToHsl(r, g, b);
  const hueDelta = seed % 2 === 0 ? 34 / 360 : -38 / 360;
  const nextHue = (h + hueDelta + 1) % 1;
  const nextSat = Math.max(0.28, Math.min(0.68, s * 0.85 + 0.08));
  const nextLight = Math.max(0.18, Math.min(0.34, l < 0.25 ? l + 0.08 : l - 0.04));
  return hslToHex(nextHue, nextSat, nextLight);
}

export function getRelativeLuminance(hex: string): number {
  const rgbStr = hexToRgbTuple(hex);
  const [r, g, b] = rgbStr.split(' ').map((n) => {
    const channel = Number(n) / 255;
    return channel <= 0.03928
      ? channel / 12.92
      : Math.pow((channel + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/**
 * Returns #ffffff or #0f172a depending on which has stronger WCAG contrast
 * against the supplied hex background color.
 */
export function getContrastTextColor(hexBackground: string): '#ffffff' | '#0f172a' {
  const bgLum = getRelativeLuminance(hexBackground);
  const whiteContrast = 1.05 / (bgLum + 0.05);
  const darkContrast = (bgLum + 0.05) / (0.017 + 0.05);
  return whiteContrast >= darkContrast ? '#ffffff' : '#0f172a';
}

export function getSectionSequence(order: SectionOrder): OrderedSectionKey[] {
  switch (order) {
    case 'services-first':
      return ['services', 'proof', 'sectorExtra'];
    case 'proof-first':
      return ['proof', 'services', 'sectorExtra'];
    case 'offers-first':
      return ['sectorExtra', 'services', 'proof'];
  }
}

export const ALL_CATEGORY_IDS: CategoryId[] = [
  'transit',
  'btp',
  'mines',
  'import-export',
  'conseil',
  'clinique',
  'pharmacie',
  'hotel',
  'voyage',
  'restaurant',
  'ecole',
  'immobilier',
  'auto',
  'quincaillerie',
  'boutique',
];

export const ALL_THEME_STYLES: ThemeStyle[] = [
  'executive-editorial',
  'modern-clinical',
  'warm-hospitality',
  'bold-industrial',
];

export const ALL_HERO_VARIANTS: HeroVariant[] = [
  'split-card',
  'full-banner',
  'minimal-directory',
  'showcase-grid',
];

export const ALL_HEADER_VARIANTS: HeaderVariant[] = [
  'clean-bar',
  'centered-crest',
  'floating-pill',
  'top-utility-strip',
];

export const ALL_SECTION_ORDERS: SectionOrder[] = [
  'services-first',
  'proof-first',
  'offers-first',
];

export const ALL_CARD_VARIANTS: CardVariant[] = [
  'elevated-glass',
  'editorial-bordered',
  'soft-tinted',
  'accent-framed',
];

export const ALL_ACCENT_STYLES: AccentStyle[] = [
  'gold-luxury',
  'silver-modern',
  'balanced-metallic',
];

interface CuratedPaletteCombo {
  primary: string;
  secondary: string;
  accent: string;
}

const CURATED_BRAND_PALETTES: CuratedPaletteCombo[] = [
  { primary: '#0F3D5E', secondary: '#1B4965', accent: '#D97706' },
  { primary: '#1E3A5F', secondary: '#2E4F4F', accent: '#C25E00' },
  { primary: '#143D34', secondary: '#1F514C', accent: '#B8860B' },
  { primary: '#2B2118', secondary: '#4A3222', accent: '#B45309' },
  { primary: '#1E293B', secondary: '#312E81', accent: '#D97706' },
  { primary: '#0E4D64', secondary: '#183642', accent: '#C97A2B' },
  { primary: '#4C1D24', secondary: '#2A1F2D', accent: '#C89B3C' },
  { primary: '#1A365D', secondary: '#234E52', accent: '#D97706' },
  { primary: '#283618', secondary: '#1B4332', accent: '#BC6C25' },
  { primary: '#162447', secondary: '#1F4068', accent: '#E07A5F' },
  { primary: '#0F4C5C', secondary: '#3D2B3D', accent: '#E36414' },
  { primary: '#232946', secondary: '#121629', accent: '#B8860B' },
];

export function hashBrandSeed(brandName: string, categoryId: CategoryId): number {
  const input = `${brandName.trim().toLowerCase()}::${categoryId}`;
  let hash = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function mixSeed(seed: number, salt: number): number {
  let x = (seed ^ (salt * 2654435761)) >>> 0;
  x ^= x >>> 16;
  x = Math.imul(x, 2246822507) >>> 0;
  x ^= x >>> 13;
  x = Math.imul(x, 3266489909) >>> 0;
  return (x ^ (x >>> 16)) >>> 0;
}

function pickFromSeed<T>(items: readonly T[], seed: number, salt: number): T {
  const index = mixSeed(seed, salt) % items.length;
  return items[index];
}

function isValidHex(value: unknown): value is string {
  return typeof value === 'string' && /^#[0-9a-fA-F]{6}$/.test(value.trim());
}

/**
 * Resolves a complete, deterministic visual identity from client.json `design` (or top-level legacy fields),
 * generating a balanced, unique high-contrast combination from brand.name + categoryId whenever any field is omitted.
 */
export function resolveClientDesign(config: ClientConfig): ResolvedDesignConfig {
  const seed = hashBrandSeed(config.brand?.name || 'vitflow', config.categoryId);
  const seededPalette = pickFromSeed(CURATED_BRAND_PALETTES, seed, 17);

  const d = config.design;
  const themeStyle =
    d?.themeStyle && ALL_THEME_STYLES.includes(d.themeStyle)
      ? d.themeStyle
      : config.themeStyle && ALL_THEME_STYLES.includes(config.themeStyle)
        ? config.themeStyle
        : pickFromSeed(ALL_THEME_STYLES, seed, 1);

  const heroVariant =
    d?.heroVariant && ALL_HERO_VARIANTS.includes(d.heroVariant)
      ? d.heroVariant
      : config.heroVariant && ALL_HERO_VARIANTS.includes(config.heroVariant)
        ? config.heroVariant
        : pickFromSeed(ALL_HERO_VARIANTS, seed, 2);

  const headerVariant =
    d?.headerVariant && ALL_HEADER_VARIANTS.includes(d.headerVariant)
      ? d.headerVariant
      : config.headerVariant && ALL_HEADER_VARIANTS.includes(config.headerVariant)
        ? config.headerVariant
        : pickFromSeed(ALL_HEADER_VARIANTS, seed, 3);

  const sectionOrder =
    d?.sectionOrder && ALL_SECTION_ORDERS.includes(d.sectionOrder)
      ? d.sectionOrder
      : config.sectionOrder && ALL_SECTION_ORDERS.includes(config.sectionOrder)
        ? config.sectionOrder
        : pickFromSeed(ALL_SECTION_ORDERS, seed, 4);

  const cardVariant =
    d?.cardVariant && ALL_CARD_VARIANTS.includes(d.cardVariant)
      ? d.cardVariant
      : config.cardVariant && ALL_CARD_VARIANTS.includes(config.cardVariant)
        ? config.cardVariant
        : pickFromSeed(ALL_CARD_VARIANTS, seed, 5);

  const accentStyle =
    d?.accentStyle && ALL_ACCENT_STYLES.includes(d.accentStyle)
      ? d.accentStyle
      : config.accentStyle && ALL_ACCENT_STYLES.includes(config.accentStyle)
        ? config.accentStyle
        : pickFromSeed(ALL_ACCENT_STYLES, seed, 6);

  const primary = isValidHex(d?.palette?.primary)
    ? d.palette.primary.trim()
    : isValidHex(config.palette?.primary)
      ? config.palette.primary.trim()
      : seededPalette.primary;

  const secondary = isValidHex(d?.palette?.secondary)
    ? d.palette.secondary.trim()
    : isValidHex(config.palette?.secondary)
      ? config.palette.secondary.trim()
      : isValidHex(d?.palette?.primary) || isValidHex(config.palette?.primary)
        ? deriveSecondaryHex(primary, seed)
        : seededPalette.secondary;

  const accent = isValidHex(d?.palette?.accent)
    ? d.palette.accent.trim()
    : isValidHex(config.palette?.accent)
      ? config.palette.accent.trim()
      : seededPalette.accent;

  const surfaceModeCandidate = d?.palette?.surfaceMode ?? config.palette?.surfaceMode;
  const surfaceMode: SurfaceMode =
    surfaceModeCandidate === 'dark' || surfaceModeCandidate === 'light'
      ? surfaceModeCandidate
      : mixSeed(seed, 7) % 4 === 0
        ? 'dark'
        : 'light';

  return {
    themeStyle,
    heroVariant,
    headerVariant,
    sectionOrder,
    cardVariant,
    accentStyle,
    palette: {
      primary,
      secondary,
      accent,
      surfaceMode,
    },
  };
}

export function resolveClientConfig(config: ClientConfig): ResolvedClientConfig {
  const design = resolveClientDesign(config);
  const rawTestimonials =
    config.testimonialsSection?.items ||
    config.testimonialsSection?.testimonials ||
    config.testimonials ||
    [];

  const normalizedTestimonials = rawTestimonials.map((item) => {
    const clientName = item.client?.trim() || item.nom?.trim() || item.name?.trim() || 'Client';
    const clientRating = Math.max(1, Math.min(5, Math.round(Number(item.note ?? item.rating ?? 5))));
    const clientComment =
      item.commentaire?.trim() ||
      item.comment?.trim() ||
      item.quote?.trim() ||
      item.avis?.trim() ||
      '';
    const roleOrContext = item.roleOrContext?.trim() || item.fonction?.trim() || '';
    const neighborhood = item.neighborhood?.trim() || item.quartier?.trim() || '';

    return {
      ...item,
      name: clientName,
      client: clientName,
      rating: clientRating,
      note: clientRating,
      quote: clientComment,
      comment: clientComment,
      commentaire: clientComment,
      roleOrContext,
      neighborhood,
    };
  });

  return {
    ...config,
    testimonials: normalizedTestimonials,
    testimonialsSection: {
      ...config.testimonialsSection,
      items: normalizedTestimonials,
      testimonials: normalizedTestimonials,
    },
    themeStyle: design.themeStyle,
    heroVariant: design.heroVariant,
    headerVariant: design.headerVariant,
    sectionOrder: design.sectionOrder,
    cardVariant: design.cardVariant,
    accentStyle: design.accentStyle,
    palette: design.palette,
    design,
  };
}

export function validateClientConfig(config: ClientConfig): string[] {
  const errors: string[] = [];

  if (!ALL_CATEGORY_IDS.includes(config.categoryId)) {
    errors.push(`Invalid categoryId: ${config.categoryId}`);
  }

  const rawTheme = config.design?.themeStyle ?? config.themeStyle;
  if (rawTheme !== undefined && !ALL_THEME_STYLES.includes(rawTheme)) {
    errors.push(`Invalid themeStyle: ${rawTheme}`);
  }

  const rawHero = config.design?.heroVariant ?? config.heroVariant;
  if (rawHero !== undefined && !ALL_HERO_VARIANTS.includes(rawHero)) {
    errors.push(`Invalid heroVariant: ${rawHero}`);
  }

  const rawHeader = config.design?.headerVariant ?? config.headerVariant;
  if (rawHeader !== undefined && !ALL_HEADER_VARIANTS.includes(rawHeader)) {
    errors.push(`Invalid headerVariant: ${rawHeader}`);
  }

  const rawOrder = config.design?.sectionOrder ?? config.sectionOrder;
  if (rawOrder !== undefined && !ALL_SECTION_ORDERS.includes(rawOrder)) {
    errors.push(`Invalid sectionOrder: ${rawOrder}`);
  }

  const rawCard = config.design?.cardVariant ?? config.cardVariant;
  if (rawCard !== undefined && !ALL_CARD_VARIANTS.includes(rawCard)) {
    errors.push(`Invalid cardVariant: ${rawCard}`);
  }

  const rawAccentStyle = config.design?.accentStyle ?? config.accentStyle;
  if (rawAccentStyle !== undefined && !ALL_ACCENT_STYLES.includes(rawAccentStyle)) {
    errors.push(`Invalid accentStyle: ${rawAccentStyle}`);
  }

  const rawPrimary = config.design?.palette?.primary ?? config.palette?.primary;
  if (rawPrimary !== undefined && !isValidHex(rawPrimary)) {
    errors.push(`Invalid palette.primary hex: ${rawPrimary}`);
  }

  const rawSecondary = config.design?.palette?.secondary ?? config.palette?.secondary;
  if (rawSecondary !== undefined && rawSecondary.trim() !== '' && !isValidHex(rawSecondary)) {
    errors.push(`Invalid palette.secondary hex: ${rawSecondary}`);
  }

  const rawAccent = config.design?.palette?.accent ?? config.palette?.accent;
  if (rawAccent !== undefined && !isValidHex(rawAccent)) {
    errors.push(`Invalid palette.accent hex: ${rawAccent}`);
  }

  if (!config.brand.name.trim() || !config.brand.shortName.trim()) {
    errors.push('Brand name and shortName are required');
  }
  if (!config.contact.whatsapp.trim() || !config.contact.neighborhood.trim()) {
    errors.push('Contact whatsapp and neighborhood are required');
  }
  if (!config.images || !config.images.heroUrl?.trim() || !config.images.secondaryUrl?.trim()) {
    errors.push('images.heroUrl and images.secondaryUrl are required');
  }
  if (!config.images?.gallery || config.images.gallery.length < 3) {
    errors.push('images.gallery must have at least 3 items');
  } else {
    config.images.gallery.forEach((item, index) => {
      if (!item.url?.trim() || !item.caption?.trim() || !item.tag?.trim()) {
        errors.push(`images.gallery[${index}] must include url, caption, and tag`);
      }
    });
  }
  if (config.highlights.length < 3 || config.highlights.length > 4) {
    errors.push(`Highlights must have 3-4 items (got ${config.highlights.length})`);
  }
  if (config.services.length < 3 || config.services.length > 6) {
    errors.push(`Services must have 3-6 items (got ${config.services.length})`);
  }
  const testimonials =
    config.testimonialsSection?.items ||
    config.testimonialsSection?.testimonials ||
    config.testimonials;
  if (!testimonials || testimonials.length < 2) {
    errors.push('Testimonials must have at least 2 items');
  } else {
    testimonials.forEach((item, index) => {
      const name = item.client?.trim() || item.nom?.trim() || item.name?.trim();
      const quote =
        item.commentaire?.trim() ||
        item.comment?.trim() ||
        item.quote?.trim() ||
        item.avis?.trim();
      if (!name) {
        errors.push(`Testimonials[${index}] must include client or name`);
      }
      if (!quote) {
        errors.push(`Testimonials[${index}] must include commentaire or quote`);
      }
    });
  }
  if (!config.faqs || config.faqs.length < 3) {
    errors.push('FAQs must have at least 3 items');
  }
  if (!config.sectorExtra.items || config.sectorExtra.items.length < 2) {
    errors.push('sectorExtra.items must have at least 2 items');
  }
  if (config.navigation && config.navigation.length > 0) {
    config.navigation.forEach((item, index) => {
      if (!item.label?.trim() || !item.href?.trim()) {
        errors.push(`navigation[${index}] must include non-empty label and href`);
      }
    });
  }

  return errors;
}

export const CATEGORY_NAVIGATION: Record<CategoryId, NavItem[]> = {
  transit: [
    { label: 'Prestations', href: '#services' },
    { label: 'Devis Express', href: '#offres' },
    { label: 'Réalisations', href: '#galerie' },
    { label: 'Contact', href: '#contact' },
  ],
  btp: [
    { label: 'Prestations', href: '#services' },
    { label: 'Devis Express', href: '#offres' },
    { label: 'Réalisations', href: '#galerie' },
    { label: 'Contact', href: '#contact' },
  ],
  mines: [
    { label: 'Prestations', href: '#services' },
    { label: 'Devis Express', href: '#offres' },
    { label: 'Réalisations', href: '#galerie' },
    { label: 'Contact', href: '#contact' },
  ],
  'import-export': [
    { label: 'Filières', href: '#services' },
    { label: 'Proforma', href: '#offres' },
    { label: 'Entrepôts', href: '#galerie' },
    { label: 'Contact', href: '#contact' },
  ],
  conseil: [
    { label: 'Expertises', href: '#services' },
    { label: 'Rendez-vous', href: '#offres' },
    { label: 'Engagements', href: '#atouts' },
    { label: 'Contact', href: '#contact' },
  ],
  clinique: [
    { label: 'Soins', href: '#services' },
    { label: 'Garde & Infos', href: '#offres' },
    { label: 'Galerie', href: '#galerie' },
    { label: 'Contact', href: '#contact' },
  ],
  pharmacie: [
    { label: 'Services', href: '#services' },
    { label: 'Garde & Infos', href: '#offres' },
    { label: 'Galerie', href: '#galerie' },
    { label: 'Contact', href: '#contact' },
  ],
  hotel: [
    { label: 'Offres & Suites', href: '#services' },
    { label: 'Réserver', href: '#offres' },
    { label: 'Galerie', href: '#galerie' },
    { label: 'Contact', href: '#contact' },
  ],
  voyage: [
    { label: 'Offres & Billets', href: '#offres' },
    { label: 'Services', href: '#services' },
    { label: 'Galerie', href: '#galerie' },
    { label: 'Contact', href: '#contact' },
  ],
  restaurant: [
    { label: 'Offres & Carte', href: '#services' },
    { label: 'Réserver', href: '#offres' },
    { label: 'Galerie', href: '#galerie' },
    { label: 'Contact', href: '#contact' },
  ],
  ecole: [
    { label: 'Programmes', href: '#services' },
    { label: 'Admissions', href: '#offres' },
    { label: 'Campus', href: '#galerie' },
    { label: 'Contact', href: '#contact' },
  ],
  immobilier: [
    { label: 'Biens Dispo', href: '#offres' },
    { label: 'Services', href: '#services' },
    { label: 'Visites', href: '#galerie' },
    { label: 'Contact', href: '#contact' },
  ],
  auto: [
    { label: 'Atelier & Parc', href: '#services' },
    { label: 'Catalogue', href: '#offres' },
    { label: 'Galerie', href: '#galerie' },
    { label: 'Contact', href: '#contact' },
  ],
  quincaillerie: [
    { label: 'Devis Matériaux', href: '#offres' },
    { label: 'Rayons', href: '#services' },
    { label: 'Dépôt', href: '#galerie' },
    { label: 'Contact', href: '#contact' },
  ],
  boutique: [
    { label: 'Collections', href: '#offres' },
    { label: 'Services', href: '#services' },
    { label: 'Galerie', href: '#galerie' },
    { label: 'Contact', href: '#contact' },
  ],
};

export function getCategoryNavigation(config: ClientConfig): NavItem[] {
  const customNav = config.navigation?.filter(
    (item) => item.label?.trim().length > 0 && item.href?.trim().length > 0
  );
  if (customNav && customNav.length > 0) {
    return customNav;
  }

  if (config.language === 'en') {
    return [
      { label: 'Services', href: '#services' },
      { label: 'Solutions', href: '#offres' },
      { label: 'Gallery', href: '#galerie' },
      { label: 'Contact', href: '#contact' },
    ];
  }

  return CATEGORY_NAVIGATION[config.categoryId] ?? CATEGORY_NAVIGATION.transit;
}

export interface SignatureMetric {
  value: string;
  label: string;
}

export function buildSignatureMetrics(config: ClientConfig): SignatureMetric[] {
  const { brand, contact, stats, language } = config;
  const isEn = language === 'en';
  const yearsActive = Math.max(1, 2026 - Number(brand.establishedYear || 2020));
  const area = contact.neighborhood.split(',')[0].trim();

  const firstTwo: SignatureMetric[] =
    stats && stats.length >= 2
      ? stats.slice(0, 2)
      : [
          {
            value: `${yearsActive}+ ans`,
            label: isEn ? `Active since ${brand.establishedYear}` : `Expertise depuis ${brand.establishedYear}`,
          },
          {
            value: area,
            label: isEn ? `Anchored in ${contact.city}` : `Présence à ${contact.city}`,
          },
        ];

  const thirdMetric: SignatureMetric = {
    value: area,
    label: isEn
      ? `${contact.city} · Est. ${brand.establishedYear}`
      : `${contact.city} · Depuis ${brand.establishedYear}`,
  };

  return [firstTwo[0], firstTwo[1], thirdMetric];
}

export function getServiceFilterTabs(
  services: ClientConfig['services'],
  lang: 'fr' | 'en' = 'fr'
): string[] {
  const allLabel = lang === 'en' ? 'All' : 'Tout voir';
  const tags: string[] = [];
  for (const s of services) {
    const tag = s.tag.trim();
    if (tag && !tags.includes(tag)) {
      tags.push(tag);
    }
  }
  return tags.length >= 2 ? [allLabel, ...tags] : [];
}

export interface SplitHeadlineParts {
  leading: string;
  highlighted: string;
}

const SHORT_CONNECTORS = new Set([
  'et',
  'ou',
  'à',
  'de',
  'du',
  'des',
  'au',
  'aux',
  'en',
  'par',
  'pour',
  'avec',
  'sur',
  'and',
  'or',
  'of',
  'in',
  'for',
  'to',
  'with',
]);

/**
 * Splits a business tagline into a leading phrase and a 2–3 word highlighted accent phrase
 * for editorial metallic headline styling without orphan splits.
 */
export function splitHeadlineAccent(tagline: string): SplitHeadlineParts {
  const trimmed = tagline.trim().replace(/\s+/g, ' ');
  if (!trimmed) {
    return { leading: '', highlighted: '' };
  }

  const words = trimmed.split(' ');
  if (words.length <= 2) {
    return { leading: '', highlighted: trimmed };
  }

  let highlightCount = words.length >= 5 ? 3 : 2;
  const candidateStart = words[words.length - highlightCount]?.toLowerCase() ?? '';
  if (highlightCount === 3 && SHORT_CONNECTORS.has(candidateStart)) {
    highlightCount = 2;
  }

  const splitIndex = words.length - highlightCount;
  return {
    leading: words.slice(0, splitIndex).join(' '),
    highlighted: words.slice(splitIndex).join(' '),
  };
}
