import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  ALL_ACCENT_STYLES,
  ALL_CARD_VARIANTS,
  ALL_CATEGORY_IDS,
  buildSignatureMetrics,
  CATEGORY_NAVIGATION,
  deriveSecondaryHex,
  getAccentMetallicTokens,
  getCategoryNavigation,
  getContrastTextColor,
  getSectionSequence,
  getServiceFilterTabs,
  getThemeTokens,
  hashBrandSeed,
  hexToRgbTuple,
  resolveClientConfig,
  resolveClientDesign,
  splitHeadlineAccent,
  validateClientConfig,
} from './themeEngine';
import {
  buildContactFormMessage,
  buildMailtoHref,
  buildPhoneHref,
  buildQuickRequestMessage,
  buildQuickRequestUrl,
  buildSectorInquiryUrl,
  buildServiceInquiryUrl,
  buildWhatsAppUrl,
  sanitizeWhatsAppNumber,
} from './whatsapp';
import {
  buildVCardFilename,
  formatVCardPhone,
  generateVCardContent,
} from './vcard';
import {
  clampScrollProgress,
  formatAnimatedMetric,
  parseAnimatedMetric,
} from './motion';
import { getConakryOpenStatus } from './hoursStatus';
import { CATEGORY_LIST, SAMPLE_PRESETS } from '../data/samplePresets';
import type { ClientConfig } from '../types/client';

test('WhatsApp utilities sanitize +224 numbers and encode messages', () => {
  assert.equal(sanitizeWhatsAppNumber('+224 622 41 89 00'), '224622418900');
  assert.equal(sanitizeWhatsAppNumber('622418900'), '224622418900');
  assert.equal(sanitizeWhatsAppNumber('00224622418900'), '224622418900');

  const url = buildWhatsAppUrl('+224 622 41 89 00', 'Bonjour Conakry');
  assert.equal(url, 'https://wa.me/224622418900?text=Bonjour%20Conakry');

  const serviceUrl = buildServiceInquiryUrl(
    '+224622418900',
    'Atlantique Transit',
    'Dédouanement',
    'fr'
  );
  assert.ok(serviceUrl.startsWith('https://wa.me/224622418900?text='));
  assert.ok(decodeURIComponent(serviceUrl).includes('Dédouanement'));

  const sectorUrl = buildSectorInquiryUrl(
    '+224622418900',
    'Atlantique Transit',
    'Conteneur 40 pieds',
    ['Express prioritaire'],
    'fr'
  );
  assert.ok(decodeURIComponent(sectorUrl).includes('Conteneur 40 pieds'));

  const previewMsg = buildQuickRequestMessage({
    brandName: 'Atlantique Transit',
    needType: 'Devis rapide',
    selectedItem: 'Conteneur 20 pieds',
    visitorName: 'Mamadou',
    note: 'Conteneur 20p à Kaloum',
    neighborhood: 'Almamya, Kaloum',
    lang: 'fr',
  });
  assert.ok(previewMsg.includes('Atlantique Transit (Almamya, Kaloum)'));
  assert.ok(previewMsg.includes('Mamadou'));

  const quickUrl = buildQuickRequestUrl({
    whatsapp: '+224622418900',
    brandName: 'Atlantique Transit',
    needType: 'Devis rapide',
    visitorName: 'Mamadou',
    note: 'Conteneur 20p à Kaloum',
    lang: 'fr',
  });
  const decodedQuick = decodeURIComponent(quickUrl);
  assert.ok(decodedQuick.includes('Mamadou'));
  assert.ok(decodedQuick.includes('Devis rapide'));
  assert.ok(decodedQuick.includes('Conteneur 20p à Kaloum'));
  assert.equal(buildPhoneHref('+224 622 41 89 00'), 'tel:+224622418900');

  const formMessage = buildContactFormMessage({
    brandName: 'Atlantique Transit Guinée',
    fullName: 'Aïssatou Barry',
    phone: '+224 622 00 11 22',
    subject: 'Dédouanement Maritime & Conteneurs',
    message: 'Arrivée prévue mardi à Kaloum.',
    neighborhood: 'Almamya, Kaloum',
    lang: 'fr',
  });
  assert.ok(formMessage.includes('Nom : Aïssatou Barry'));
  assert.ok(formMessage.includes('Téléphone / WhatsApp : +224 622 00 11 22'));
  assert.ok(formMessage.includes('Objet : Dédouanement Maritime & Conteneurs'));
  assert.ok(formMessage.includes('Message : Arrivée prévue mardi à Kaloum.'));

  const mailto = buildMailtoHref(
    'operations@atlantiquetransit-gn.com',
    'Demande — Dédouanement',
    formMessage
  );
  assert.ok(mailto.startsWith('mailto:operations@atlantiquetransit-gn.com?subject='));
  assert.ok(decodeURIComponent(mailto).includes('Aïssatou Barry'));
});

