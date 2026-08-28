import React from 'react';
import { Language, ProductItem } from '../types';
import { TRANSLATIONS, CONTACT_LINKS } from '../data/content';
import { Sparkles, MessageCircle, ExternalLink } from 'lucide-react';

interface ProductSectionProps {
  lang: Language;
  onSelectProduct: (product: ProductItem) => void;
}

export const ProductSection: React.FC<ProductSectionProps> = ({
  lang,
  onSelectProduct,
}) => {
  const t = TRANSLATIONS[lang];

  return (
    <section id="products-section" className="w-full mb-6">
      {/* Section Header */}
      <div className="flex items-center justify-between px-1 mb-3">
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-[#23201d]" />
          <h2 className="text-xs sm:text-[13px] font-bold tracking-wider uppercase text-[#5c544d]">
            {t.productsTitle}
          </h2>
        </div>
        <span className="text-[11px] font-semibold text-[#8c827a]">
          {lang === 'pt' ? 'Artesanal' : 'Handmade'}
        </span>
      </div>

      {/* Product Cards Grid */}
      <div
        id="products-carousel"
        className="grid grid-cols-2 gap-3"
      >
        {t.products.map((product) => {
          return (
            <div
              key={product.id}
              id={`product-card-${product.id}`}
              className="group relative flex flex-col justify-between rounded-2xl bg-white border border-[#ded5cb] overflow-hidden shadow-xs transition-all duration-300 hover:border-[#23201d] hover:shadow-md hover:-translate-y-1"
            >
              {/* Product Image Cover */}
              <div
                className="relative w-full aspect-[4/3] overflow-hidden bg-[#faf5f0] cursor-pointer"
                onClick={() => onSelectProduct(product)}
              >
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />

                {/* Badge */}
                {product.badge && (
                  <div className="absolute top-2 left-2">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-[#23201d] text-[#f4ecd8] shadow-xs">
                      <Sparkles className="w-2.5 h-2.5 text-[#d4af37]" />
                      {product.badge}
                    </span>
                  </div>
                )}
              </div>

              {/* Product Info */}
              <div className="p-3 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold text-[#8c827a] uppercase tracking-wider block mb-1">
                    {product.category}
                  </span>
                  <h3
                    onClick={() => onSelectProduct(product)}
                    className="text-xs sm:text-[13px] font-bold text-[#23201d] leading-tight mb-1 group-hover:text-black transition-colors line-clamp-2 cursor-pointer"
                  >
                    {product.title}
                  </h3>
                  <p className="text-[11.5px] text-[#5c544d] line-clamp-2 leading-relaxed mb-2.5">
                    {product.description}
                  </p>
                </div>

                {/* Action Button - Only 'Ver Detalhes' */}
                <div className="pt-2 border-t border-[#f0eae1]">
                  <button
                    id={`btn-details-${product.id}`}
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="w-full py-2 px-2.5 rounded-xl bg-[#f7f4ee] hover:bg-[#23201d] text-[#23201d] hover:text-white border border-[#ded5cb] text-[11.5px] font-bold flex items-center justify-center gap-1.5 transition-all shadow-xs"
                  >
                    <span>{t.viewDetails}</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
