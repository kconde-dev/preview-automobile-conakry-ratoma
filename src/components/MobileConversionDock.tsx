import { useState } from 'react';
import { Check, MessageCircle, Phone, UserPlus } from 'lucide-react';
import type { ResolvedClientConfig } from '../types/client';
import { usePrefersReducedMotion } from '../hooks/useRevealOnScroll';
import {
  buildPhoneHref,
  buildQuickRequestUrl,
  buildWhatsAppUrl,
  getConakryGreeting,
} from '../utils/whatsapp';
import { downloadVCard } from '../utils/vcard';

interface MobileConversionDockProps {
  config: ResolvedClientConfig;
  selectedServices?: string[];
}

export function MobileConversionDock({ config, selectedServices = [] }: MobileConversionDockProps) {
  const [saved, setSaved] = useState(false);
  const { brand, contact, language, palette } = config;
  const isEn = language === 'en';
  const isDark = palette.surfaceMode === 'dark';
  const hasQueuedServices = selectedServices.length > 0;
  const reducedMotion = usePrefersReducedMotion();

  const waHref = hasQueuedServices
    ? buildQuickRequestUrl({
        whatsapp: contact.whatsapp,
        brandName: brand.shortName,
        needType: isEn
          ? `Express Quote (${selectedServices.length})`
          : `Devis Express (${selectedServices.length})`,
        selectedItem: selectedServices.join(' + '),
        neighborhood: contact.neighborhood,
        greeting: getConakryGreeting(new Date(), language),
        lang: language,
      })
    : buildWhatsAppUrl(
        contact.whatsapp,
        isEn
          ? `Hello ${brand.name}, I would like quick information.`
          : `Bonjour ${brand.name}, je souhaite un renseignement rapide.`
      );

  const handleSaveVCard = () => {
    downloadVCard(config);
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2200);
  };

  const activeScaleClass = reducedMotion ? '' : 'active:scale-[0.97]';

  return (
    <>
      {/* Mobile & Tablet ONLY sticky bottom dock (< lg): Appeler | WhatsApp | Contact .vcf */}
      <div
        className="lg:hidden fixed bottom-3 inset-x-3 z-40 pb-[env(safe-area-inset-bottom)]"
        role="region"
        aria-label={isEn ? 'Mobile quick actions' : 'Barre d’action rapide'}
      >
        <div className="relative overflow-hidden max-w-lg mx-auto grid grid-cols-[1fr_1.25fr_1fr] gap-1.5 p-1.5 rounded-2xl border border-[#CBD5E1]/65 dark:border-white/20 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-xl shadow-2xl ring-1 ring-[rgb(var(--metal-rgb)/0.25)]">
          <div className="pointer-events-none absolute inset-x-3 top-0 h-[1px] luxe-hairline opacity-75" aria-hidden="true" />

          <a
            href={buildPhoneHref(contact.phoneDisplay)}
            aria-label={isEn ? `Call ${brand.shortName}` : `Appeler ${brand.shortName}`}
            className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] px-2 rounded-xl border border-[#CBD5E1]/50 dark:border-white/20 bg-white dark:bg-zinc-900 text-zinc-950 dark:text-zinc-50 text-xs font-semibold whitespace-nowrap min-w-0 transition-all duration-150 ${activeScaleClass}`}
          >
            <Phone className="w-3.5 h-3.5 shrink-0 text-[#D4AF37]" aria-hidden="true" />
            <span className="truncate">{isEn ? 'Call' : 'Appeler'}</span>
          </a>

          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={
              hasQueuedServices
                ? isEn
                  ? `WhatsApp ${brand.shortName} (${selectedServices.length} selected)`
                  : `Envoyer ${selectedServices.length} prestation(s) sur WhatsApp à ${brand.shortName}`
                : isEn
                  ? `WhatsApp ${brand.shortName}`
                  : `Écrire sur WhatsApp à ${brand.shortName}`
            }
            className={`btn-sheen relative inline-flex items-center justify-center gap-1.5 min-h-[44px] px-2.5 rounded-xl border text-xs font-semibold whitespace-nowrap min-w-0 shadow-sm transition-all duration-150 ${
              hasQueuedServices ? 'border-[#D4AF37] ring-1 ring-[#D4AF37]/45' : 'border-white/20'
            } ${activeScaleClass}`}
            style={{
              backgroundColor: isDark ? 'var(--brand-accent)' : 'var(--brand-primary)',
              color: isDark ? 'var(--brand-on-accent)' : 'var(--brand-on-primary)',
            }}
          >
            <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>WhatsApp</span>
            {hasQueuedServices && (
              <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-zinc-950 text-white text-[10px] font-bold tabular-nums shadow-xs shrink-0">
                {selectedServices.length}
              </span>
            )}
          </a>

          <button
            type="button"
            onClick={handleSaveVCard}
            aria-label={
              isEn
                ? `Save ${brand.shortName} contact (.vcf)`
                : `Enregistrer le contact ${brand.shortName} (.vcf)`
            }
            className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] px-2 rounded-xl border border-[#CBD5E1]/50 dark:border-white/15 bg-white/85 dark:bg-zinc-900/85 text-zinc-950 dark:text-zinc-50 text-xs font-semibold whitespace-nowrap min-w-0 transition-all duration-150 ${activeScaleClass}`}
          >
            {saved ? (
              <>
                <Check className="w-3.5 h-3.5 shrink-0" style={{ color: '#D4AF37' }} aria-hidden="true" />
                <span className="truncate">{isEn ? 'Saved' : 'Ajouté'}</span>
              </>
            ) : (
              <>
                <UserPlus className="w-3.5 h-3.5 shrink-0" style={{ color: '#D4AF37' }} aria-hidden="true" />
                <span className="truncate">{isEn ? 'Save' : 'Contact'}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Desktop ONLY floating WhatsApp pill (>= lg) — never double-stacks with mobile dock */}
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={
          isEn ? `WhatsApp ${brand.shortName}` : `Écrire sur WhatsApp à ${brand.shortName}`
        }
        className="hidden lg:inline-flex btn-sheen fixed bottom-6 right-6 z-40 w-auto whitespace-nowrap items-center justify-center gap-2 min-h-[48px] px-5 rounded-full border border-[#D4AF37]/45 bg-[#16A34A] text-white shadow-lg hover:bg-[#15803D] hover:-translate-y-0.5 active:scale-[0.97] transition-all duration-150 text-sm font-semibold"
      >
        <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
    </>
  );
}