test('vCard generator produces valid vCard 3.0 payload for Conakry businesses', () => {
  const transit = SAMPLE_PRESETS.transit;
  assert.equal(formatVCardPhone('+224 622 41 89 00'), '+224622418900');
  assert.equal(formatVCardPhone('622418900'), '+224622418900');
  assert.equal(buildVCardFilename('Résidence Corniche Kipé'), 'residence-corniche-kipe.vcf');

  const vcf = generateVCardContent(transit, 'https://atlantiquetransit.gn');
  assert.ok(vcf.includes('BEGIN:VCARD'));
  assert.ok(vcf.includes('VERSION:3.0'));
  assert.ok(vcf.includes(`FN:${transit.brand.name}`));
  assert.ok(vcf.includes('TEL;TYPE=WORK,VOICE:+224622418900'));
  assert.ok(vcf.includes(`EMAIL;TYPE=PREF,INTERNET:${transit.contact.email}`));
  assert.ok(vcf.includes('URL:https://atlantiquetransit.gn'));
  assert.ok(vcf.includes('END:VCARD'));
});

test('Motion helpers clamp scroll depth and parse leading numeric metrics cleanly', () => {
  assert.equal(clampScrollProgress(0, 1000), 0);
  assert.equal(clampScrollProgress(500, 1000), 0.5);
  assert.equal(clampScrollProgress(1400, 1000), 1);
  assert.equal(clampScrollProgress(100, 0), 0);

  const parsedYears = parseAnimatedMetric('10+ ans');
  assert.ok(parsedYears);
  assert.equal(parsedYears.target, 10);
  assert.equal(parsedYears.suffix, '+ ans');
  assert.equal(formatAnimatedMetric(7, parsedYears), '7+ ans');

  const parsedGrouped = parseAnimatedMetric('2 500+');
  assert.ok(parsedGrouped);
  assert.equal(parsedGrouped.target, 2500);
  assert.equal(formatAnimatedMetric(2500, parsedGrouped), '2 500+');

  assert.equal(parseAnimatedMetric('Almamya'), null);
  assert.equal(parseAnimatedMetric('24/7'), null);
});

test('Color contrast and RGB tuple math return WCAG-safe foregrounds', () => {
  assert.equal(hexToRgbTuple('#0F3D5E'), '15 61 94');
  assert.equal(hexToRgbTuple('#fff'), '255 255 255');
  assert.equal(getContrastTextColor('#0F3D5E'), '#ffffff');
  assert.equal(getContrastTextColor('#EAB308'), '#0f172a');
});

test('Section order sequencer maps all 3 orders deterministically', () => {
  assert.deepEqual(getSectionSequence('services-first'), ['services', 'proof', 'sectorExtra']);
  assert.deepEqual(getSectionSequence('proof-first'), ['proof', 'services', 'sectorExtra']);
  assert.deepEqual(getSectionSequence('offers-first'), ['sectorExtra', 'services', 'proof']);
});

