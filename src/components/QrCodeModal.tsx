import React, { useState } from 'react';
import { Language } from '../types';
import { TRANSLATIONS, ASSETS, CONTACT_LINKS } from '../data/content';
import { X, Copy, Check, QrCode } from 'lucide-react';

interface QrCodeModalProps {
  isOpen: boolean;
  lang: Language;
  onClose: () => void;
}

export const QrCodeModal: React.FC<QrCodeModalProps> = ({
  isOpen,
  lang,
  onClose,
}) => {
  const [copied, setCopied] = useState(false);
  if (!isOpen) return null;

  const t = TRANSLATIONS[lang];
  const currentUrl = typeof window !== 'undefined' ? window.location.href : 'https://valacios-sweets.app';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      console.error('Failed to copy: ', err);
    }
  };

  // Google Chart QR code or quick QR service image for 100% reliability
  const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(
    currentUrl
  )}&bgcolor=ffffff&color=211b19&margin=1`;

  return (
    <div
      id="qr-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="qr-modal-content"
        className="relative w-full max-w-xs bg-white border border-[#ded5cb] rounded-3xl p-6 shadow-2xl text-center text-[#5c544d]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          id="btn-close-qr-modal"
          type="button"
          onClick={onClose}
          className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-[#f7f4ee] hover:bg-[#23201d] text-[#23201d] hover:text-white flex items-center justify-center border border-[#ded5cb] transition-colors"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#2d2926] to-[#1a1816] text-[#f4ecd8] flex items-center justify-center mx-auto mb-3 shadow-md">
          <QrCode className="w-6 h-6" />
        </div>

        <h3 className="text-base font-bold text-[#23201d] mb-1">
          {t.qrCodeTitle}
        </h3>
        <p className="text-xs text-[#7a6f66] mb-4">
          {t.qrCodeSubtitle}
        </p>

        {/* QR Frame */}
        <div className="p-3 bg-[#faf7f2] rounded-2xl shadow-inner inline-block mx-auto mb-4 border border-[#ded5cb]">
          <img
            src={qrImageUrl}
            alt="Valacio's Sweets QR Code"
            className="w-44 h-44 object-contain rounded-lg"
            loading="eager"
          />
        </div>

        {/* Copy Link Button */}
        <button
          id="btn-copy-qr-link"
          type="button"
          onClick={handleCopy}
          className="w-full py-2.5 px-3 rounded-xl bg-[#f7f4ee] hover:bg-[#23201d] text-[#23201d] hover:text-white text-xs font-bold flex items-center justify-center gap-2 border border-[#ded5cb] transition-all shadow-xs"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 text-[#20a850]" />
              <span className="text-[#20a850]">{lang === 'pt' ? 'Copiado!' : 'Copied!'}</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4 text-[#23201d]" />
              <span>{lang === 'pt' ? 'Copiar Link' : 'Copy Link'}</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
