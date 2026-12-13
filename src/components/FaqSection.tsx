import { useState } from 'react';
import { ChevronDown, ChevronsUpDown, MessageCircle } from 'lucide-react';
import type { ResolvedClientConfig } from '../types/client';
import type { ThemeTokens } from '../utils/themeEngine';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

interface FaqSectionProps {
  config: ResolvedClientConfig;
  tokens: ThemeTokens;
}

export function FaqSection({ config, tokens }: FaqSectionProps) {
  const { faqs, brand, contact, language, palette } = config;
  const [openIndices, setOpenIndices] = useState<number[]>([0]);
  const { ref: introRef, isVisible: introVisible } = useRevealOnScroll<HTMLDivElement>();
  const { ref: faqCardRef, isVisible: faqVisible, reducedMotion } = useRevealOnScroll<HTMLDivElement>();
  const isEn = language === 'en';
  const isDark = palette.surfaceMode === 'dark';

  if (!faqs || faqs.length === 0) {
    return null;
  }

  const cardSurface = isDark ? tokens.surfaceCardDark : tokens.surfaceCardLight;
  const mutedText = isDark ? 'text-zinc-300' : 'text-zinc-600';
  const dividerClass = isDark ? tokens.borderDark : tokens.borderLight;
  const allOpen = openIndices.length === faqs.length;

  const toggleIndex = (idx: number) => {
    setOpenIndices((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx]
    );
  };

  const toggleAll = () => {
    setOpenIndices(allOpen ? [] : faqs.map((_, idx) => idx));
  };

  return (
    <section id="faq" className="scroll-mt-24 py-12 sm:py-16 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div
          ref={introRef}
          className={`lg:col-span-5 space-y-3 ${
            !reducedMotion ? `reveal-item ${introVisible ? 'is-revealed' : ''}` : ''
          }`}
        >
          <p className={`inline-flex items-center gap-2 ${tokens.kickerClass}`} style={{ color: 'var(--brand-accent)' }}>
            <span className="inline-flex items-center gap-1.5" aria-hidden="true">
              <span className="w-1.5 h-1.5 rotate-45 border border-[#D4AF37]/80 bg-gradient-to-br from-[#D4AF37] to-[#CBD5E1]" />
              <span className="inline-block w-4 h-[1.5px] rounded-full bg-gradient-to-r from-[#D4AF37] to-[#CBD5E1]" />
            </span>
            <span>{isEn ? 'Frequently Asked Questions' : 'Questions fréquentes'}</span>
          </p>
          <h2
            className={`font-display text-2xl sm:text-3xl font-bold text-balance ${tokens.headingTracking}`}
          >
            {isEn
              ? `Practical answers before visiting ${brand.shortName}`
              : `Informations pratiques avant votre visite à Ratoma`}
          </h2>
          <p className={`text-sm sm:text-base leading-relaxed ${mutedText}`}>
            {isEn
              ? 'Test-drives, paperwork verification, rental terms, and after-sales maintenance.'
              : 'Essais routiers, carte grise, formules de location et suivi entretien.'}
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-2.5">
            {faqs.length > 1 && (
              <button
                type="button"
                onClick={toggleAll}
                className={`inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 text-xs font-semibold border ${dividerClass} hover:border-[#D4AF37]/60 hover:bg-black/5 dark:hover:bg-white/5 transition-all ${tokens.radiusButton}`}
              >
                <ChevronsUpDown className="w-3.5 h-3.5 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                <span>
                  {allOpen
                    ? isEn
                      ? 'Collapse all'
                      : 'Tout réduire'
                    : isEn
                      ? 'Expand all'
                      : 'Tout développer'}
                </span>
              </button>
            )}

            <a
              href={buildWhatsAppUrl(
                contact.whatsapp,
                isEn
                  ? `Hello ${brand.shortName}, I have a question before visiting your Ratoma showroom.`
                  : `Bonjour ${brand.shortName}, j’ai une question avant de passer au showroom à Ratoma.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 text-xs font-semibold border border-white/20 transition-all hover:opacity-95 ${tokens.radiusButton}`}
              style={{
                backgroundColor: isDark ? 'var(--brand-accent)' : 'var(--brand-primary)',
                color: isDark ? 'var(--brand-on-accent)' : 'var(--brand-on-primary)',
              }}
            >
              <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{isEn ? 'Ask on WhatsApp' : 'Poser une question'}</span>
            </a>
          </div>
        </div>

        <div
          ref={faqCardRef}
          className={`relative overflow-hidden lg:col-span-7 divide-y ${dividerClass} ${cardSurface} ${tokens.radiusCard} ${tokens.shadowCard} ${
            !reducedMotion ? `reveal-item ${faqVisible ? 'is-revealed' : ''}` : ''
          }`}
          style={!reducedMotion ? { transitionDelay: '90ms' } : undefined}
        >
          <div className="absolute inset-x-0 top-0 h-[1.5px] luxe-hairline" aria-hidden="true" />
          {faqs.map((faq, idx) => {
            const isOpen = openIndices.includes(idx);
            return (
              <div
                key={faq.question}
                className={isOpen ? 'bg-black/[0.015] dark:bg-white/[0.025] transition-colors' : ''}
              >
                <button
                  type="button"
                  onClick={() => toggleIndex(idx)}
                  aria-expanded={isOpen}
                  className="w-full min-h-[56px] px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-black/[0.02] dark:hover:bg-white/[0.03] active:scale-[0.98] transition-all duration-150"
                >
                  <span className="font-display text-base sm:text-lg font-semibold leading-snug">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    style={{ color: isOpen ? '#D4AF37' : 'var(--brand-accent)' }}
                    aria-hidden="true"
                  />
                </button>
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                  aria-hidden={!isOpen}
                >
                  <div className="overflow-hidden">
                    <div
                      className={`px-5 sm:px-6 pb-5 space-y-3 text-sm sm:text-base leading-relaxed ${mutedText}`}
                    >
                      <p>{faq.answer}</p>
                      <a
                        href={buildWhatsAppUrl(
                          contact.whatsapp,
                          isEn
                            ? `Hello ${brand.shortName}, I have a question regarding: "${faq.question}"`
                            : `Bonjour ${brand.shortName}, j’ai une question au sujet de : « ${faq.question} »`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        tabIndex={isOpen ? 0 : -1}
                        className="transform-gpu inline-flex items-center gap-1.5 min-h-[40px] text-xs sm:text-sm font-semibold hover:underline active:scale-[0.97] transition-all duration-150"
                        style={{ color: isDark ? '#E8CC6E' : 'var(--brand-primary)' }}
                      >
                        <MessageCircle className="w-3.5 h-3.5 shrink-0" style={{ color: '#D4AF37' }} aria-hidden="true" />
                        <span>
                          {isEn
                            ? 'Ask a similar question on WhatsApp'
                            : 'Poser une question similaire sur WhatsApp'}
                        </span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