test('splitHeadlineAccent splits taglines cleanly without orphan conjunctions', () => {
  const transitHeadline = splitHeadlineAccent(
    'Dédouanement rapide au Port Autonome de Conakry et fret sécurisé'
  );
  assert.equal(transitHeadline.leading, 'Dédouanement rapide au Port Autonome de Conakry et');
  assert.equal(transitHeadline.highlighted, 'fret sécurisé');

  const shortHeadline = splitHeadlineAccent('Conakry');
  assert.equal(shortHeadline.leading, '');
  assert.equal(shortHeadline.highlighted, 'Conakry');
});

test('All 15 Conakry presets and default client.json pass strict validation and helpers', () => {
  assert.equal(CATEGORY_LIST.length, 15);
  for (const id of ALL_CATEGORY_IDS) {
    const preset = SAMPLE_PRESETS[id];
    assert.ok(preset, `Missing preset for category ${id}`);
    const errors = validateClientConfig(preset);
    assert.deepEqual(errors, [], `Preset ${id} validation failed: ${errors.join(', ')}`);
    assert.ok(preset.images.heroUrl.startsWith('/src/assets/images/'));
    assert.ok(preset.images.secondaryUrl.startsWith('/src/assets/images/'));
    assert.ok(preset.images.gallery.length >= 3);
    assert.ok(preset.stats && preset.stats.length >= 2, `Preset ${id} should define sector stats`);

    const metrics = buildSignatureMetrics(preset);
    assert.equal(metrics.length, 3);
    assert.ok(metrics.every((m) => m.value.trim().length > 0 && m.label.trim().length > 0));

    const tabs = getServiceFilterTabs(preset.services, preset.language);
    assert.ok(tabs.length >= 3, `Preset ${id} should expose service filter tabs`);
    assert.equal(tabs[0], 'Tout voir');

    const heroOnDisk = path.resolve(process.cwd(), preset.images.heroUrl.slice(1));
    assert.ok(fs.existsSync(heroOnDisk), `Hero image missing on disk: ${heroOnDisk}`);
  }

  const clientJsonPath = path.resolve(process.cwd(), 'src/config/client.json');
  const raw = JSON.parse(fs.readFileSync(clientJsonPath, 'utf-8')) as ClientConfig;
  const jsonErrors = validateClientConfig(raw);
  assert.deepEqual(jsonErrors, [], `client.json validation failed: ${jsonErrors.join(', ')}`);
  assert.equal(raw.isLiveClient, false);
  assert.equal(raw.showVitflowPreviewBar, true);
  assert.ok(raw.images.gallery.length >= 3);
  assert.ok(raw.stats && raw.stats.length >= 2);
  assert.ok(raw.testimonials && raw.testimonials.length >= 3);
  assert.ok(raw.testimonialsSection?.title && raw.testimonialsSection.title.trim().length > 0);
});

test('All 15 categories expose 4 tailored French nav items and support client.json overrides', () => {
  const validTargets = new Set(['#services', '#atouts', '#offres', '#galerie', '#faq', '#contact']);

  for (const id of ALL_CATEGORY_IDS) {
    const preset = SAMPLE_PRESETS[id];
    const items = getCategoryNavigation(preset);
    assert.equal(items.length, 4, `Expected 4 navigation items for ${id}`);
    assert.deepEqual(items, CATEGORY_NAVIGATION[id]);
    for (const item of items) {
      assert.ok(item.label.trim().length > 0, `Empty nav label for ${id}`);
      assert.ok(validTargets.has(item.href), `Unexpected nav target ${item.href} for ${id}`);
    }
  }

  // Empty or omitted navigation falls back cleanly to category default
  const fallbackNav = getCategoryNavigation({
    ...SAMPLE_PRESETS.ecole,
    navigation: [],
  });
  assert.deepEqual(fallbackNav, CATEGORY_NAVIGATION.ecole);
  assert.equal(fallbackNav[0].label, 'Programmes');

  // Custom override replaces default navigation cleanly
  const customNav = [
    { label: 'Tarifs', href: '#services' },
    { label: 'Contact', href: '#contact' },
  ];
  assert.deepEqual(
    getCategoryNavigation({
      ...SAMPLE_PRESETS.transit,
      navigation: customNav,
    }),
    customNav
  );
});

