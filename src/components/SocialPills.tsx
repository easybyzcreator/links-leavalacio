import React from 'react';
import { Language } from '../types';
import { CONTACT_LINKS, TRANSLATIONS } from '../data/content';
import { Instagram, Facebook, MessageCircle, UtensilsCrossed } from 'lucide-react';

interface SocialPillsProps {
  lang: Language;
}

export const SocialPills: React.FC<SocialPillsProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];

  const waUrl = `https://wa.me/${CONTACT_LINKS.whatsappNumber}?text=${encodeURIComponent(
    lang === 'pt'
      ? 'Olá Lea, estava navegando no seu link do insta e gostaria de tirar uma duvida com você.'
      : 'Hello Lea, I was browsing your Instagram link and would like to ask you a question.'
  )}`;

  const socials = [
    {
      id: 'social-instagram',
      name: 'Instagram',
      handle: t.socialLabels.instagramHandle,
      url: CONTACT_LINKS.instagramUrl,
      icon: Instagram,
    },
    {
      id: 'social-whatsapp',
      name: 'WhatsApp',
      handle: CONTACT_LINKS.whatsappDisplay,
      url: waUrl,
      icon: MessageCircle,
    },
    {
      id: 'social-facebook',
      name: 'Facebook',
      handle: 'Valacio\'s Sweets',
      url: CONTACT_LINKS.facebookUrl,
      icon: Facebook,
    },
    {
      id: 'social-menu',
      name: t.socialLabels.menu,
      handle: 'leavalacio.vercel.app',
      url: CONTACT_LINKS.menuUrl,
      icon: UtensilsCrossed,
    },
  ];

  return (
    <div id="social-icons-bar" className="w-full flex items-center justify-center gap-3.5 py-1 mb-8 sm:mb-9">
      {socials.map((item) => {
        const IconComponent = item.icon;
        return (
          <a
            key={item.id}
            id={item.id}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            title={`${item.name} - ${item.handle}`}
            className="w-11 h-11 rounded-full bg-gradient-to-br from-[#2d2926] via-[#23201d] to-[#181614] text-[#d4af37] flex items-center justify-center border border-[#d4af37]/45 shadow-sm transition-all duration-300 hover:scale-110 hover:border-[#d4af37] hover:text-[#fbf0cf] hover:shadow-[0_0_14px_rgba(212,175,55,0.35)] cursor-pointer"
          >
            <IconComponent className="w-5 h-5" />
          </a>
        );
      })}
    </div>
  );
};
