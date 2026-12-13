import { Fragment, Suspense, lazy, useEffect, useState } from 'react';
import rawClientConfig from './config/client.json';
import { SAMPLE_PRESETS } from './data/samplePresets';
import type {
  AccentStyle,
  CardVariant,
  CategoryId,
  ClientConfig,
  HeaderVariant,
  HeroVariant,
  SectionOrder,
  SurfaceMode,
  ThemeStyle,
} from './types/client';
import {
  deriveSecondaryHex,
  getAccentMetallicTokens,
  getContrastTextColor,
  getSectionSequence,
  getThemeTokens,
  hexToRgbTuple,
  resolveClientConfig,
} from './utils/themeEngine';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProofSection } from './components/ProofSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { SectorExtraSection } from './components/SectorExtraSection';
import { FaqSection } from './components/FaqSection';
import { SectionDivider } from './components/SectionDivider';
import { SectionIndicator } from './components/SectionIndicator';
import { SectionSkeleton } from './components/SectionSkeleton';
import { Footer } from './components/Footer';
import { MobileConversionDock } from './components/MobileConversionDock';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { TemplateTester } from './components/TemplateTester';

const ServicesSection = lazy(() =>
  import('./components/ServicesSection').then((m) => ({ default: m.ServicesSection }))
);
const GallerySection = lazy(() =>
  import('./components/GallerySection').then((m) => ({ default: m.GallerySection }))
);
const ContactSection = lazy(() =>
  import('./components/ContactSection').then((m) => ({ default: m.ContactSection }))
);

const initialConfig = resolveClientConfig(rawClientConfig as ClientConfig);

