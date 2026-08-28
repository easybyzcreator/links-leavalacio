import React from 'react';
import { Language } from '../types';
import { TRANSLATIONS, ASSETS, CONTACT_LINKS } from '../data/content';
import { Heart } from 'lucide-react';

interface FooterProps {
  lang: Language;
}

export const Footer: React.FC<FooterProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  const year = new Date().getFullYear();

  return (
    <footer id="app-footer" className="w-full pt-8 pb-10 flex flex-col items-center text-center">
      {/* Brand Small Note */}
      <div className="flex items-center justify-center gap-1.5 text-xs text-[#6b625b] mb-9">
        <span>Feito com</span>
        <Heart className="w-3.5 h-3.5 text-[#2d2926] fill-[#2d2926]" />
        <span>por Valacio's Sweets</span>
      </div>

      {/* Developed By Section */}
      <div id="developed-by-container" className="flex flex-col items-center">
        <span className="text-[11px] font-bold tracking-[0.25em] text-[#8c827a] uppercase mb-2">
          {t.devBy}
        </span>

        <a
          id="link-easybyzcreator"
          href={CONTACT_LINKS.ebcUrl}
          target="_blank"
          rel="noopener noreferrer"
          title="Easy Byz Creator - www.easybyzcreator.com"
          className="group block p-2 rounded-2xl transition-all duration-300 hover:scale-105"
        >
          <img
            id="ebc-logo-img"
            src={ASSETS.ebcLogo}
            alt="Easy Byz Creator"
            className="w-28 sm:w-32 h-auto object-contain mx-auto transition-opacity group-hover:opacity-90 drop-shadow-sm"
          />
        </a>
      </div>

      {/* Copyright */}
      <p className="text-[10.5px] text-[#9c7b72] mt-3.5 font-normal">
        © {year} Valacio's Sweets Party & Bites. All rights reserved.
      </p>
    </footer>
  );
};
