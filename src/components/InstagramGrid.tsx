import React from 'react';
import { Language } from '../types';
import { TRANSLATIONS, CONTACT_LINKS } from '../data/content';
import { Instagram, Heart, MessageCircle, ExternalLink, Bookmark } from 'lucide-react';

interface InstagramGridProps {
  lang: Language;
}

export const InstagramGrid: React.FC<InstagramGridProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];

  const instaPosts = [
    {
      id: 'post-1',
      image: 'https://i.ibb.co/PGtBqNSW/pao.png',
      url: 'https://www.instagram.com/p/DZMBwH8Mv4q/',
      likes: '342',
      tag: '#PaoDeQueijo',
    },
    {
      id: 'post-2',
      image: 'https://i.ibb.co/S4GXwmqW/abt.png',
      url: 'https://www.instagram.com/p/DFtk2Tlscpt/?img_index=1',
      likes: '489',
      tag: '#ValaciosSweets',
    },
    {
      id: 'post-3',
      image: 'https://i.ibb.co/p6ZtddPf/vid.jpg',
      url: 'https://www.instagram.com/reel/DE8cfMAJH3v/',
      likes: '512',
      tag: '#DocesFinos',
    },
  ];

  return (
    <section id="instagram-showcase-section" className="w-full mb-6">
      {/* Header */}
      <div className="flex items-center justify-between px-1 mb-2.5">
        <div className="flex items-center gap-1.5">
          <Instagram className="w-4 h-4 text-[#23201d]" />
          <h2 className="text-xs sm:text-[13px] font-bold tracking-wider uppercase text-[#5c544d]">
            @VALACIO_SWEET
          </h2>
        </div>
        <a
          href={CONTACT_LINKS.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[11.5px] font-bold text-[#23201d] hover:underline flex items-center gap-0.5"
        >
          <span>Instagram</span>
          <ExternalLink className="w-2.5 h-2.5" />
        </a>
      </div>

      {/* 3 Photos Row */}
      <div className="grid grid-cols-3 gap-2 mb-3">
        {instaPosts.map((post) => (
          <a
            key={post.id}
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative aspect-[3/4] rounded-xl overflow-hidden bg-[#faf5f0] border border-[#ded5cb] block shadow-xs"
          >
            <img
              src={post.image}
              alt="Valacio's Sweets Post"
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent flex flex-col justify-end p-1.5 text-white">
              <div className="flex items-center justify-between text-[10px] text-white/95">
                <span className="flex items-center gap-0.5 font-medium">
                  <Heart className="w-2.5 h-2.5 text-white fill-white" />
                  <span>{post.likes}</span>
                </span>
                <Bookmark className="w-2.5 h-2.5 opacity-90" />
              </div>
            </div>
          </a>
        ))}
      </div>

      {/* Follow Button */}
      <a
        id="btn-follow-instagram"
        href={CONTACT_LINKS.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full py-2.5 px-4 rounded-xl bg-[#23201d] hover:bg-[#383430] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-xs transition-all"
      >
        <Instagram className="w-4 h-4 text-[#f4ecd8]" />
        <span>{t.followButton}</span>
      </a>
    </section>
  );
};
