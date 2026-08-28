import React from 'react';
import { Language } from '../types';
import { TRANSLATIONS, CONTACT_LINKS } from '../data/content';
import { MessageCircle, ArrowRight, ExternalLink } from 'lucide-react';

interface WhatsAppCardsProps {
  lang: Language;
}

export const WhatsAppCards: React.FC<WhatsAppCardsProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];

  return (
    <section id="whatsapp-concierge-section" className="w-full mb-6">
      {/* Header - Only Title */}
      <div className="flex items-center justify-between px-1 mb-2.5">
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-[#20a850]" />
          <h2 className="text-xs sm:text-[13px] font-bold tracking-wider uppercase text-[#665e57]">
            {t.whatsappSectionTitle}
          </h2>
        </div>
      </div>

      <div className="space-y-3">
        {t.whatsappOptions.map((opt) => {
          const waUrl = `https://wa.me/${CONTACT_LINKS.whatsappNumber}?text=${encodeURIComponent(
            opt.message
          )}`;

          return (
            <div
              key={opt.id}
              id={`wa-card-${opt.id}`}
              className="rounded-2xl bg-gradient-to-br from-white via-[#f4fbf6] to-[#eaf7ef] border border-[#c1e8cd] p-4 sm:p-4.5 shadow-xs relative overflow-hidden transition-all duration-300 hover:border-[#20a850] hover:shadow-md"
            >
              {/* Background WhatsApp Watermark */}
              <div className="absolute -right-4 -bottom-4 w-24 h-24 rounded-full bg-[#25D366]/5 pointer-events-none flex items-center justify-center">
                <MessageCircle className="w-16 h-16 text-[#20a850]/15" />
              </div>

              {/* Top Row */}
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-[#e3f7eb] border border-[#a3e4b7] flex items-center justify-center text-[#20a850] shadow-xs">
                    <MessageCircle className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-[#1f472e] block leading-tight">
                      WhatsApp Oficial
                    </span>
                    <span className="text-[10.5px] text-[#4d7a5e] font-mono">
                      {CONTACT_LINKS.whatsappDisplay}
                    </span>
                  </div>
                </div>

                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#dcf5e3] text-[#1b753a] border border-[#b2e8c2]">
                  {opt.badge}
                </span>
              </div>

              {/* Title & Subtitle */}
              <div className="my-2">
                <h3 className="text-xs sm:text-[13.5px] font-bold text-[#1a3825] uppercase tracking-wide">
                  {opt.title}
                </h3>
                <p className="text-[12px] leading-relaxed text-[#3a6048] mt-1 font-normal">
                  {opt.subtitle}
                </p>
              </div>

              {/* Clickable note about orders placed on Digital Menu */}
              <a
                id={`btn-menu-notice-${opt.id}`}
                href={CONTACT_LINKS.menuUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Abrir Cardápio Digital"
                className="group/notice my-2 px-3 py-2 rounded-xl bg-white/95 hover:bg-[#eef9f2] border border-[#b9e5c5] hover:border-[#20a850] text-[11.5px] text-[#1f472e] flex items-center justify-between gap-2 transition-all shadow-xs"
              >
                <div className="flex items-center gap-1.5 text-left">
                  <span className="text-xs shrink-0">💡</span>
                  <span className="font-semibold underline decoration-dotted decoration-[#20a850]/50 group-hover/notice:text-[#18753a]">
                    {lang === 'pt'
                      ? 'Pedidos são realizados exclusivamente pelo Cardápio Digital.'
                      : 'Pedidos são realizados exclusivamente pelo Cardápio Digital.'}
                  </span>
                </div>
                <ExternalLink className="w-3 h-3 text-[#20a850] shrink-0 opacity-70 group-hover/notice:opacity-100 transition-opacity" />
              </a>

              {/* Action Button */}
              <a
                id={`btn-chat-${opt.id}`}
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full mt-2 py-2.5 px-3 rounded-xl bg-[#20a850] hover:bg-[#1a8a42] text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-xs transition-all group"
              >
                <span>{lang === 'pt' ? 'Tirar Dúvidas no WhatsApp' : 'Chat on WhatsApp'}</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          );
        })}
      </div>
    </section>
  );
};
