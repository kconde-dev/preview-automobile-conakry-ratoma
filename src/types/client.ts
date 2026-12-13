export type CategoryId =
  | 'transit'
  | 'btp'
  | 'mines'
  | 'import-export'
  | 'conseil'
  | 'clinique'
  | 'pharmacie'
  | 'hotel'
  | 'voyage'
  | 'restaurant'
  | 'ecole'
  | 'immobilier'
  | 'auto'
  | 'quincaillerie'
  | 'boutique';

export type ThemeStyle =
  | 'executive-editorial'
  | 'modern-clinical'
  | 'warm-hospitality'
  | 'bold-industrial';

export type HeroVariant =
  | 'split-card'
  | 'full-banner'
  | 'minimal-directory'
  | 'showcase-grid';

export type HeaderVariant =
  | 'clean-bar'
  | 'centered-crest'
  | 'floating-pill'
  | 'top-utility-strip';

export type SectionOrder =
  | 'services-first'
  | 'proof-first'
  | 'offers-first';

export type CardVariant =
  | 'elevated-glass'
  | 'editorial-bordered'
  | 'soft-tinted'
  | 'accent-framed';

export type AccentStyle =
  | 'gold-luxury'
  | 'silver-modern'
  | 'balanced-metallic';

export type SurfaceMode = 'light' | 'dark';

export type LanguageCode = 'fr' | 'en';

export interface NavItem {
  label: string;
  href: string;
}

export interface PaletteConfig {
  primary: string;
  secondary?: string;
  accent: string;
  surfaceMode: SurfaceMode;
}

export interface DesignPaletteConfig {
  primary?: string;
  secondary?: string;
  accent?: string;
  surfaceMode?: SurfaceMode;
}

export interface DesignConfig {
  themeStyle?: ThemeStyle;
  heroVariant?: HeroVariant;
  headerVariant?: HeaderVariant;
  sectionOrder?: SectionOrder;
  cardVariant?: CardVariant;
  accentStyle?: AccentStyle;
  palette?: DesignPaletteConfig;
}

export interface BrandConfig {
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  badgeText: string;
  establishedYear: string;
}

export interface ContactConfig {
  whatsapp: string;
  phoneDisplay: string;
  secondaryPhoneDisplay?: string;
  email: string;
  neighborhood: string;
  city: string;
  address: string;
  hours: string;
  googleMapsUrl: string;
  contactEndpoint?: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  tag: string;
  priceOrNote: string;
  imageUrl?: string;
}

export interface GalleryItem {
  url: string;
  caption: string;
  tag: string;
}

export interface ImagesConfig {
  heroUrl: string;
  secondaryUrl: string;
  gallery: GalleryItem[];
}

export interface TestimonialItem {
  // Client identifier (supports client, name, nom)
  name?: string;
  client?: string;
  nom?: string;
  // Customer rating out of 5 (supports note, rating)
  rating?: number;
  note?: number;
  // Review feedback (supports commentaire, comment, quote, avis)
  quote?: string;
  comment?: string;
  commentaire?: string;
  avis?: string;
  // Contextual background
  roleOrContext?: string;
  fonction?: string;
  neighborhood?: string;
  quartier?: string;
}

export interface TestimonialsSectionConfig {
  kicker?: string;
  title?: string;
  subtitle?: string;
  showRatingSummary?: boolean;
  // Allows configuring testimonials directly inside testimonialsSection
  items?: TestimonialItem[];
  testimonials?: TestimonialItem[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export type SectorInteractionMode =
  | 'quote-selector'
  | 'specialty-checker'
  | 'showcase-booking'
  | 'catalog-inquiry';

export interface SectorExtraItem {
  id: string;
  title: string;
  category: string;
  meta: string;
  detail: string;
  priceOrDelay: string;
  availability?: string;
  imageUrl?: string;
  galleryUrls?: string[];
  specs?: string[];
  yearRange?: string;
  trim?: string;
  brandTag?: string;
  fuelType?: string;
  transmission?: string;
  mileage?: string;
  engine?: string;
  seats?: string;
  priceTier?: 'vente' | 'location' | 'devis';
  purchasePriceOrNote?: string;
  rentalPriceOrNote?: string;
  paperworkNote?: string;
  isNewArrival?: boolean;
}

export interface SectorExtraConfig {
  mode: SectorInteractionMode;
  sectionTitle: string;
  sectionSubtitle: string;
  ctaLabel: string;
  quickOptionsLabel?: string;
  quickOptions?: string[];
  secondaryOptionsLabel?: string;
  secondaryOptions?: string[];
  items: SectorExtraItem[];
}

export interface StatItem {
  value: string;
  label: string;
}

export interface ClientConfig {
  isLiveClient: boolean;
  categoryId: CategoryId;
  themeStyle?: ThemeStyle;
  heroVariant?: HeroVariant;
  headerVariant?: HeaderVariant;
  sectionOrder?: SectionOrder;
  cardVariant?: CardVariant;
  accentStyle?: AccentStyle;
  palette?: PaletteConfig;
  design?: DesignConfig;
  language: LanguageCode;
  brand: BrandConfig;
  contact: ContactConfig;
  images: ImagesConfig;
  stats?: StatItem[];
  highlights: string[];
  services: ServiceItem[];
  testimonialsSection?: TestimonialsSectionConfig;
  testimonials: TestimonialItem[];
  faqs: FaqItem[];
  sectorExtra: SectorExtraConfig;
  navigation?: NavItem[];
  showVitflowPreviewBar: boolean;
}

export interface ResolvedPaletteConfig {
  primary: string;
  secondary: string;
  accent: string;
  surfaceMode: SurfaceMode;
}

export interface ResolvedDesignConfig {
  themeStyle: ThemeStyle;
  heroVariant: HeroVariant;
  headerVariant: HeaderVariant;
  sectionOrder: SectionOrder;
  cardVariant: CardVariant;
  accentStyle: AccentStyle;
  palette: ResolvedPaletteConfig;
}

export interface ResolvedClientConfig
  extends Omit<
    ClientConfig,
    | 'themeStyle'
    | 'heroVariant'
    | 'headerVariant'
    | 'sectionOrder'
    | 'cardVariant'
    | 'accentStyle'
    | 'palette'
    | 'design'
  > {
  themeStyle: ThemeStyle;
  heroVariant: HeroVariant;
  headerVariant: HeaderVariant;
  sectionOrder: SectionOrder;
  cardVariant: CardVariant;
  accentStyle: AccentStyle;
  palette: ResolvedPaletteConfig;
  design: ResolvedDesignConfig;
}

export interface CategoryMeta {
  id: CategoryId;
  label: string;
  shortLabel: string;
}
