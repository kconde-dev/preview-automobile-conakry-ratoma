import { ExternalLink, Mail, Phone } from 'lucide-react';
import type { ResolvedClientConfig } from '../types/client';
import type { ThemeTokens } from '../utils/themeEngine';
import { buildPhoneHref } from '../utils/whatsapp';
import { SectionIndicator } from './SectionIndicator';

interface FooterProps {
  config: ResolvedClientConfig;
  tokens: ThemeTokens;
}

export function Footer({ config, tokens }: FooterProps) {
  const { brand, contact, language, palette, showVitflowPreviewBar } = config;
  const isEn = language === 'en';
  const isDark = palette.surfaceMode === 'dark';
  const dividerClass = isDark ? tokens.borderDark : tokens.borderLight;
  const mutedText = isDark ? 'text-zinc-400' : 'text-zinc-500';

  return (
    <footer className={`relative border-t ${dividerClass} pt-8 pb-28 md:pb-24 px-4 sm:px-6`}>
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[1px] luxe-hairline opacity-75"
        aria-hidden="true"
      />
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs sm:text-sm">
          <div className="space-y-1.5 min-w-0">
            <p className="font-display font-bold text-base">{brand.name}</p>
            <p className={mutedText}>
              {contact.neighborhood}, {contact.city}
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-0.5">
              <a
                href={buildPhoneHref(contact.phoneDisplay)}
                className="transform-gpu inline-flex items-center gap-1.5 min-h-[44px] font-medium tabular-nums hover:underline active:scale-[0.97] transition-all duration-150"
              >
                <Phone className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--metal-primary)' }} aria-hidden="true" />
                <span>{contact.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${contact.email}`}
                className="transform-gpu inline-flex items-center gap-1.5 min-h-[44px] max-w-full font-medium break-all hover:underline active:scale-[0.97] transition-all duration-150"
              >
                <Mail className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--metal-primary)' }} aria-hidden="true" />
                <span>{contact.email}</span>
              </a>
            </div>
          </div>

          <div className="flex flex-col items-start md:items-end gap-2.5 shrink-0">
            <SectionIndicator config={config} variant="footer" />
            <p className={mutedText}>
              © 2026 {brand.shortName}. {isEn ? 'All rights reserved.' : 'Tous droits réservés.'}
            </p>
          </div>
        </div>

        {showVitflowPreviewBar && (
          <div
            className={`pt-4 border-t ${dividerClass} flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs ${mutedText}`}
            aria-label="Aperçu VitFlow Tech"
          >
            <p className="leading-relaxed">
              Aperçu personnalisé créé par{' '}
              <a
                href="https://vitflowtech.com"
                target="_blank"
                rel="noopener noreferrer"
                className="transform-gpu inline-flex items-center gap-1 min-h-[44px] font-semibold text-zinc-950 dark:text-white underline decoration-[#D4AF37]/70 underline-offset-4 hover:opacity-80 active:scale-[0.97] transition-all duration-150"
              >
                <span>VitFlow Tech</span>
                <ExternalLink className="w-3 h-3 text-[#D4AF37]" aria-hidden="true" />
              </a>{' '}
              — Prêt pour votre nom de domaine
            </p>
          </div>
        )}
      </div>
    </footer>
  );
}
