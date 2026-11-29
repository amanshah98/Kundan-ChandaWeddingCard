import React from 'react';
import { weddingConfig } from '../../config/weddingConfig';
import { GaneshMotif, RoyalDivider, RoyalMonogram } from '../common/RoyalMotifs';
import { useLanguage } from '../../context/LanguageContext';
import { MapPin, Calendar, ArrowUp, Share2 } from 'lucide-react';

interface WeddingFooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenShareModal: () => void;
}

export const WeddingFooter: React.FC<WeddingFooterProps> = ({
  onNavigate,
  onOpenShareModal,
}) => {
  const { language, t } = useLanguage();
  const { couple, weddingDate, family } = weddingConfig;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#200B11] text-ivory pt-16 pb-24 md:pb-12 px-4 border-t-2 border-gold/70 select-none overflow-hidden text-center">
      {/* Background Ornamentation */}
      <div className="absolute inset-0 bg-[radial-gradient(#C5A059_0.75px,transparent_0.75px)] [background-size:24px_24px] opacity-10 pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10 space-y-6">
        {/* Top Ganesh Emblem */}
        <div className="flex flex-col items-center justify-center">
          <GaneshMotif size={52} className="text-gold/90 mb-1" />
          <span className="font-hindi text-gold-light text-sm font-semibold tracking-widest">
            ॥ श्री गणेशाय नमः ॥
          </span>
        </div>

        {/* Monogram Crest */}
        <div className="flex justify-center my-2">
          <RoyalMonogram size={72} />
        </div>

        {/* Couple & Date */}
        <div className="space-y-1">
          <h3 className="font-couple text-3xl sm:text-5xl font-bold text-gold-shimmer">
            {couple.groom.displayName} &amp; {couple.bride.displayName}
          </h3>
          <p className="font-hindi text-gold text-lg sm:text-2xl font-bold">
            {couple.groom.nameHindi} संग {couple.bride.nameHindi}
          </p>
          <div className="flex items-center justify-center gap-2 text-xs sm:text-sm text-ivory/80 pt-1">
            <Calendar className="w-4 h-4 text-gold" />
            <span>{language === 'hi' ? weddingDate.displayHi : weddingDate.displayEn}</span>
            <span>•</span>
            <MapPin className="w-4 h-4 text-gold" />
            <span>{t('पूर्णियाँ, बिहार', 'Purnea, Bihar')}</span>
          </div>
        </div>

        {/* Official Wedding Hashtag */}
        <div className="inline-block px-5 py-1.5 rounded-full bg-maroon-800/80 border border-gold/50 text-gold-light font-heading text-base sm:text-lg tracking-widest font-bold">
          {couple.hashtag}
        </div>

        <RoyalDivider variant="ornate" color="#FFE8A3" className="my-4 text-gold" />

        {/* Quick Section Nav Links */}
        <div className="flex items-center justify-center gap-3 sm:gap-4 flex-wrap text-xs text-ivory/80">
          <button onClick={() => onNavigate('invitation')} className="hover:text-gold transition-colors">
            {t('निमंत्रण', 'Invitation')}
          </button>
          <span>•</span>
          <button onClick={() => onNavigate('invitation-card')} className="hover:text-gold transition-colors">
            {t('पावन पत्रिका', 'Traditional Card')}
          </button>
          <span>•</span>
          <button onClick={() => onNavigate('events')} className="hover:text-gold transition-colors">
            {t('कार्यक्रम', 'Schedule')}
          </button>
          <span>•</span>
          <button onClick={() => onNavigate('baraat')} className="hover:text-gold transition-colors">
            {t('शाही बारात', 'The Baraat')}
          </button>
          <span>•</span>
          <button onClick={() => onNavigate('venue')} className="hover:text-gold transition-colors">
            {t('विवाह स्थल', 'Venues')}
          </button>
          <span>•</span>
          <button onClick={() => onNavigate('couple')} className="hover:text-gold transition-colors">
            {t('वर-वधू परिचय', 'Couple')}
          </button>
          <span>•</span>
          <button onClick={() => onNavigate('family')} className="hover:text-gold transition-colors">
            {t('स्नेही स्वजन', 'Family')}
          </button>
        </div>

        {/* Share & Back to Top Row */}
        <div className="pt-4 flex items-center justify-center gap-3">
          <button
            onClick={onOpenShareModal}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gold hover:bg-gold-light text-maroon-950 text-xs font-bold transition-all shadow-md active:scale-95"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>{t('निमंत्रण साझा करें', 'Share Invitation')}</span>
          </button>

          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-maroon-900 border border-gold/40 text-xs text-gold-light hover:text-white transition-all hover:border-gold"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span>{t('शीर्ष पर जाएं', 'Back to Top')}</span>
          </button>
        </div>

        {/* Copyright and Dedication */}
        <div className="pt-6 border-t border-gold/20 text-[11px] text-ivory/60 space-y-1">
          <p className="font-hindi">
            {family.groomSide.snehSahit} की ओर से सादर समर्पित।
          </p>
          <p>
            The Kundan Chanda Wedding • 6 December 2026 • Purnea, Bihar
          </p>
        </div>
      </div>
    </footer>
  );
};
