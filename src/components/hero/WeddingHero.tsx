import React from 'react';
import { GaneshMotif, RoyalDivider, FloralCorner, MarigoldGarland, RoyalMonogram } from '../common/RoyalMotifs';
import { WeddingCountdown } from './WeddingCountdown';
import { Calendar, Share2, MapPin, ChevronDown, Sparkles, Clock, Globe } from 'lucide-react';
import { weddingConfig } from '../../config/weddingConfig';
import { useLanguage } from '../../context/LanguageContext';
import kundanPhoto from '../../assets/couple/kundan.jpg';
import chandaPhoto from '../../assets/couple/chanda.jpg';

interface WeddingHeroProps {
  onOpenCalendarModal: () => void;
  onOpenShareModal: () => void;
  onNavigateToSection: (sectionId: string) => void;
}

export const WeddingHero: React.FC<WeddingHeroProps> = ({
  onOpenCalendarModal,
  onOpenShareModal,
  onNavigateToSection,
}) => {
  const { language, toggleLanguage, t } = useLanguage();
  const { couple, weddingDate, location } = weddingConfig;

  return (
    <section
      id="invitation"
      className="relative min-h-[92vh] sm:min-h-screen flex flex-col justify-between items-center text-center px-4 pt-10 pb-16 overflow-hidden bg-ivory-50"
    >
      {/* Decorative Palace Arch Outline Background */}
      <div className="absolute inset-0 bg-[radial-gradient(#C5A059_0.75px,transparent_0.75px)] [background-size:24px_24px] opacity-15 pointer-events-none" />

      {/* Subtle royal glow behind couple name */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 sm:w-[500px] h-80 sm:h-[500px] bg-gold/15 rounded-full blur-3xl pointer-events-none" />

      {/* Top Auspicious Marigold Garland */}
      <div className="w-full absolute top-0 left-0 right-0 z-10">
        <MarigoldGarland />
      </div>

      {/* Language Switcher Button (Floating Top Left) */}
      <div className="fixed top-4 left-4 sm:top-6 sm:left-6 z-40">
        <button
          onClick={toggleLanguage}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-ivory-50/95 hover:bg-gold/20 text-maroon border border-gold/70 text-xs font-bold shadow-md backdrop-blur-sm transition-all duration-200 active:scale-95"
          aria-label="Toggle language between Hindi and English"
        >
          <Globe className="w-3.5 h-3.5 text-gold-deep" />
          <span>{language === 'hi' ? 'English' : 'हिन्दी'}</span>
        </button>
      </div>

      {/* Main Hero Card Container with Royal Borders */}
      <div className="relative z-10 w-full max-w-4xl mx-auto mt-8 sm:mt-12 p-5 sm:p-10 md:p-12 rounded-3xl bg-gradient-to-b from-[#FFFDF9]/95 via-[#FFF8E7]/90 to-[#FFF3D6]/95 border-2 border-gold shadow-royal backdrop-blur-sm">
        {/* Ornate Corner Artworks */}
        <FloralCorner position="top-left" size={70} color="#C5A059" className="absolute top-2 left-2" />
        <FloralCorner position="top-right" size={70} color="#C5A059" className="absolute top-2 right-2" />
        <FloralCorner position="bottom-left" size={70} color="#C5A059" className="absolute bottom-2 left-2" />
        <FloralCorner position="bottom-right" size={70} color="#C5A059" className="absolute bottom-2 right-2" />

        {/* Ganesh Invocation */}
        <div className="flex flex-col items-center justify-center pt-2">
          <GaneshMotif size={64} className="text-gold drop-shadow-sm mb-2" />
          <h2 className="font-hindi text-maroon font-bold text-lg sm:text-2xl tracking-wider">
            ॥ श्री गणेशाय नमः ॥
          </h2>
          <p className="font-heading italic text-maroon-700 text-sm sm:text-base mt-0.5 tracking-wide">
            {t('भगवान श्री गणेश की असीम अनुकम्पा से', 'With the divine blessings of Lord Ganesha')}
          </p>
        </div>

        <RoyalDivider variant="ornate" className="my-4 text-gold" />

        {/* Family Greeting */}
        <p className="font-heading italic text-maroon-800 text-base sm:text-xl font-medium tracking-wide uppercase">
          {t('समस्त महलदार परिवार की ओर से स्नेह निमंत्रण', 'TOGETHER WITH OUR FAMILIES')}
        </p>

        <p className="font-body text-maroon-900/80 text-xs sm:text-sm max-w-lg mx-auto mt-1 mb-4 leading-relaxed">
          {t(
            'परमपिता परमेश्वर की असीम अनुकम्पा से हमारे जीवन के इस शुभ अवसर पर आपकी स्नेहमयी उपस्थिति सादर प्रार्थनीय है।',
            'With immense joy and heartfelt blessings, we invite you to celebrate the wedding of'
          )}
        </p>

        {/* Couple Names Banner */}
        <div className="my-3 sm:my-5 flex flex-col items-center justify-center">
          <div className="inline-flex items-center justify-center gap-2 sm:gap-4 flex-wrap">
            <h1 className="font-couple text-4xl sm:text-6xl md:text-7xl font-bold text-maroon tracking-tight drop-shadow-sm">
              {couple.groom.displayName}
            </h1>
            <span className="font-script text-3xl sm:text-5xl text-gold font-normal px-1 select-none">
              &amp;
            </span>
            <h1 className="font-couple text-4xl sm:text-6xl md:text-7xl font-bold text-maroon tracking-tight drop-shadow-sm">
              {couple.bride.displayName}
            </h1>
          </div>

          {/* Hindi Names */}
          <p className="font-hindi text-maroon-800 text-lg sm:text-2xl font-bold mt-2">
            {couple.groom.nameHindi} संग {couple.bride.displayName === 'Chanda' ? 'चंदा' : couple.bride.nameHindi}
          </p>

          {/* Tagline */}
          <div className="flex items-center justify-center gap-2 mt-3">
            <Sparkles className="w-4 h-4 text-gold" />
            <p className="font-heading italic text-base sm:text-xl text-maroon-700 tracking-wide">
              “{language === 'hi' ? couple.taglineHi : couple.taglineEn}”
            </p>
            <Sparkles className="w-4 h-4 text-gold" />
          </div>
        </div>

        {/* Royal Couple Portraits & Monogram Medallion */}
        <div className="my-5 flex items-center justify-center gap-3 sm:gap-8">
          {/* Groom Mini Portrait */}
          <div className="relative group flex flex-col items-center">
            <div className="w-20 h-20 sm:w-28 sm:h-28 rounded-full p-1 bg-gradient-to-tr from-gold-dark via-gold to-gold-light shadow-royal-gold">
              <div className="w-full h-full rounded-full overflow-hidden border-2 border-ivory-50 bg-maroon-900">
                <img
                  src={kundanPhoto}
                  alt={couple.groom.fullName}
                  className="w-full h-full object-cover object-[center_top] group-hover:scale-105 transition-transform duration-300"
                  loading="eager"
                />
              </div>
            </div>
            <span className="mt-1 px-2.5 py-0.5 rounded-full bg-maroon text-gold-light text-[10px] font-bold uppercase tracking-wider border border-gold shadow">
              {t('वर', 'Groom')}
            </span>
          </div>

          {/* Royal Monogram Centerpiece */}
          <div className="flex flex-col items-center justify-center px-1">
            <RoyalMonogram size={60} />
          </div>

          {/* Bride Mini Portrait */}
          <div className="relative group flex flex-col items-center">
            <div className="w-20 h-20 sm:w-28 sm:h-28 rounded-full p-1 bg-gradient-to-tr from-gold-dark via-gold to-gold-light shadow-royal-gold">
              <div className="w-full h-full rounded-full overflow-hidden border-2 border-ivory-50 bg-maroon-900">
                <img
                  src={chandaPhoto}
                  alt={couple.bride.fullName}
                  className="w-full h-full object-cover object-[center_18%] group-hover:scale-105 transition-transform duration-300"
                  loading="eager"
                />
              </div>
            </div>
            <span className="mt-1 px-2.5 py-0.5 rounded-full bg-maroon text-gold-light text-[10px] font-bold uppercase tracking-wider border border-gold shadow">
              {t('वधू', 'Bride')}
            </span>
          </div>
        </div>

        {/* Date and Location Badge */}
        <div className="my-4 inline-flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 px-6 py-3 rounded-2xl bg-gradient-to-r from-gold/15 via-gold/25 to-gold/15 border border-gold/50 shadow-sm">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-maroon" />
            <span className="font-couple font-bold text-maroon text-base sm:text-xl tracking-wide">
              {language === 'hi' ? weddingDate.displayHi : weddingDate.displayEn}
            </span>
          </div>
          <span className="hidden sm:inline text-gold-dark font-serif">•</span>
          <div className="flex items-center gap-1.5 text-maroon font-semibold text-sm sm:text-base">
            <Clock className="w-4 h-4 text-maroon" />
            <span>{language === 'hi' ? weddingDate.ceremonyTimeHindi : weddingDate.ceremonyTime}</span>
          </div>
          <span className="hidden sm:inline text-gold-dark font-serif">•</span>
          <div className="flex items-center gap-1.5 text-maroon-800 font-semibold text-sm sm:text-base">
            <MapPin className="w-4 h-4 text-maroon" />
            <span>{location.district}, {location.state}</span>
          </div>
        </div>

        {/* Real-time Countdown with Next Celebration Tracker */}
        <WeddingCountdown targetDate={weddingDate.countdownTarget} />

        {/* Quick Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mt-6">
          <button
            onClick={onOpenCalendarModal}
            className="flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-maroon-700 via-maroon to-maroon-800 text-ivory hover:text-white font-medium text-sm sm:text-base shadow-md hover:shadow-royal-gold transition-all duration-300 transform active:scale-95 border border-gold/70 group"
          >
            <Calendar className="w-4 h-4 text-gold-light group-hover:scale-110 transition-transform" />
            <span>{t('कैलेंडर में जोड़ें', 'Add to Calendar')}</span>
          </button>

          <button
            onClick={onOpenShareModal}
            className="flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-gold-light via-gold to-gold-dark text-maroon-900 hover:text-maroon-950 font-semibold text-sm sm:text-base shadow-md hover:shadow-glow transition-all duration-300 transform active:scale-95 border border-amber-300 group"
          >
            <Share2 className="w-4 h-4 text-maroon group-hover:scale-110 transition-transform" />
            <span>{t('निमंत्रण साझा करें', 'Share Invitation')}</span>
          </button>

          <button
            onClick={() => onNavigateToSection('events')}
            className="flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-ivory-100 hover:bg-ivory-200 text-maroon border border-maroon/30 font-medium text-sm sm:text-base shadow-sm transition-all duration-300"
          >
            <span>{t('कार्यक्रम विवरण', 'View Schedule')}</span>
          </button>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <button
        onClick={() => onNavigateToSection('invitation-card')}
        className="relative z-10 mt-8 sm:mt-12 flex flex-col items-center gap-1 text-maroon-700 hover:text-maroon transition-colors group cursor-pointer"
        aria-label="Scroll down to invitation message"
      >
        <span className="font-heading italic text-xs sm:text-sm tracking-wider uppercase font-semibold">
          {t('पावन निमंत्रण पत्र देखें', 'Scroll to Explore Celebration')}
        </span>
        <ChevronDown className="w-5 h-5 text-gold animate-bounce" />
      </button>
    </section>
  );
};