export default function App() {
  const [config, setConfig] = useState<ClientConfig>(initialConfig);
  const [testerOpen, setTesterOpen] = useState(false);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);

  const handleToggleService = (title: string) => {
    setSelectedServices((prev) =>
      prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title]
    );
  };

  const effectiveConfig = resolveClientConfig(config);
  const tokens = getThemeTokens(effectiveConfig.themeStyle, effectiveConfig.cardVariant);
  const isDark = effectiveConfig.palette.surfaceMode === 'dark';

  // Inject palette + metallic CSS custom properties and sync html .dark class & document title
  useEffect(() => {
    const root = document.documentElement;
    const { primary, secondary, accent } = effectiveConfig.palette;
    const metallic = getAccentMetallicTokens(effectiveConfig.accentStyle);

    root.style.setProperty('--brand-primary', primary);
    root.style.setProperty('--brand-secondary', secondary);
    root.style.setProperty('--brand-accent', accent);
    root.style.setProperty('--brand-primary-rgb', hexToRgbTuple(primary));
    root.style.setProperty('--brand-secondary-rgb', hexToRgbTuple(secondary));
    root.style.setProperty('--brand-accent-rgb', hexToRgbTuple(accent));
    root.style.setProperty('--brand-on-primary', getContrastTextColor(primary));
    root.style.setProperty('--brand-on-secondary', getContrastTextColor(secondary));
    root.style.setProperty('--brand-on-accent', getContrastTextColor(accent));

    root.style.setProperty('--metal-primary', metallic.primary);
    root.style.setProperty('--metal-soft', metallic.soft);
    root.style.setProperty('--metal-secondary', metallic.secondary);
    root.style.setProperty('--metal-rgb', metallic.primaryRgb);
    root.style.setProperty('--metal-secondary-rgb', metallic.secondaryRgb);

    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    document.title = `${effectiveConfig.brand.name} — ${effectiveConfig.contact.city}`;
  }, [effectiveConfig, isDark]);

  const handleSelectCategory = (categoryId: CategoryId) => {
    const preset = SAMPLE_PRESETS[categoryId];
    if (preset) {
      setSelectedServices([]);
      setConfig(
        resolveClientConfig({
          ...preset,
          isLiveClient: initialConfig.isLiveClient,
          showVitflowPreviewBar: initialConfig.showVitflowPreviewBar,
        })
      );
    }
  };

  const handleUpdateLayout = (patch: {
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
  }) => {
    setConfig((prev) => {
      const resolvedPrev = resolveClientConfig(prev);
      const nextThemeStyle = patch.themeStyle ?? resolvedPrev.themeStyle;
      const nextHeroVariant = patch.heroVariant ?? resolvedPrev.heroVariant;
      const nextHeaderVariant = patch.headerVariant ?? resolvedPrev.headerVariant;
      const nextSectionOrder = patch.sectionOrder ?? resolvedPrev.sectionOrder;
      const nextCardVariant = patch.cardVariant ?? resolvedPrev.cardVariant;
      const nextAccentStyle = patch.accentStyle ?? resolvedPrev.accentStyle;
      const nextPrimary = patch.primary ?? resolvedPrev.palette.primary;
      const nextSecondary =
        patch.secondary ??
        (patch.primary ? deriveSecondaryHex(patch.primary, 1) : resolvedPrev.palette.secondary);
      const nextPalette = {
        ...resolvedPrev.palette,
        primary: nextPrimary,
        secondary: nextSecondary,
        accent: patch.accent ?? resolvedPrev.palette.accent,
        surfaceMode: patch.surfaceMode ?? resolvedPrev.palette.surfaceMode,
      };

      return {
        ...resolvedPrev,
        themeStyle: nextThemeStyle,
        heroVariant: nextHeroVariant,
        headerVariant: nextHeaderVariant,
        sectionOrder: nextSectionOrder,
        cardVariant: nextCardVariant,
        accentStyle: nextAccentStyle,
        palette: nextPalette,
        design: {
          themeStyle: nextThemeStyle,
          heroVariant: nextHeroVariant,
          headerVariant: nextHeaderVariant,
          sectionOrder: nextSectionOrder,
          cardVariant: nextCardVariant,
          accentStyle: nextAccentStyle,
          palette: nextPalette,
        },
      };
    });
  };

  const handleResetDefault = () => {
    setSelectedServices([]);
    setConfig(initialConfig);
  };

  const handleToggleSurfaceMode = () => {
    handleUpdateLayout({ surfaceMode: isDark ? 'light' : 'dark' });
  };

  const sectionOrder = getSectionSequence(effectiveConfig.sectionOrder);
  const surfaceClass = isDark ? tokens.surfaceDark : tokens.surfaceLight;

  return (
    <div
      className={`min-h-screen overflow-x-clip flex flex-col transition-colors duration-200 ${tokens.wrapperClass} ${surfaceClass}`}
      data-theme-style={effectiveConfig.themeStyle}
      data-hero-variant={effectiveConfig.heroVariant}
      data-header-variant={effectiveConfig.headerVariant}
      data-section-order={effectiveConfig.sectionOrder}
      data-card-variant={effectiveConfig.cardVariant}
      data-accent-style={effectiveConfig.accentStyle}
      data-category-id={effectiveConfig.categoryId}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2.5 focus:rounded-lg focus:text-sm focus:font-semibold focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
        style={{
          backgroundColor: 'var(--brand-accent)',
          color: 'var(--brand-on-accent)',
        }}
      >
        {effectiveConfig.language === 'en' ? 'Skip to main content' : 'Aller au contenu principal'}
      </a>

      <ScrollProgressBar />
      {!effectiveConfig.isLiveClient && (
        <TemplateTester
          config={effectiveConfig}
          open={testerOpen}
          onOpenChange={setTesterOpen}
          onSelectCategory={handleSelectCategory}
          onUpdateLayout={handleUpdateLayout}
          onResetDefault={handleResetDefault}
        />
      )}

      <Header
        config={effectiveConfig}
        tokens={tokens}
        onToggleSurfaceMode={handleToggleSurfaceMode}
      />

      <main id="main-content" className="flex-1">
        <Hero config={effectiveConfig} tokens={tokens} />

        <SectionDivider />

        {sectionOrder.map((sectionKey) => {
          if (sectionKey === 'services') {
            return (
              <Fragment key={`services-${effectiveConfig.categoryId}`}>
                <Suspense
                  fallback={
                    <SectionSkeleton
                      variant="services"
                      tokens={tokens}
                      isDark={isDark}
                      cardCount={effectiveConfig.services.length}
                    />
                  }
                >
                  <ServicesSection
                    config={effectiveConfig}
                    tokens={tokens}
                    selectedServices={selectedServices}
                    onToggleService={handleToggleService}
                    onClearServices={() => setSelectedServices([])}
                  />
                </Suspense>
                <SectionDivider />
              </Fragment>
            );
          }
          if (sectionKey === 'proof') {
            return (
              <Fragment key={`proof-${effectiveConfig.categoryId}-${effectiveConfig.sectionOrder}`}>
                <ProofSection config={effectiveConfig} tokens={tokens} />
                <TestimonialsSection config={effectiveConfig} tokens={tokens} />
                <SectionDivider />
              </Fragment>
            );
          }
          return (
            <Fragment key={`sector-${effectiveConfig.categoryId}`}>
              <SectorExtraSection
                config={effectiveConfig}
                tokens={tokens}
                selectedServices={selectedServices}
                onClearSelectedServices={() => setSelectedServices([])}
              />
              <SectionDivider />
            </Fragment>
          );
        })}

        <Suspense
          fallback={
            <SectionSkeleton
              variant="gallery"
              tokens={tokens}
              isDark={isDark}
              cardCount={effectiveConfig.images?.gallery?.length || 3}
            />
          }
        >
          <GallerySection
            key={`gallery-${effectiveConfig.categoryId}`}
            config={effectiveConfig}
            tokens={tokens}
          />
        </Suspense>

        <SectionDivider />

        <FaqSection
          key={`faq-${effectiveConfig.categoryId}`}
          config={effectiveConfig}
          tokens={tokens}
        />

        <SectionDivider />

        <Suspense fallback={<SectionSkeleton variant="contact" tokens={tokens} isDark={isDark} />}>
          <ContactSection
            key={`contact-${effectiveConfig.categoryId}`}
            config={effectiveConfig}
            tokens={tokens}
          />
        </Suspense>
      </main>

      <Footer config={effectiveConfig} tokens={tokens} />

      <SectionIndicator config={effectiveConfig} variant="rail" />

      <MobileConversionDock config={effectiveConfig} selectedServices={selectedServices} />
    </div>
  );
}
