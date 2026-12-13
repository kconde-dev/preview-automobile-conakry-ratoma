import type { LanguageCode } from '../types/client';

/**
 * Normalizes a phone number to digits only for wa.me links.
 * Preserves Guinea +224 prefix if present or prepends 224 for 9-digit local numbers.
 */
export function sanitizeWhatsAppNumber(rawPhone: string): string {
  const digits = rawPhone.replace(/\D/g, '');
  if (digits.startsWith('00224')) {
    return digits.slice(2);
  }
  if (digits.length === 9 && digits.startsWith('6')) {
    return `224${digits}`;
  }
  return digits;
}

export function buildWhatsAppUrl(whatsapp: string, message: string): string {
  const cleanNumber = sanitizeWhatsAppNumber(whatsapp);
  const encoded = encodeURIComponent(message.trim());
  return `https://wa.me/${cleanNumber}?text=${encoded}`;
}

export function buildPhoneHref(phone: string): string {
  const clean = phone.replace(/[^\d+]/g, '');
  return `tel:${clean}`;
}

export function buildServiceInquiryUrl(
  whatsapp: string,
  brandName: string,
  serviceTitle: string,
  lang: LanguageCode = 'fr'
): string {
  const message =
    lang === 'en'
      ? `Hello ${brandName}, I would like more information about: ${serviceTitle}.`
      : `Bonjour ${brandName}, je souhaite obtenir des renseignements sur : ${serviceTitle}.`;
  return buildWhatsAppUrl(whatsapp, message);
}

export function buildSectorInquiryUrl(
  whatsapp: string,
  brandName: string,
  subject: string,
  details: string[],
  lang: LanguageCode = 'fr'
): string {
  const cleanDetails = details.filter(Boolean).join(' · ');
  const message =
    lang === 'en'
      ? `Hello ${brandName}, I am interested in "${subject}"${cleanDetails ? ` (${cleanDetails})` : ''}.`
      : `Bonjour ${brandName}, je souhaite échanger au sujet de « ${subject} »${cleanDetails ? ` (${cleanDetails})` : ''}.`;
  return buildWhatsAppUrl(whatsapp, message);
}

export function getConakryGreeting(now: Date = new Date(), lang: LanguageCode = 'fr'): string {
  const hour = now.getUTCHours();
  if (lang === 'en') {
    return hour >= 18 || hour < 5 ? 'Good evening' : 'Hello';
  }
  return hour >= 18 || hour < 5 ? 'Bonsoir' : 'Bonjour';
}

export function buildShareWhatsAppUrl(text: string): string {
  return `https://wa.me/?text=${encodeURIComponent(text.trim())}`;
}

export interface QuickRequestParams {
  whatsapp: string;
  brandName: string;
  needType: string;
  visitorName?: string;
  note?: string;
  selectedItem?: string;
  neighborhood?: string;
  timeSlot?: string;
  purchaseMode?: string;
  buyerCommune?: string;
  greeting?: string;
  lang?: LanguageCode;
}

export function buildQuickRequestMessage(params: Omit<QuickRequestParams, 'whatsapp'>): string {
  const {
    brandName,
    needType,
    visitorName = '',
    note = '',
    selectedItem = '',
    neighborhood = '',
    timeSlot = '',
    purchaseMode = '',
    buyerCommune = '',
    greeting,
    lang = 'fr',
  } = params;
  const cleanName = visitorName.trim();
  const cleanNote = note.trim();
  const cleanItem = selectedItem.trim();
  const cleanNeighborhood = neighborhood.trim();
  const cleanSlot = timeSlot.trim();
  const cleanMode = purchaseMode.trim();
  const cleanCommune = buyerCommune.trim();
  const hello = greeting?.trim() || (lang === 'en' ? 'Hello' : 'Bonjour');

  if (lang === 'en') {
    const parts = [
      `${hello} ${brandName}${cleanNeighborhood ? ` (${cleanNeighborhood})` : ''},`,
      cleanName ? `my name is ${cleanName}.` : '',
      `Request: ${needType}${cleanItem ? ` — ${cleanItem}` : ''}.`,
      cleanMode ? `Mode: ${cleanMode}.` : '',
      cleanSlot ? `Preferred slot: ${cleanSlot}.` : '',
      cleanCommune ? `Pickup / area: ${cleanCommune}.` : '',
      cleanNote ? `Details: ${cleanNote}` : '',
    ].filter(Boolean);
    return parts.join(' ');
  }

  const parts = [
    `${hello} ${brandName}${cleanNeighborhood ? ` (${cleanNeighborhood})` : ''},`,
    cleanName ? `je suis ${cleanName}.` : '',
    `Objet : ${needType}${cleanItem ? ` (${cleanItem})` : ''}.`,
    cleanMode ? `Modalité : ${cleanMode}.` : '',
    cleanSlot ? `Créneau souhaité : ${cleanSlot}.` : '',
    cleanCommune ? `Commune / Zone : ${cleanCommune}.` : '',
    cleanNote ? `Précision : ${cleanNote}` : '',
  ].filter(Boolean);
  return parts.join(' ');
}

export function buildQuickRequestUrl(params: QuickRequestParams): string {
  const message = buildQuickRequestMessage(params);
  return buildWhatsAppUrl(params.whatsapp, message);
}

export interface ContactFormMessageParams {
  brandName: string;
  fullName: string;
  phone: string;
  subject: string;
  message?: string;
  neighborhood?: string;
  lang?: LanguageCode;
}

export function buildContactFormMessage(params: ContactFormMessageParams): string {
  const {
    brandName,
    fullName,
    phone,
    subject,
    message = '',
    neighborhood = '',
    lang = 'fr',
  } = params;

  const cleanName = fullName.trim();
  const cleanPhone = phone.trim();
  const cleanSubject = subject.trim();
  const cleanMessage = message.trim();
  const cleanNeighborhood = neighborhood.trim();

  if (lang === 'en') {
    const lines = [
      `Hello ${brandName}${cleanNeighborhood ? ` (${cleanNeighborhood})` : ''},`,
      `Name: ${cleanName}`,
      `Phone / WhatsApp: ${cleanPhone}`,
      `Subject: ${cleanSubject}`,
      cleanMessage ? `Message: ${cleanMessage}` : '',
    ].filter(Boolean);
    return lines.join('\n');
  }

  const lines = [
    `Bonjour ${brandName}${cleanNeighborhood ? ` (${cleanNeighborhood})` : ''},`,
    `Nom : ${cleanName}`,
    `Téléphone / WhatsApp : ${cleanPhone}`,
    `Objet : ${cleanSubject}`,
    cleanMessage ? `Message : ${cleanMessage}` : '',
  ].filter(Boolean);
  return lines.join('\n');
}

export function buildMailtoHref(email: string, subject: string, body: string): string {
  const cleanEmail = email.trim();
  return `mailto:${cleanEmail}?subject=${encodeURIComponent(subject.trim())}&body=${encodeURIComponent(body.trim())}`;
}

