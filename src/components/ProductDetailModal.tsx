import React from 'react';
import { Language, ProductItem } from '../types';
import { TRANSLATIONS, CONTACT_LINKS } from '../data/content';
import { X, MessageCircle, ExternalLink, Sparkles } from 'lucide-react';

interface ProductDetailModalProps {
  product: ProductItem | null;
  lang: Language;
  onClose: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  lang,
  onClose,
}) => {
  if (!product) return null;

  const t = TRANSLATIONS[lang];
  const waUrl = `https://wa.me/${CONTACT_LINKS.whatsappNumber}?text=${encodeURIComponent(
    product.whatsappMessage || (lang === 'pt'
      ? 'Olá Lea, estava navegando no seu link do insta e gostaria de tirar uma duvida com você.'
      : 'Hello Lea, I was browsing your Instagram link and would like to ask you a question.')
  )}`;

  return (
    <div
      id="product-detail-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="product-detail-modal-content"
        className="relative w-full max-w-sm overflow-hidden bg-white border border-[#ded5cb] rounded-3xl shadow-2xl text-[#5c544d]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          id="btn-close-product-modal"
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center backdrop-blur-sm border border-white/20 transition-colors"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Cover Image */}
        <div className="relative w-full h-48 bg-[#faf5f0] overflow-hidden">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

          {product.badge && (
            <div className="absolute bottom-3 left-3">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-[#23201d] text-[#f4ecd8] shadow-xs">
                <Sparkles className="w-3 h-3 text-[#d4af37]" />
                {product.badge}
              </span>
            </div>
          )}
        </div>

        {/* Details Content */}
        <div className="p-5">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#8c827a] block mb-1">
            {product.category}
          </span>
          <h3 className="text-lg font-bold text-[#23201d] mb-1.5">
            {product.title}
          </h3>
          <p className="text-xs sm:text-[13px] leading-relaxed text-[#5c544d] mb-3.5">
            {product.description}
          </p>

          {product.tagline && (
            <div className="p-2.5 rounded-xl bg-[#faf7f2] border border-[#ded5cb] mb-4">
              <span className="text-xs text-[#23201d] italic block text-center font-medium">
                &ldquo;{product.tagline}&rdquo;
              </span>
            </div>
          )}

          {/* Action CTAs */}
          <div className="space-y-2">
            <a
              id="btn-order-online-modal"
              href={CONTACT_LINKS.menuUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-4 rounded-xl bg-[#23201d] hover:bg-[#383430] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-xs transition-all"
            >
              <span>{t.orderOnMenu}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <a
              id="btn-inquiry-wa-modal"
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2 px-4 rounded-xl bg-[#e3f7eb] hover:bg-[#20a850] text-[#1b753a] hover:text-white border border-[#a3e4b7] text-xs font-bold flex items-center justify-center gap-2 transition-all"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>{lang === 'pt' ? 'Dúvidas no WhatsApp' : 'Questions on WhatsApp'}</span>
            </a>

            <button
              id="btn-close-product-modal-bottom"
              type="button"
              onClick={onClose}
              className="w-full py-2 px-4 rounded-xl bg-[#f7f4ee] hover:bg-[#eae3d8] text-[#5c544d] hover:text-[#23201d] text-xs font-bold flex items-center justify-center gap-1.5 border border-[#ded5cb] transition-all cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span>{lang === 'pt' ? 'Fechar' : 'Close'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
