import React, { useState } from 'react';
import { weddingConfig } from '../../config/weddingConfig';
import { RoyalDivider } from '../common/RoyalMotifs';
import { useLanguage } from '../../context/LanguageContext';
import {
  Car,
  Clock,
  MapPin,
  Phone,
  Navigation,
  Sparkles,
  Users,
  Compass,
  Copy,
  Check,
  Share2,
} from 'lucide-react';

interface BaraatJourneyProps {
  onNavigateToVenue: (venueId: string) => void;
}

export const BaraatJourney: React.FC<BaraatJourneyProps> = ({ onNavigateToVenue }) => {
  const { language, t } = useLanguage();
  const { baraat, family } = weddingConfig;
  const [copied, setCopied] = useState(false);

  const handleCopyPickup = () => {
    const text = `कुन्दन निवास (वर गृह) - बारात प्रस्थान स्थल:\n${baraat.pickupAddressHindi}\nगूगल मैप्स: ${baraat.pickupMapUrl}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSharePickup = () => {
    const msg = encodeURIComponent(
      `🚘 *बारात प्रस्थान स्थल (Kundan Niwas)*:\n` +
      `समय: 6 दिसंबर 2026, शाम 5 बजे\n` +
      `पता: ${baraat.pickupAddressHindi}\n` +
      `गूगल मैप्स: ${baraat.pickupMapUrl}`
    );
    window.open(`https://api.whatsapp.com/send?text=${msg}`, '_blank');
  };

  return (
    <section id="baraat" className="py-16 sm:py-24 px-4 bg-gradient-to-b from-maroon-900 via-maroon-950 to-maroon-900 text-ivory relative overflow-hidden">
      {/* Background Decorative Arches and Gold Flecks */}
      <div className="absolute inset-0 bg-[radial-gradient(#C5A059_0.75px,transparent_0.75px)] [background-size:24px_24px] opacity-10 pointer-events-none" />
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-gold/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-gold/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10 text-center">
        {/* Section Pill Badge */}
        <div className="inline-flex items-center justify-center gap-1.5 px-4 py-1.5 rounded-full bg-gold/20 border border-gold/40 text-gold-shimmer text-xs font-semibold uppercase tracking-wider mb-2">
          <Car className="w-3.5 h-3.5 text-gold" />
          <span>{t('शाही बारात प्रस्थान', 'The Royal Baraat Procession')}</span>
        </div>

        <h2 className="font-heading text-3xl sm:text-5xl font-bold text-gold-light tracking-tight">
          {language === 'hi' ? baraat.titleHindi : baraat.title}
        </h2>

        <p className="font-hindi text-gold text-lg sm:text-2xl font-semibold mt-1">
          {t('कुन्दन निवास (बनमनखी) ➜ वधू निवास (बेलौरी, पूर्णियाँ)', "Groom's Home (Banmankhi) ➜ Bride's Home (Belauri)")}
        </p>

        <RoyalDivider variant="ornate" color="#FFE8A3" className="my-3 text-gold" />

        <p className="font-body text-ivory/80 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
          {t(
            'पारंपरिक ढोल-शहनाई, आतिशबाजी और फूलों से सजी गाड़ियों के काफिले के साथ शुभ विवाह हेतु प्रस्थान।',
            'Travel with Kundan in his joyous royal Baraat procession to the bride’s residence in Belauri with wedding music, cars and celebrations.'
          )}
        </p>

        {/* Procession Illustration Graphic Container */}
        <div className="my-8 max-w-4xl mx-auto p-4 sm:p-7 rounded-3xl bg-maroon-800/60 border border-gold/40 backdrop-blur-sm shadow-royal">
          <div className="flex items-center justify-center gap-3 text-gold mb-4">
            <Sparkles className="w-5 h-5 text-gold animate-pulse" />
            <span className="font-heading text-base sm:text-xl font-bold text-gold-shimmer tracking-wider uppercase">
              {t('सभी बारातियों के लिए कार की व्यवस्था', 'Reserved Car Convoy Arranged for All Baraatis')}
            </span>
            <Sparkles className="w-5 h-5 text-gold animate-pulse" />
          </div>

          {/* Animated Journey Timeline: Kundan's Home -> Car Transport -> Bride's Home */}
          <div className="relative my-6 px-2 sm:px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
              {/* Step 1: Assembly at Kundan's Home, Banmankhi */}
              <div className="flex flex-col items-center p-4 rounded-2xl bg-maroon-900/80 border border-gold/40 text-center shadow-md">
                <div className="w-12 h-12 rounded-full bg-gold/20 border-2 border-gold flex items-center justify-center text-gold mb-2 shadow-inner">
                  <MapPin className="w-6 h-6 text-gold-light" />
                </div>
                <span className="text-[10px] uppercase tracking-wider text-gold-shimmer font-semibold">
                  {t('प्रस्थान स्थल / एकत्रीकरण', 'Boarding Point / Assembly')}
                </span>
                <h4 className="font-heading text-lg font-bold text-white mt-0.5">
                  {language === 'hi' ? baraat.pickupLocationHindi : baraat.pickupLocation}
                </h4>
                <p className="text-xs text-ivory/80 mt-1">
                  {language === 'hi' ? baraat.pickupAddressHindi : baraat.pickupAddress}
                </p>
                <div className="mt-2 text-xs font-semibold text-amber-300">
                  {t('रिपोर्टिंग समय: शाम 05:00 बजे', 'Reporting Time: 5:00 PM')}
                </div>
                <a
                  href={baraat.pickupMapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 text-xs text-gold underline hover:text-gold-light transition-colors font-medium"
                >
                  {t('गूगल मैप्स पर देखें ➜', 'View Assembly Location ➜')}
                </a>
              </div>

              {/* Step 2: Animated Car Convoy */}
              <div className="flex flex-col items-center justify-center py-4 text-center">
                <div className="hidden md:flex items-center w-full justify-center">
                  <div className="h-[2px] flex-1 bg-gradient-to-r from-gold/30 to-gold" />
                  <div className="px-4 py-2.5 rounded-full bg-gradient-to-r from-gold-light via-gold to-gold-dark text-maroon-950 font-bold flex items-center gap-2 shadow-glow animate-pulse">
                    <Car className="w-5 h-5 text-maroon-950" />
                    <span className="text-xs uppercase tracking-wider font-heading">{t('सजी हुई कारें', 'Car Convoy')}</span>
                  </div>
                  <div className="h-[2px] flex-1 bg-gradient-to-l from-gold/30 to-gold" />
                </div>

                <div className="md:hidden flex items-center gap-2 text-gold py-1">
                  <span className="h-4 w-[2px] bg-gold" />
                  <Car className="w-5 h-5 animate-pulse text-gold" />
                  <span className="text-xs font-semibold">{t('कार यात्रा', 'Car Journey')}</span>
                  <span className="h-4 w-[2px] bg-gold" />
                </div>

                <p className="text-xs text-ivory font-semibold mt-2">
                  {t('रविवार, 06 दिसंबर 2026', 'Sunday, 6 December 2026')}
                </p>
                <span className="text-[11px] text-gold-light/90 italic">
                  {t('रवाना होने का समय: शीघ्र सूचित होगा', 'Departure time: To be confirmed')}
                </span>
              </div>

              {/* Step 3: Destination Bride's Home, Belauri */}
              <div className="flex flex-col items-center p-4 rounded-2xl bg-maroon-900/80 border border-gold/40 text-center shadow-md">
                <div className="w-12 h-12 rounded-full bg-gold/20 border-2 border-gold flex items-center justify-center text-gold mb-2 shadow-inner">
                  <Compass className="w-6 h-6 text-gold-light" />
                </div>
                <span className="text-[10px] uppercase tracking-wider text-gold-shimmer font-semibold">
                  {t('गंतव्य / विवाह स्थल', 'Destination / Ceremony')}
                </span>
                <h4 className="font-heading text-lg font-bold text-white mt-0.5">
                  {language === 'hi' ? baraat.destinationHindi : baraat.destination}
                </h4>
                <p className="text-xs text-ivory/80 mt-1">
                  {language === 'hi' ? baraat.destinationAddressHindi : baraat.destinationAddress}
                </p>
                <div className="mt-2 text-xs font-semibold text-amber-300">
                  {t('शुभ विवाह: रात्रि 08:00 बजे', 'Wedding Ceremony: 8:00 PM')}
                </div>
                <button
                  onClick={() => onNavigateToVenue('venue-chanda-home')}
                  className="mt-3 text-xs text-gold underline hover:text-gold-light transition-colors font-medium"
                >
                  {t('वधू निवास का विवरण ➜', "View Bride's Residence ➜")}
                </button>
              </div>
            </div>
          </div>

          {/* Prominent Official Guest Announcement */}
          <div className="mt-6 p-4 sm:p-6 rounded-2xl bg-gradient-to-r from-gold/15 via-gold/25 to-gold/15 border border-gold/60 text-left">
            <div className="flex items-start gap-3.5">
              <Users className="w-6 h-6 text-gold flex-shrink-0 mt-0.5" />
              <div className="space-y-2">
                <h5 className="font-heading text-base sm:text-lg font-bold text-gold-shimmer">
                  {t('समस्त बारातियों के लिए आवश्यक सूचना', 'Important Announcement for All Baraatis')}
                </h5>
                <p className="font-hindi text-sm sm:text-base text-gold-light leading-relaxed font-medium">
                  “{baraat.descriptionHi}”
                </p>
                <p className="font-body text-xs sm:text-sm text-ivory/90 leading-relaxed pt-2 border-t border-gold/25 italic">
                  “{baraat.descriptionEn}”
                </p>
              </div>
            </div>
          </div>

          {/* Timings Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4 text-left">
            <div className="p-3.5 rounded-xl bg-maroon-900/70 border border-gold/30 flex items-center gap-3">
              <Clock className="w-5 h-5 text-gold flex-shrink-0" />
              <div>
                <span className="block text-[10px] uppercase tracking-wider text-gold/80 font-semibold">
                  {t('एकत्रीकरण समय (Reporting Time)', 'Reporting Time')}
                </span>
                <span className="font-heading text-sm sm:text-base font-bold text-white">
                  {t('शाम 05:00 बजे', '5:00 PM')}
                </span>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-maroon-900/70 border border-gold/30 flex items-center gap-3">
              <Clock className="w-5 h-5 text-gold flex-shrink-0" />
              <div>
                <span className="block text-[10px] uppercase tracking-wider text-gold/80 font-semibold">
                  {t('बारात रवानगी (Departure Time)', 'Departure Time')}
                </span>
                <span className="font-heading text-sm sm:text-base font-bold text-white">
                  {t('समय शीघ्र सूचित किया जाएगा', 'To be confirmed')}
                </span>
              </div>
            </div>
          </div>

          {/* Action Buttons: Pickup Directions, Copy Address, Share Location */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
            <a
              href={baraat.pickupMapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-gold via-gold-light to-gold text-maroon-950 font-bold text-xs shadow-md hover:shadow-glow transition-all active:scale-95"
            >
              <Navigation className="w-4 h-4 text-maroon-950" />
              <span>{t('प्रस्थान स्थल का मैप खोलें', 'Get Pickup Directions')}</span>
            </a>

            <button
              onClick={handleCopyPickup}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white border border-gold/50 text-xs font-semibold transition-all active:scale-95"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-300">{t('कॉपी हुआ!', 'Copied!')}</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-gold" />
                  <span>{t('प्रस्थान पता कॉपी करें', 'Copy Pickup Address')}</span>
                </>
              )}
            </button>

            <button
              onClick={handleSharePickup}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-700/80 hover:bg-emerald-600 text-white border border-emerald-400/50 text-xs font-semibold transition-all active:scale-95"
            >
              <Share2 className="w-3.5 h-3.5 text-emerald-300" />
              <span>{t('बारात लोकेशन शेयर करें', 'Share Pickup Location')}</span>
            </button>
          </div>

          {/* Contact Assistance for Baraatis */}
          <div className="mt-6 p-4 rounded-2xl bg-maroon-950/80 border border-gold/40 text-left">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div>
                <span className="text-[10px] uppercase tracking-wider text-gold font-semibold block">
                  {t('बारात एवं यात्रा सहायता', 'Baraat & Travel Assistance')}
                </span>
                <p className="font-heading text-sm sm:text-base font-bold text-white">
                  {t('किसी भी मार्गदर्शन हेतु परिवार से संपर्क करें', 'Feel free to contact the host family for travel assistance')}
                </p>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                {family.contacts.map((c, i) => (
                  <a
                    key={i}
                    href={`tel:${c.phone}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gold hover:bg-gold-light text-maroon-950 text-xs font-bold transition-all"
                  >
                    <Phone className="w-3 h-3" />
                    <span>{c.displayPhone}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
