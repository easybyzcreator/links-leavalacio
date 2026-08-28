import React from 'react';
import { Language } from '../types';
import { TRANSLATIONS, CONTACT_LINKS } from '../data/content';
import { UtensilsCrossed, ArrowRight, Sparkles, ExternalLink } from 'lucide-react';

interface HeroActionCardProps {
  lang: Language;
}

export const HeroActionCard: React.FC<HeroActionCardProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];

  return (
    <div id="hero-menu-card" className="w-full mb-5">
      <a
        id="link-cardapio-digital"
        href={CONTACT_LINKS.menuUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative block w-full rounded-2xl bg-gradient-to-br from-white via-[#faf7f2] to-[#f4eee4] p-4 sm:p-5 border-2 border-[#ded5cb] shadow-sm overflow-hidden transition-all duration-300 hover:border-[#2d2926] hover:shadow-md hover:-translate-y-0.5"
      >
        {/* Shimmer Effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" />

        {/* Top Tag */}
        <div className="flex items-center justify-between mb-2.5">
          <span className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full text-[11px] font-bold tracking-wide uppercase bg-[#23201d] text-[#f4ecd8] border border-[#3d3733]">
            <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />
            <span>{t.mainCta.tag}</span>
          </span>
          <span className="flex items-center gap-1.5 text-[11.5px] font-semibold text-[#1e9949]">
            <span className="w-2 h-2 rounded-full bg-[#1e9949] animate-pulse"></span>
            <span>Online</span>
          </span>
        </div>

        {/* Content Row */}
        <div className="flex items-start sm:items-center gap-3.5 mt-1">
          {/* Icon Circle */}
          <div className="w-12 h-12 sm:w-13 sm:h-13 rounded-2xl bg-gradient-to-br from-[#2d2926] to-[#1a1816] flex-shrink-0 flex items-center justify-center text-[#f7e4b2] shadow-md group-hover:scale-105 transition-transform duration-300">
            <UtensilsCrossed className="w-6 h-6" />
          </div>

          {/* Text Info - No ellipsis / Full readable lines */}
          <div className="flex-1 min-w-0 pr-1">
            <h3 className="text-[15.5px] sm:text-[17px] font-bold text-[#23201d] leading-snug group-hover:text-black transition-colors">
              {t.mainCta.title}
            </h3>
            <p className="text-[13px] leading-relaxed text-[#5c544d] mt-1 font-normal">
              {t.mainCta.description}
            </p>
          </div>

          {/* Arrow Circle */}
          <div className="w-9 h-9 rounded-full bg-white text-[#23201d] flex-shrink-0 flex items-center justify-center group-hover:bg-[#23201d] group-hover:text-white group-hover:translate-x-1 transition-all duration-300 shadow-xs border border-[#ded5cb] self-center">
            <ArrowRight className="w-4 h-4" />
          </div>
        </div>

        {/* Bottom Sub-bar */}
        <div className="mt-3.5 pt-2.5 border-t border-[#e2dad2] flex items-center justify-between text-xs">
          <span className="font-mono font-medium text-[#7a6f66]">leavalacio.vercel.app</span>
          <span className="inline-flex items-center gap-1 font-bold text-[#23201d] group-hover:text-black transition-colors">
            {t.mainCta.buttonText}
            <ExternalLink className="w-3.5 h-3.5" />
          </span>
        </div>
      </a>
    </div>
  );
};
