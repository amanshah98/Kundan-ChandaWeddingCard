import React, { useState, useEffect, useRef } from 'react';
import QRCode from 'qrcode';
import { weddingConfig } from '../../config/weddingConfig';
import { useLanguage } from '../../context/LanguageContext';
import {
  X,
  Share2,
  Copy,
  Check,
  Download,
  QrCode,
  MessageCircle,
} from 'lucide-react';

interface WhatsAppShareModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const WhatsAppShareModal: React.FC<WhatsAppShareModalProps> = ({ isOpen, onClose }) => {
  const { language, t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const currentUrl =
    typeof window !== 'undefined' && window.location.href.startsWith('http')
      ? window.location.href
      : weddingConfig.sharing.websiteUrl;

  const rawMessage = (
    language === 'hi'
      ? weddingConfig.sharing.whatsappMessageHi
      : weddingConfig.sharing.whatsappMessageEn
  ).replace('{URL}', currentUrl);

  useEffect(() => {
    if (isOpen && canvasRef.current) {
      QRCode.toCanvas(
        canvasRef.current,
        currentUrl,
        {
          width: 220,
          margin: 2,
          color: {
            dark: '#741B30', // Royal Maroon
            light: '#FFFDF9', // Warm Ivory
          },
        },
        () => {}
      );
    }
  }, [isOpen, currentUrl]);

  if (!isOpen) return null;

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'कुन्दन कुंज संग चंदा — शुभ विवाह निमंत्रण',
          text: rawMessage,
          url: currentUrl,
        });
      } catch (err) {
        console.log('Share canceled or not supported');
      }
    } else {
      handleWhatsAppDirect();
    }
  };

  const handleWhatsAppDirect = () => {
    const encoded = encodeURIComponent(rawMessage);
    window.open(`https://api.whatsapp.com/send?text=${encoded}`, '_blank');
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(currentUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleCopyMessage = () => {
    navigator.clipboard.writeText(rawMessage);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDownloadQr = () => {
    if (!canvasRef.current) return;
    const dataUrl = canvasRef.current.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = 'kundan-chanda-wedding-qr.png';
    a.click();
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200 select-none overflow-y-auto"
      role="dialog"
      aria-modal="true"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg bg-gradient-to-b from-[#FFFDF9] via-[#FFF9EE] to-[#FFF5E1] rounded-3xl border-3 border-gold p-6 sm:p-8 shadow-2xl relative text-left my-8"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-maroon-100 hover:bg-maroon-200 text-maroon transition-colors"
          aria-label="Close share dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-emerald-100 border border-emerald-300 flex items-center justify-center text-emerald-800">
            <Share2 className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-heading text-xl sm:text-2xl font-bold text-maroon">
              {t('शुभ विवाह निमंत्रण साझा करें', 'Share Wedding Invitation')}
            </h3>
            <p className="text-xs text-maroon-800/80">
              {t(
                'व्हाट्सएप पर परिवार एवं मित्रों के साथ निमंत्रण शेयर करें।',
                'Share joy and blessings with family, relatives and wedding guests.'
              )}
            </p>
          </div>
        </div>

        {/* Primary Action Buttons */}
        <div className="space-y-2.5 my-4">
          {/* WhatsApp Direct */}
          <button
            onClick={handleWhatsAppDirect}
            className="w-full flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-white font-semibold text-sm shadow-md transition-all active:scale-95"
          >
            <MessageCircle className="w-5 h-5" />
            <span>{t('सीधे व्हाट्सएप पर भेजें', 'Share directly on WhatsApp')}</span>
          </button>

          {/* Native System Share if available */}
          {typeof navigator !== 'undefined' && 'share' in navigator && (
            <button
              onClick={handleNativeShare}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-maroon text-ivory hover:bg-maroon-800 font-semibold text-xs sm:text-sm shadow-sm transition-all"
            >
              <Share2 className="w-4 h-4 text-gold-light" />
              <span>{t('अन्य ऐप्स के माध्यम से साझा करें', 'Share via Mobile Apps (Instagram, Messages, etc.)')}</span>
            </button>
          )}
        </div>

        {/* Link Copy Bar */}
        <div className="my-4 p-3.5 rounded-2xl bg-white border border-gold/40 space-y-2">
          <div className="flex items-center justify-between text-xs text-maroon-800">
            <span className="font-semibold">{t('वेबसाइट लिंक :', 'Website Link:')}</span>
            <button
              onClick={handleCopyLink}
              className="text-xs text-maroon font-bold underline hover:text-gold-dark flex items-center gap-1"
            >
              {copied ? (
                <>
                  <Check className="w-3 h-3 text-emerald-600" />
                  <span className="text-emerald-700">{t('लिंक कॉपी हुआ!', 'Copied Link!')}</span>
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3" />
                  <span>{t('लिंक कॉपी करें', 'Copy Link')}</span>
                </>
              )}
            </button>
          </div>
          <div className="p-2 rounded-lg bg-gray-50 border border-gray-200 text-xs text-gray-700 truncate font-mono select-all">
            {currentUrl}
          </div>
        </div>

        {/* QR Code Section */}
        <div className="my-5 p-4 rounded-2xl bg-gold/10 border border-gold/30 text-center flex flex-col items-center justify-center">
          <div className="flex items-center gap-1.5 text-maroon font-heading font-bold text-sm mb-2">
            <QrCode className="w-4 h-4 text-gold-deep" />
            <span>{t('निमंत्रण QR कोड स्कैन अथवा डाउनलोड करें', 'Scan or Download Invitation QR Code')}</span>
          </div>

          <div className="p-2.5 rounded-xl bg-white border-2 border-gold shadow-md inline-block">
            <canvas ref={canvasRef} className="w-44 h-44" />
          </div>

          <p className="text-[11px] text-maroon-800/80 mt-2 font-body max-w-xs">
            {t(
              'अतिथि अपने मोबाइल कैमरे से इस QR कोड को स्कैन करके सीधे निमंत्रण देख सकते हैं।',
              'Guests can scan this QR code with their mobile phone camera to open the invitation immediately.'
            )}
          </p>

          <button
            onClick={handleDownloadQr}
            className="mt-3 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-maroon hover:bg-maroon-800 text-ivory text-xs font-semibold shadow-xs transition-all active:scale-95"
          >
            <Download className="w-3.5 h-3.5 text-gold-light" />
            <span>{t('QR कोड इमेज डाउनलोड करें', 'Download QR Code Image')}</span>
          </button>
        </div>

        {/* Copy Formatted WhatsApp Message Text */}
        <div className="pt-2 border-t border-gold/30 flex justify-between items-center text-xs">
          <span className="text-maroon-800/70">{t('निमंत्रण संदेश कॉपी करना चाहते हैं?', 'Want to copy the invitation text?')}</span>
          <button
            onClick={handleCopyMessage}
            className="px-3 py-1.5 rounded-lg bg-white border border-gold/50 text-maroon font-medium hover:bg-gold/10 transition-colors"
          >
            {t('संपूर्ण संदेश कॉपी करें', 'Copy Full Message')}
          </button>
        </div>
      </div>
    </div>
  );
};
