import React, { useState, useEffect } from 'react';
import { Language, ProductItem } from './types';
import { TRANSLATIONS, CONTACT_LINKS } from './data/content';
import { Header } from './components/Header';
import { ProfileSection } from './components/ProfileSection';
import { SocialPills } from './components/SocialPills';
import { HeroActionCard } from './components/HeroActionCard';
import { ProductSection } from './components/ProductSection';
import { StoryCard } from './components/StoryCard';
import { WhatsAppCards } from './components/WhatsAppCards';
import { InstagramGrid } from './components/InstagramGrid';
import { BioModal } from './components/BioModal';
import { ProductDetailModal } from './components/ProductDetailModal';
import { QrCodeModal } from './components/QrCodeModal';
import { Footer } from './components/Footer';
import { Check, Sparkles } from 'lucide-react';

export default function App() {
  const [lang, setLang] = useState<Language>('pt');
  const [isBioOpen, setIsBioOpen] = useState<boolean>(false);
  const [isQrOpen, setIsQrOpen] = useState<boolean>(false);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Load language preference from browser or default to pt
  useEffect(() => {
    try {
      const savedLang = localStorage.getItem('valacios_lang') as Language;
      if (savedLang === 'pt' || savedLang === 'en') {
        setLang(savedLang);
      }
    } catch {
      // ignore
    }
  }, []);

  const handleSelectLang = (newLang: Language) => {
    setLang(newLang);
    try {
      localStorage.setItem('valacios_lang', newLang);
    } catch {
      // ignore
    }
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const handleShare = async () => {
    const shareData = {
      title: "Valacio's Sweets | Party & Bites",
      text:
        lang === 'pt'
          ? "Conheça o cardápio e os doces artesanais da Valacio's Sweets por Lea Valacio!"
          : "Discover Valacio's Sweets artisan cakes, sweets and Brazilian bites by Chef Lea Valacio!",
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        // User cancelled or not supported
        if ((err as Error).name !== 'AbortError') {
          copyToClipboard();
        }
      }
    } else {
      copyToClipboard();
    }
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast(TRANSLATIONS[lang].copiedToast);
    } catch {
      showToast(window.location.href);
    }
  };

  return (
    <div
      id="app-root-container"
      className="min-h-screen w-full bg-[#f4ede4] sm:bg-[#ede5da] text-[#23201d] flex justify-center items-start sm:py-6 selection:bg-[#23201d] selection:text-white relative overflow-x-hidden"
    >
      {/* Background Ambience / Soft Warm Ambient Lighting */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {/* Soft warm champagne top glow */}
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[750px] h-[550px] bg-gradient-to-b from-[#fbf8f3]/90 via-[#f5ede2]/50 to-transparent blur-3xl" />
        {/* Subtle warm center ambient glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-[#d4af37]/5 blur-3xl rounded-full" />
        {/* Soft warm bottom glow */}
        <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-[650px] h-[450px] bg-[#e8ded0]/60 blur-3xl" />
      </div>

      {/* Centered Mobile Device Frame with Elegant Contour */}
      <main
        id="main-mobile-wrapper"
        className="w-full max-w-[440px] min-h-screen sm:min-h-0 bg-[#faf7f2] relative z-10 px-4 sm:px-5 py-5 flex flex-col items-center rounded-none sm:rounded-[42px] border-y sm:border-2 border-[#ded5cb] shadow-none sm:shadow-[0_0_35px_rgba(35,32,29,0.08),0_20px_50px_rgba(35,32,29,0.06)] sm:ring-4 sm:ring-[#ded5cb]/40 transition-all"
      >
        {/* Top Header with 2 Language Switcher Buttons & Tools */}
        <Header
          lang={lang}
          onSelectLang={handleSelectLang}
          onOpenQr={() => setIsQrOpen(true)}
          onShare={handleShare}
        />

        {/* Profile / Avatar / Brand Logo / Top Bio Space */}
        <ProfileSection
          lang={lang}
          onOpenBioModal={() => setIsBioOpen(true)}
        />

        {/* Social Icons Bar (Instagram, WhatsApp, Facebook, Menu) */}
        <SocialPills lang={lang} />

        {/* Highlight Hero Action Card: Cardápio Digital & Faça seu Pedido */}
        <HeroActionCard lang={lang} />

        {/* Product Specialties Carousel / Grid */}
        <ProductSection
          lang={lang}
          onSelectProduct={(prod) => setSelectedProduct(prod)}
        />

        {/* Story / Minas Heritage & 4 Pillars Card */}
        <StoryCard
          lang={lang}
          onOpenBioModal={() => setIsBioOpen(true)}
        />

        {/* Direct WhatsApp Concierge Cards */}
        <WhatsAppCards lang={lang} />

        {/* Instagram Grid Showcase */}
        <InstagramGrid lang={lang} />

        {/* Footer with Easy Byz Creator Logo */}
        <Footer lang={lang} />
      </main>

      {/* Full Bio Modal */}
      <BioModal
        isOpen={isBioOpen}
        lang={lang}
        onClose={() => setIsBioOpen(false)}
      />

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={selectedProduct}
        lang={lang}
        onClose={() => setSelectedProduct(null)}
      />

      {/* QR Code Modal */}
      <QrCodeModal
        isOpen={isQrOpen}
        lang={lang}
        onClose={() => setIsQrOpen(false)}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div
          id="toast-notification"
          className="fixed bottom-6 z-50 px-4 py-2.5 rounded-full bg-[#23201d] text-white border border-[#ded5cb] shadow-2xl flex items-center gap-2 text-xs font-semibold animate-in slide-in-from-bottom-4 duration-200"
        >
          <Check className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
