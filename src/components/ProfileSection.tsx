import React from 'react';
import { Language } from '../types';
import { ASSETS, TRANSLATIONS } from '../data/content';
import { Cake, Heart, ChevronRight, MapPin } from 'lucide-react';

interface ProfileSectionProps {
  lang: Language;
  onOpenBioModal: () => void;
}

export const ProfileSection: React.FC<ProfileSectionProps> = ({
  lang,
  onOpenBioModal,
}) => {
  const t = TRANSLATIONS[lang];

  return (
    <section id="profile-section" className="w-full flex flex-col items-center text-center pt-4 sm:pt-5 pb-3">
      {/* Avatar Container with subtle elegant badge */}
      <div id="avatar-container" className="relative mb-2 sm:mb-2.5 group cursor-pointer" onClick={onOpenBioModal}>
        <div className="w-40 h-40 sm:w-44 sm:h-44 rounded-full p-2 bg-gradient-to-tr from-[#2d2926] via-[#d4af37] to-[#8c827a] shadow-lg relative overflow-visible transition-transform duration-300 group-hover:scale-105">
          <div className="w-full h-full rounded-full overflow-hidden bg-[#fdfbf7] flex items-center justify-center border-2 border-white">
            <img
              id="chef-avatar-img"
              src={ASSETS.juPhoto}
              alt="Chef Lea Valacio"
              className="w-full h-full object-cover object-top scale-110 translate-y-1"
              loading="eager"
            />
          </div>
        </div>

        {/* Small Floating Confectionery / Cupcake Badge */}
        <div className="absolute bottom-1 right-2 bg-gradient-to-br from-[#2d2926] to-[#1a1817] text-[#f7e4b2] p-2 rounded-full border-2 border-white shadow-md flex items-center justify-center">
          <Cake className="w-4 h-4" />
        </div>
      </div>

      {/* Main Brand Logo */}
      <div id="brand-logo-container" className="w-full max-w-[275px] sm:max-w-[310px] mb-2 px-1">
        <img
          id="brand-logo-img"
          src={ASSETS.logo}
          alt="Valacio's Sweets Party & Bites"
          className="w-full h-auto drop-shadow-sm mx-auto object-contain transition-transform duration-300 hover:scale-[1.02]"
        />
      </div>

      {/* Chef Title & Location Badges */}
      <div className="flex flex-wrap items-center justify-center gap-1.5 mb-2.5">
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-white text-[#2d2926] border border-[#e2dad2] shadow-xs">
          <Heart className="w-3 h-3 text-[#2d2926] fill-[#2d2926]" />
          <span>Lea Valacio • {t.chefBadge}</span>
        </span>
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-white text-[#5c544d] border border-[#e2dad2] shadow-xs">
          <MapPin className="w-3 h-3 text-[#2d2926]" />
          <span>{t.locationBadge}</span>
        </span>
      </div>

      {/* Requested Bio Space in Top */}
      <div id="top-bio-brief" className="w-full max-w-sm px-3 mb-1.5">
        <p className="text-[13.5px] leading-relaxed text-[#3d3733] font-medium italic">
          &ldquo;{t.bioIntro}&rdquo;
        </p>
      </div>

      {/* Interactive Button to Learn Who She Is */}
      <button
        id="btn-learn-more-bio"
        type="button"
        onClick={onOpenBioModal}
        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2d2926] hover:text-black bg-white hover:bg-[#f7f5f0] px-3.5 py-1.5 rounded-full border border-[#ded5cb] transition-all duration-200 group shadow-xs mt-1"
      >
        <span>{t.readMore}</span>
        <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 text-[#2d2926]" />
      </button>
    </section>
  );
};
