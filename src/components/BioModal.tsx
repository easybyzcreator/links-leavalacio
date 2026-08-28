import React from 'react';
import { Language } from '../types';
import { TRANSLATIONS, ASSETS, CONTACT_LINKS } from '../data/content';
import { X, Sparkles, ExternalLink } from 'lucide-react';

interface BioModalProps {
  isOpen: boolean;
  lang: Language;
  onClose: () => void;
}

export const BioModal: React.FC<BioModalProps> = ({
  isOpen,
  lang,
  onClose,
}) => {
  if (!isOpen) return null;

  const t = TRANSLATIONS[lang];
  const bio = t.bioModal;

  return (
    <div
      id="bio-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="bio-modal-content"
        className="relative w-full max-w-md max-h-[90vh] overflow-y-auto bg-white border border-[#ded5cb] rounded-3xl p-5 sm:p-6 shadow-2xl text-[#5c544d] no-scrollbar"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          id="btn-close-bio-modal"
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#f7f4ee] hover:bg-[#23201d] text-[#23201d] hover:text-white flex items-center justify-center border border-[#ded5cb] transition-colors"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Top Chef Image & Banner */}
        <div className="flex flex-col items-center text-center mb-5">
          <div className="w-24 h-24 rounded-full p-1 bg-gradient-to-tr from-[#2d2926] via-[#d4af37] to-[#8c827a] shadow-md mb-3">
            <div className="w-full h-full rounded-full overflow-hidden bg-[#faf7f2]">
              <img
                src={ASSETS.juPhoto}
                alt="Chef Lea Valacio"
                className="w-full h-full object-cover object-top scale-110"
              />
            </div>
          </div>

          <span className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full text-xs font-bold bg-[#23201d] text-[#f4ecd8] border border-[#3d3733] mb-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />
            <span>Valacio's Sweets</span>
          </span>

          <h2 className="text-xl font-bold text-[#23201d] tracking-tight">
            {bio.title}
          </h2>
          <p className="text-xs text-[#7a6f66] font-serif-display italic font-semibold">
            {bio.subtitle}
          </p>
        </div>

        {/* Story Paragraphs */}
        <div className="space-y-3 text-xs sm:text-[13px] leading-relaxed text-[#5c544d]">
          <p className="font-semibold text-[#23201d]">
            {bio.p1}
          </p>
          <p>
            {bio.p2}
          </p>

          {/* Highlight Quote Box */}
          <div className="p-3.5 rounded-2xl bg-[#faf7f2] border-l-4 border-[#23201d] my-3">
            <p className="text-[12px] italic text-[#23201d] font-medium leading-snug">
              &ldquo;De Lavras a Carmo do Paranaíba, meu amor pela confeitaria nasceu no coração do Brasil.&rdquo;
            </p>
          </div>

          <p>
            {bio.p3}
          </p>
          <p>
            {bio.p4}
          </p>
        </div>

        {/* 4 Pillars Summary */}
        <div className="mt-5 pt-4 border-t border-[#f0eae1]">
          <h4 className="text-xs font-bold text-[#23201d] uppercase tracking-wider mb-2.5">
            {lang === 'pt' ? 'Nossos Pilares:' : 'Our Core Values:'}
          </h4>
          <div className="grid grid-cols-2 gap-2">
            {t.pillars.map((p) => (
              <div key={p.title} className="p-2 rounded-xl bg-[#faf7f2] border border-[#ded5cb]">
                <span className="text-[11px] font-bold text-[#23201d] block">
                  • {p.title}
                </span>
                <span className="text-[10.5px] text-[#6b625b] leading-tight block">
                  {p.description}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 pt-4 border-t border-[#f0eae1] flex flex-col gap-2">
          <a
            href={CONTACT_LINKS.menuUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 px-4 rounded-xl bg-[#23201d] hover:bg-[#383430] text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-xs transition-all"
          >
            <span>{t.mainCta.buttonText}</span>
            <ExternalLink className="w-4 h-4" />
          </a>

          <button
            id="btn-bottom-close-bio-modal"
            type="button"
            onClick={onClose}
            className="w-full py-2.5 px-4 rounded-xl bg-[#f7f4ee] hover:bg-[#eae3d8] text-[#5c544d] hover:text-[#23201d] text-xs font-bold flex items-center justify-center gap-1.5 border border-[#ded5cb] transition-all cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
            <span>{lang === 'pt' ? 'Fechar Janela' : 'Close Window'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