test('Deterministic brand seed assigns distinct high-contrast identities when design fields are omitted', () => {
  const base = SAMPLE_PRESETS.transit;
  const minimalClientA: ClientConfig = {
    isLiveClient: true,
    categoryId: 'transit',
    language: base.language,
    brand: { ...base.brand, name: 'Kassory Maritime & Fret', shortName: 'Kassory Fret' },
    contact: base.contact,
    images: base.images,
    highlights: base.highlights,
    services: base.services,
    testimonials: base.testimonials,
    faqs: base.faqs,
    sectorExtra: base.sectorExtra,
    showVitflowPreviewBar: false,
  };

  const minimalClientB: ClientConfig = {
    ...minimalClientA,
    brand: { ...base.brand, name: 'Conakry Express Douane SARL', shortName: 'Conakry Express' },
  };

  // Both minimal configs without design pass strict validation
  assert.deepEqual(validateClientConfig(minimalClientA), []);
  assert.deepEqual(validateClientConfig(minimalClientB), []);

  // Deterministic across repeated runs
  assert.equal(
    hashBrandSeed(minimalClientA.brand.name, minimalClientA.categoryId),
    hashBrandSeed(minimalClientA.brand.name, minimalClientA.categoryId)
  );
  assert.deepEqual(resolveClientDesign(minimalClientA), resolveClientDesign(minimalClientA));

  const resolvedA = resolveClientConfig(minimalClientA);
  const resolvedB = resolveClientConfig(minimalClientB);

  // Distinct brand names inside the same category get distinct visual signatures
  const signatureA = [
    resolvedA.themeStyle,
    resolvedA.heroVariant,
    resolvedA.headerVariant,
    resolvedA.cardVariant,
    resolvedA.accentStyle,
    resolvedA.palette.primary,
  ].join('|');
  const signatureB = [
    resolvedB.themeStyle,
    resolvedB.heroVariant,
    resolvedB.headerVariant,
    resolvedB.cardVariant,
    resolvedB.accentStyle,
    resolvedB.palette.primary,
  ].join('|');
  assert.notEqual(signatureA, signatureB);

  // Explicit partial design block preserves provided properties and derives secondary color
  const partialOverride = resolveClientConfig({
    ...minimalClientA,
    design: {
      cardVariant: 'elevated-glass',
      accentStyle: 'silver-modern',
      palette: { primary: '#1E3A5F' },
    },
  });
  assert.equal(partialOverride.cardVariant, 'elevated-glass');
  assert.equal(partialOverride.accentStyle, 'silver-modern');
  assert.equal(partialOverride.palette.primary, '#1E3A5F');
  assert.match(partialOverride.palette.secondary, /^#[0-9A-F]{6}$/);
  assert.notEqual(partialOverride.palette.secondary, '#1E3A5F');

  const derived = deriveSecondaryHex('#0F3D5E', 1);
  assert.match(derived, /^#[0-9A-F]{6}$/);

  for (const card of ALL_CARD_VARIANTS) {
    const tokens = getThemeTokens('executive-editorial', card);
    assert.equal(tokens.cardVariant, card);
    assert.ok(tokens.surfaceCardLight.length > 0 && tokens.surfaceCardDark.length > 0);
  }

  for (const metal of ALL_ACCENT_STYLES) {
    const m = getAccentMetallicTokens(metal);
    assert.match(m.primary, /^#[0-9a-f]{6}$/);
  }
});

test('Conakry open/closed hours status parses all 15 presets and GMT+0 windows accurately', () => {
  // Monday 10:00 GMT+0 (open for standard Lun-Sam 08h00-18h00)
  const monMorning = new Date('2026-12-07T10:00:00Z');
  // Monday 20:00 GMT+0 (closed for standard Lun-Sam 08h00-18h00)
  const monEvening = new Date('2026-12-07T20:00:00Z');
  // Sunday 14:00 GMT+0
  const sunAfternoon = new Date('2026-12-06T14:00:00Z');

  const transitOpen = getConakryOpenStatus('Lun – Sam · 08h00 – 18h00', 'fr', monMorning);
  assert.equal(transitOpen.isOpen, true);
  assert.equal(transitOpen.label, 'Ouvert maintenant');

  const transitClosed = getConakryOpenStatus('Lun – Sam · 08h00 – 18h00', 'fr', monEvening);
  assert.equal(transitClosed.isOpen, false);
  assert.ok(transitClosed.label.includes('Fermé'));

  const boutiqueSun = getConakryOpenStatus(
    'Lun – Sam · 10h00 – 20h30 · Dim · 13h00 – 19h00',
    'fr',
    sunAfternoon
  );
  assert.equal(boutiqueSun.isOpen, true);

  const minesAfterHours = getConakryOpenStatus(
    'Lun – Sam · 07h30 – 18h30 · Astreinte 24/7',
    'fr',
    monEvening
  );
  assert.equal(minesAfterHours.isOpen, true);
  assert.equal(minesAfterHours.label, 'Astreinte 24/7');

  const clinicAlways = getConakryOpenStatus(
    'Ouvert 24h/24 · 7j/7 (Urgences & Maternité)',
    'fr',
    monEvening
  );
  assert.equal(clinicAlways.isOpen, true);
  assert.equal(clinicAlways.label, 'Ouvert 24h/24');

  const restaurantPreOpen = getConakryOpenStatus(
    SAMPLE_PRESETS.restaurant.contact.hours,
    'fr',
    monMorning
  );
  assert.equal(restaurantPreOpen.isOpen, false);
  assert.equal(restaurantPreOpen.label, 'Fermé · Ouvre à 11h00');

  const monAfternoon = new Date('2026-12-07T14:00:00Z');
  for (const id of ALL_CATEGORY_IDS) {
    const status = getConakryOpenStatus(SAMPLE_PRESETS[id].contact.hours, 'fr', monAfternoon);
    assert.equal(status.isOpen, true, `Expected preset ${id} to be open Monday at 14:00 GMT+0`);
  }
});

test('Dynamic client testimonials support client, note, and commentaire field aliases', () => {
  const dynamicConfig: ClientConfig = {
    ...SAMPLE_PRESETS.transit,
    testimonialsSection: {
      kicker: 'Témoignages Clients',
      title: 'Ce que nos clients disent',
      subtitle: 'Retours d’expérience vérifiés sur Conakry',
      showRatingSummary: true,
      testimonials: [
        {
          client: 'Ousmane Camara',
          note: 5,
          commentaire: 'Service rapide et efficace pour le dédouanement de nos véhicules.',
          roleOrContext: 'Directeur Général',
          neighborhood: 'Dixinn',
        },
        {
          client: 'Fatoumata Binta Diallo',
          note: 4,
          commentaire: 'Excellente communication sur WhatsApp et documents reçus en temps voulu.',
          roleOrContext: 'Commerçante',
          neighborhood: 'Madina',
        },
      ],
    },
    testimonials: [],
  };

  const errors = validateClientConfig(dynamicConfig);
  assert.deepEqual(errors, []);

  const resolved = resolveClientConfig(dynamicConfig);
  assert.equal(resolved.testimonials.length, 2);
  assert.equal(resolved.testimonials[0].client, 'Ousmane Camara');
  assert.equal(resolved.testimonials[0].name, 'Ousmane Camara');
  assert.equal(resolved.testimonials[0].note, 5);
  assert.equal(resolved.testimonials[0].rating, 5);
  assert.equal(
    resolved.testimonials[0].commentaire,
    'Service rapide et efficace pour le dédouanement de nos véhicules.'
  );
  assert.equal(
    resolved.testimonials[0].quote,
    'Service rapide et efficace pour le dédouanement de nos véhicules.'
  );
  assert.equal(resolved.testimonialsSection?.testimonials?.length, 2);
});

