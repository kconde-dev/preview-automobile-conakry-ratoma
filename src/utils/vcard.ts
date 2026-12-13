import type { ClientConfig } from '../types/client';

/**
 * Escapes characters reserved in vCard 3.0 property values.
 */
export function escapeVCardValue(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/\r?\n/g, '\\n')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .trim();
}

/**
 * Normalizes a phone string into a dialable E.164-friendly format for vCard TEL fields.
 */
export function formatVCardPhone(rawPhone: string): string {
  const trimmed = rawPhone.trim();
  const hasPlus = trimmed.startsWith('+');
  const digits = trimmed.replace(/\D/g, '');
  if (!digits) return '';
  if (hasPlus) return `+${digits}`;
  if (digits.startsWith('00224')) return `+${digits.slice(2)}`;
  if (digits.length === 9 && digits.startsWith('6')) return `+224${digits}`;
  return `+${digits}`;
}

export function buildVCardFilename(brandName: string): string {
  const slug = brandName
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return `${slug || 'contact'}.vcf`;
}

/**
 * Generates a valid vCard 3.0 payload for 1-tap saving on iOS, Android, and desktop.
 */
export function generateVCardContent(config: ClientConfig, siteUrl?: string): string {
  const { brand, contact } = config;
  const tel = formatVCardPhone(contact.phoneDisplay || contact.whatsapp);
  const resolvedUrl =
    siteUrl ||
    (typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : 'https://vitflowtech.com');

  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${escapeVCardValue(brand.name)}`,
    `N:${escapeVCardValue(brand.shortName)};;;;`,
    `ORG:${escapeVCardValue(brand.name)}`,
    `TITLE:${escapeVCardValue(brand.badgeText)}`,
    tel ? `TEL;TYPE=WORK,VOICE:${tel}` : '',
    contact.email ? `EMAIL;TYPE=PREF,INTERNET:${contact.email.trim()}` : '',
    `ADR;TYPE=WORK:;;${escapeVCardValue(contact.address)};${escapeVCardValue(contact.city)};;;Guinée`,
    `URL:${resolvedUrl}`,
    `NOTE:${escapeVCardValue(`${brand.tagline} — ${contact.hours}`)}`,
    'END:VCARD',
  ].filter(Boolean);

  return `${lines.join('\r\n')}\r\n`;
}

/**
 * Triggers a browser download of the generated `.vcf` contact card.
 */
export function downloadVCard(config: ClientConfig, siteUrl?: string): string {
  const content = generateVCardContent(config, siteUrl);
  const filename = buildVCardFilename(config.brand.shortName || config.brand.name);

  if (typeof document === 'undefined' || typeof URL === 'undefined') {
    return filename;
  }

  const blob = new Blob([content], { type: 'text/vcard;charset=utf-8' });
  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = objectUrl;
  link.download = filename;
  link.rel = 'noopener';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);

  return filename;
}
