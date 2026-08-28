import React from 'react';
import { Language } from '../types';
import { CONTACT_LINKS } from '../data/content';
import { ShoppingBag, ExternalLink } from 'lucide-react';

interface HeaderProps {
  lang: Language;
  onSelectLang: (lang: Language) => void;
  onOpenQr?: () => void;
  onShare?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  onSelectLang,
}) => {
  return (
    <header id="app-header" className="w-full flex items-center justify-between py-2 px-1 mb-2">
      {/* 2 Language selector buttons */}
      <div id="language-selector-group" className="flex items-center gap-0.5 bg-white/95 backdrop-blur-md p-0.5 rounded-full border border-[#ded5cb] shadow-xs">
        <button
          id="btn-lang-pt"
          type="button"
          onClick={() => onSelectLang('pt')}
          className={`flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold tracking-wide transition-all duration-200 ${
            lang === 'pt'
              ? 'bg-[#23201d] text-white shadow-xs scale-100'
              : 'text-[#6b625b] hover:text-[#23201d] hover:bg-[#f5f1eb]'
          }`}
          aria-label="Selecionar idioma Português"
        >
          <span className="text-[9.5px] opacity-80 font-black uppercase">BR</span>
          <span>PT</span>
        </button>

        <button
          id="btn-lang-en"
          type="button"
          onClick={() => onSelectLang('en')}
          className={`flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold tracking-wide transition-all duration-200 ${
            lang === 'en'
              ? 'bg-[#23201d] text-white shadow-xs scale-100'
              : 'text-[#6b625b] hover:text-[#23201d] hover:bg-[#f5f1eb]'
          }`}
          aria-label="Select English language"
        >
          <span className="text-[9.5px] opacity-80 font-black uppercase">US</span>
          <span>EN</span>
        </button>
      </div>

      {/* Fazer Pedido Tag Button linking to Digital Menu */}
      <a
        id="btn-header-order-tag"
        href={CONTACT_LINKS.menuUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#23201d] hover:bg-[#383430] text-white text-[11px] font-bold shadow-xs hover:shadow-sm transition-all duration-200 hover:scale-[1.02] active:scale-95"
      >
        <ShoppingBag className="w-3 h-3 text-[#f2e6cf]" />
        <span>{lang === 'pt' ? 'Fazer Pedido' : 'Order Now'}</span>
        <ExternalLink className="w-2.5 h-2.5 opacity-80" />
      </a>
    </header>
  );
};

