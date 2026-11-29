import React from 'react';
import { WeddingEvent } from '../../types/wedding';
import { useLanguage } from '../../context/LanguageContext';
import { Calendar, Clock, MapPin, Navigation, Shirt } from 'lucide-react';

interface EventCardProps {
  event: WeddingEvent;
  onAddToCalendar: (event: WeddingEvent) => void;
  onOpenLocation: (event: WeddingEvent) => void;
  index: number;
}

export const EventCard: React.FC<EventCardProps> = ({
  event,
  onAddToCalendar,
  onOpenLocation,
  index,
}) => {
  const { language, t } = useLanguage();

  const isVivah = event.id === 'shubh-vivah';
  const isBaraat = event.id === 'baraat';
  const isHaldi = event.id === 'haldi';
  const isMatkor = event.id === 'matkor';

  const getBorderColor = () => {
    if (isHaldi) return 'border-amber-400/80 hover:border-amber-500';
    if (isVivah || isBaraat) return 'border-maroon/80 hover:border-maroon';
    if (isMatkor) return 'border-orange-500/80 hover:border-orange-600';
    return 'border-emerald-700/80 hover:border-emerald-800';
  };

  const getBadgeBg = () => {
    if (isHaldi) return 'bg-amber-100 text-amber-900 border-amber-300';
    if (isVivah || isBaraat) return 'bg-maroon-100 text-maroon-900 border-maroon-300';
    if (isMatkor) return 'bg-orange-100 text-orange-900 border-orange-300';
    return 'bg-emerald-100 text-emerald-900 border-emerald-300';
  };

  return (
    <div
      className={`relative flex flex-col justify-between rounded-3xl bg-gradient-to-b from-[#FFFDF9] via-[#FFF9EE] to-[#FFF5E1] border-2 shadow-card hover:shadow-royal transition-all duration-300 overflow-hidden ${getBorderColor()}`}
    >
      {/* Top Banner & Image */}
      <div className="relative h-44 sm:h-52 w-full overflow-hidden bg-maroon-900">
        <img
          src={event.image}
          alt={event.title}
          loading="lazy"
          className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-maroon-950/85 via-maroon-950/40 to-transparent" />

        {/* Top Tag Badge */}
        {event.badge && (
          <div className="absolute top-4 left-4">
            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider border shadow-sm ${getBadgeBg()}`}
            >
              {language === 'hi' ? event.badgeHindi || event.badge : event.badge}
            </span>
          </div>
        )}

        {/* Event Sequence Number */}
        <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gold/90 text-maroon-900 font-bold font-heading flex items-center justify-center text-sm shadow-md border border-white">
          0{index + 1}
        </div>

        {/* Floating Titles over image base */}
        <div className="absolute bottom-3 left-4 right-4 text-left">
          <p className="font-hindi text-gold-shimmer text-base sm:text-xl font-bold drop-shadow">
            {event.titleHindi}
          </p>
          <h3 className="font-heading text-xl sm:text-2xl font-bold text-white tracking-wide drop-shadow-md">
            {event.title}
          </h3>
        </div>
      </div>

      {/* Content Body */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between text-left">
        <div className="space-y-3.5">
          {/* Date & Time Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
            <div className="flex items-center gap-2 p-2 rounded-xl bg-gold/10 border border-gold/30">
              <Calendar className="w-4 h-4 text-maroon flex-shrink-0" />
              <div>
                <span className="block text-[10px] uppercase tracking-wider text-maroon-700 font-semibold">
                  {t('दिनांक', 'Date')}
                </span>
                <span className="font-heading font-bold text-maroon text-xs sm:text-sm">
                  {language === 'hi' ? event.dateHindi || event.date : event.date}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 p-2 rounded-xl bg-gold/10 border border-gold/30">
              <Clock className="w-4 h-4 text-maroon flex-shrink-0" />
              <div>
                <span className="block text-[10px] uppercase tracking-wider text-maroon-700 font-semibold">
                  {t('समय', 'Time')}
                </span>
                <span className="font-body text-xs text-maroon-900 font-medium">
                  {event.time
                    ? (language === 'hi' ? event.timeHindi || event.time : event.time)
                    : t('समय शीघ्र सूचित किया जाएगा', 'Time to be confirmed')}
                </span>
              </div>
            </div>
          </div>

          {/* Description */}
          <p className="font-body text-maroon-900/85 text-xs sm:text-sm leading-relaxed">
            {language === 'hi' ? event.descriptionHindi : event.description}
          </p>

          {/* Venue Info */}
          <div className="p-3 rounded-xl bg-white/80 border border-gold/30 space-y-0.5">
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-maroon flex-shrink-0 mt-0.5" />
              <div>
                <span className="block font-heading font-bold text-maroon text-xs sm:text-sm">
                  {language === 'hi' ? event.venueNameHindi : event.venueName}
                </span>
                <span className="block font-body text-[11px] sm:text-xs text-maroon-800/80">
                  {language === 'hi'
                    ? event.venueAddressHindi || event.venueAddress
                    : event.venueAddress || t('स्थान शीघ्र सूचित किया जाएगा', 'Venue to be confirmed')}
                </span>
              </div>
            </div>
          </div>

          {/* Dress Code Palette Mini Preview if available */}
          {event.dressCode && (
            <div className="pt-2 border-t border-gold/30">
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="inline-flex items-center gap-1 font-semibold text-maroon-800 text-[11px]">
                  <Shirt className="w-3.5 h-3.5 text-gold-deep" />
                  {t('परिधान', 'Attire')}: {language === 'hi' ? event.dressCode.titleHindi || event.dressCode.title : event.dressCode.title}
                </span>
              </div>
              <div className="flex items-center gap-1.5 flex-wrap">
                {event.dressCode.colors.map((color) => (
                  <div
                    key={color.name}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white border border-gray-200 text-[10px] shadow-2xs"
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full border border-black/20"
                      style={{ backgroundColor: color.hex }}
                    />
                    <span className="text-maroon-900 font-medium">{color.name}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="mt-5 pt-3 border-t border-gold/40 flex items-center gap-2">
          <button
            onClick={() => onAddToCalendar(event)}
            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-maroon text-ivory hover:bg-maroon-800 text-xs font-semibold transition-all duration-200 shadow-sm active:scale-95"
          >
            <Calendar className="w-3.5 h-3.5 text-gold-light" />
            <span>{t('कैलेंडर में जोड़ें', 'Add to Calendar')}</span>
          </button>

          {event.googleMapsUrl ? (
            <a
              href={event.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-gold/20 hover:bg-gold/30 text-maroon border border-gold/60 text-xs font-semibold transition-all duration-200 active:scale-95"
              title="Google Maps"
            >
              <Navigation className="w-3.5 h-3.5 text-maroon" />
              <span>{t('दिशा-निर्देश', 'Directions')}</span>
            </a>
          ) : (
            <button
              onClick={() => onOpenLocation(event)}
              className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-gold/15 hover:bg-gold/25 text-maroon border border-gold/40 text-xs font-semibold transition-all duration-200 active:scale-95"
              title="View venue details"
            >
              <Navigation className="w-3.5 h-3.5 text-maroon" />
              <span>{t('स्थान विवरण', 'Venue Details')}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
