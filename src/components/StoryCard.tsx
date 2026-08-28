import React from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/content';
import { Sparkles, Palette, Heart, Award, ChevronRight } from 'lucide-react';

interface StoryCardProps {
  lang: Language;
  onOpenBioModal: () => void;
}

export const StoryCard: React.FC<StoryCardProps> = ({
  lang,
  onOpenBioModal,
}) => {
  const t = TRANSLATIONS[lang];

  const pillarIcons: Record<string, React.ReactNode> = {
    Sparkles: <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />,
    Palette: <Palette className="w-3.5 h-3.5 text-[#23201d]" />,
    Heart: <Heart className="w-3.5 h-3.5 text-[#23201d] fill-[#23201d]" />,
    Award: <Award className="w-3.5 h-3.5 text-[#1e9949]" />,
  };

  return (
    <div id="story-highlight-card" className="w-full mb-6">
      <div className="rounded-2xl bg-gradient-to-br from-white via-[#faf7f2] to-[#f4eee4] border border-[#ded5cb] p-4 sm:p-5 shadow-xs relative overflow-hidden">
        {/* Decorative corner accent */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#d4af37]/10 rounded-full blur-2xl pointer-events-none" />

        {/* Header Tag with Brazilian / Minas heritage */}
        <div className="flex items-center gap-2 mb-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#23201d] text-[#f4ecd8] border border-[#3d3733] shadow-xs">
            <span className="text-xs">🇧🇷</span>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#f4ecd8]">
              {t.storyQuote.headline}
            </span>
          </div>
        </div>

        {/* Text */}
        <p className="text-[13px] leading-relaxed text-[#5c544d] mb-3.5 font-normal">
          {t.storyQuote.text}
        </p>

        {/* 4 Pillars Grid (Sabor, Criatividade, Dedicação, Excelência) */}
        <div className="grid grid-cols-2 gap-2 mb-3.5">
          {t.pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="p-2.5 rounded-xl bg-white/90 border border-[#e2dad2] flex flex-col justify-start shadow-xs"
            >
              <div className="flex items-center gap-1.5 mb-1">
                {pillarIcons[pillar.icon] || <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />}
                <span className="text-[11.5px] font-bold text-[#23201d] tracking-tight">
                  {pillar.title}
                </span>
              </div>
              <p className="text-[11px] leading-snug text-[#6b625b]">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

        {/* Action to read full bio */}
        <button
          id="btn-story-full"
          type="button"
          onClick={onOpenBioModal}
          className="w-full py-2.5 px-3 rounded-xl bg-white hover:bg-[#23201d] text-[#23201d] hover:text-white border border-[#ded5cb] text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-xs"
        >
          <span>{t.readMore}</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
