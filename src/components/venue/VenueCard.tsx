import React, { useState } from 'react';
import { VenueDetail } from '../../types/wedding';
import { useLanguage } from '../../context/LanguageContext';
import { MapPin, Navigation, Copy, Check, Share2, AlertCircle } from 'lucide-react';

interface VenueCardProps {
  venue: VenueDetail;
}

export const VenueCard: React.FC<VenueCardProps> = ({ venue }) => {
  const { language, t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = () => {
    const addressToCopy = language === 'hi' ? venue.addressHi : venue.addressEn;
    const fullText = `${venue.name}\n${addressToCopy}`;
    navigator.clipboard.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleShareWhatsApp = () => {
    const addressText = language === 'hi' ? venue.addressHi : venue.addressEn;
    const message = encodeURIComponent(
      `📍 *${language === 'hi' ? venue.nameHindi : venue.name}*\n` +
      `(${language === 'hi' ? venue.roleHindi : venue.role})\n` +
      `पता: ${addressText}\n` +
      `${venue.googleMapsUrl ? `Google Maps: ${venue.googleMapsUrl}` : 'Google Maps: Exact location will be updated soon'}`
    );
    window.open(`https://api.whatsapp.com/send?text=${message}`, '_blank');
  };

  return (
    <div
      id={venue.id}
      className="flex flex-col justify-between rounded-3xl bg-gradient-to-b from-[#FFFDF9] via-[#FFF9EE] to-[#FFF5E1] border-2 border-gold/70 shadow-card hover:shadow-royal transition-all duration-300 overflow-hidden text-left"
    >
      {/* Venue Photo & Role Badge */}
      <div className="relative h-48 sm:h-56 w-full overflow-hidden bg-maroon-900">
        <img
          src={venue.image}
          alt={venue.name}
          loading="lazy"
          className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-maroon-950/85 via-maroon-950/30 to-transparent" />

        {/* Role Pill */}
        <div className="absolute top-3 left-3">
          <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-gold text-maroon-950 shadow-md border border-white/60">
            {language === 'hi' ? venue.roleHindi : venue.role}
          </span>
        </div>

        {/* Venue Title over image base */}
        <div className="absolute bottom-3 left-3 right-3">
          <h3 className="font-heading text-xl sm:text-2xl font-bold text-white drop-shadow-md">
            {language === 'hi' ? venue.nameHindi : venue.name}
          </h3>
          <p className="font-hindi text-gold-shimmer text-xs sm:text-sm font-semibold">
            {language === 'hi' ? venue.name : venue.nameHindi}
          </p>
        </div>
      </div>

      {/* Details Body */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-3.5">
          {/* Address Line */}
          <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-gold/10 border border-gold/30">
            <MapPin className="w-5 h-5 text-maroon flex-shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm">
              <span className="block font-semibold text-maroon-900 leading-relaxed">
                {language === 'hi' ? venue.addressHi : venue.addressEn}
              </span>
              {venue.landmark && (
                <span className="block text-maroon-800/80 text-xs mt-1">
                  {t('प्रमुख पहचान', 'Landmark')}: {venue.landmark}
                </span>
              )}
            </div>
          </div>

          {/* Confirmed Functions List */}
          <div className="p-3 rounded-xl bg-white/70 border border-gold/25 space-y-1">
            <span className="text-[11px] uppercase tracking-wider text-maroon-800 font-bold block">
              {t('इस स्थल पर आयोजित कार्यक्रम', 'Functions at this Venue')}:
            </span>
            <ul className="space-y-1">
              {(language === 'hi' ? venue.confirmedFunctionsHindi : venue.confirmedFunctions).map((fn, idx) => (
                <li key={idx} className="text-xs text-maroon-900 flex items-center gap-1.5 font-medium">
                  <span className="text-gold text-sm font-bold">✦</span>
                  <span>{fn}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Map Status Notice */}
          {!venue.isConfirmedLocation && (
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-300/80 flex items-start gap-2 text-amber-900 text-xs">
              <AlertCircle className="w-4 h-4 text-amber-700 flex-shrink-0 mt-0.5" />
              <span>
                {t(
                  'सटीक गूगल मैप्स लोकेशन शीघ्र अपडेट कर दी जाएगी। पता पूर्णतः प्रमाणित है।',
                  'Exact Google Maps location will be updated soon. The address is confirmed.'
                )}
              </span>
            </div>
          )}
        </div>

        {/* Action Buttons: Directions, Copy, WhatsApp */}
        <div className="pt-3 border-t border-gold/40 space-y-2">
          {venue.googleMapsUrl ? (
            <a
              href={venue.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-maroon hover:bg-maroon-800 text-ivory text-xs sm:text-sm font-semibold transition-all shadow-sm active:scale-95"
            >
              <Navigation className="w-4 h-4 text-gold-light" />
              <span>{t('गूगल मैप्स पर देखें', 'Get Google Maps Directions')}</span>
            </a>
          ) : (
            <button
              disabled
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-maroon/20 text-maroon-900/60 text-xs sm:text-sm font-medium cursor-not-allowed border border-maroon/10"
              title="Location link will be updated soon"
            >
              <Navigation className="w-4 h-4 text-maroon/40" />
              <span>{t('सटीक मैप लिंक शीघ्र उपलब्ध होगा', 'Exact Maps link updating soon')}</span>
            </button>
          )}

          {/* Secondary Action Row: Copy Address & WhatsApp Share */}
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={handleCopyAddress}
              className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-white/80 hover:bg-white text-maroon-900 border border-gold/50 text-xs font-medium transition-all"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700 font-semibold">{t('कॉपी हुआ!', 'Copied!')}</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-maroon" />
                  <span>{t('पता कॉपी करें', 'Copy Address')}</span>
                </>
              )}
            </button>

            <button
              onClick={handleShareWhatsApp}
              className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 text-xs font-semibold transition-all"
            >
              <Share2 className="w-3.5 h-3.5 text-emerald-700" />
              <span>{t('लोकेशन भेजें', 'Share Location')}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
