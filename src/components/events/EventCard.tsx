import React from 'react';
import { WeddingEvent } from '../../types/wedding';
import { useLanguage } from '../../context/LanguageContext';
import { Calendar, Clock, MapPin, Navigation, Shirt, Sparkles } from 'lucide-react';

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
  const isMehendi = event.id === 'mehendi';

  const getBorderColor = () => {
    if (isHaldi) return 'border-amber-400/90 hover:border-amber-500';
    if (isVivah || isBaraat) return 'border-maroon/85 hover:border-maroon';
    if (isMatkor) return 'border-orange-500/90 hover:border-orange-600';
    if (isMehendi) return 'border-emerald-600/90 hover:border-emerald-700';
    return 'border-emerald-700/80 hover:border-emerald-800';
  };

  const getBadgeStyle = () => {
    if (isHaldi) return 'bg-amber-100 text-amber-950 border-amber-300/80';
    if (isVivah || isBaraat) return 'bg-maroon-100 text-maroon-950 border-maroon-300/80';
    if (isMatkor) return 'bg-orange-100 text-orange-950 border-orange-300/80';
    if (isMehendi) return 'bg-emerald-100 text-emerald-950 border-emerald-300/80';
    return 'bg-emerald-100 text-emerald-950 border-emerald-300/80';
  };

  return (
    <div
      className={`relative flex flex-col justify-between rounded-3xl bg-gradient-to-b from-[#FFFDF9] via-[#FFF9EE] to-[#FFF5E1] border-2 shadow-card hover:shadow-royal transition-all duration-300 overflow-hidden ${getBorderColor()}`}
    >
      {/* Top Header Row with Badge & Sequence Number */}
      <div className="p-5 sm:p-6 pb-2 text-left">
        <div className="flex items-center justify-between gap-2 mb-3">
          {event.badge && (
            <span
              className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border shadow-xs ${getBadgeStyle()}`}
            >
              {language === 'hi' ? event.badgeHindi || event.badge : event.badge}
            </span>
          )}

          {/* Sequence Number */}
          <div className="w-8 h-8 rounded-full bg-gold/90 text-maroon-950 font-bold font-heading flex items-center justify-center text-sm shadow-sm border border-gold/50 ml-auto">
            0{index + 1}
          </div>
        </div>

        {/* Event Titles - Royal high-contrast colors */}
        <div className="pt-1 pb-1">
          <h3 className="font-hindi text-2xl sm:text-3xl font-bold text-maroon tracking-wide leading-tight">
            {event.titleHindi}
          </h3>
          <p className="font-heading text-lg sm:text-xl font-bold text-maroon-900 tracking-wide mt-1">
            {event.title}
          </p>
        </div>

        <div className="my-3 h-[1px] w-full bg-gradient-to-r from-gold/10 via-gold/40 to-gold/10" />
      </div>

      {/* Content Body */}
      <div className="px-5 sm:px-6 pb-6 flex-1 flex flex-col justify-between text-left">
        <div className="space-y-3.5">
          {/* Date & Time Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
            <div className="flex items-center gap-2 p-2.5 rounded-xl bg-gold/15 border border-gold/40">
              <Calendar className="w-4 h-4 text-maroon flex-shrink-0" />
              <div>
                <span className="block text-[10px] uppercase tracking-wider text-maroon-800 font-bold">
                  {t('दिनांक', 'Date')}
                </span>
                <span className="font-heading font-bold text-maroon text-xs sm:text-sm">
                  {language === 'hi' ? event.dateHindi || event.date : event.date}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 p-2.5 rounded-xl bg-gold/15 border border-gold/40">
              <Clock className="w-4 h-4 text-maroon flex-shrink-0" />
              <div>
                <span className="block text-[10px] uppercase tracking-wider text-maroon-800 font-bold">
                  {t('समय', 'Time')}
                </span>
                <span className="font-body text-xs text-maroon-950 font-semibold">
                  {event.time
                    ? (language === 'hi' ? event.timeHindi || event.time : event.time)
                    : t('समय शीघ्र सूचित किया जाएगा', 'Time to be confirmed')}
                </span>
              </div>
            </div>
          </div>

          {/* Description */}
          <p className="font-body text-maroon-950/90 text-xs sm:text-sm leading-relaxed font-normal">
            {language === 'hi' ? event.descriptionHindi : event.description}
          </p>

          {/* Venue Info */}
          <div className="p-3.5 rounded-xl bg-white/90 border border-gold/40 space-y-0.5 shadow-2xs">
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-maroon flex-shrink-0 mt-0.5" />
              <div>
                <span className="block font-heading font-bold text-maroon text-xs sm:text-sm">
                  {language === 'hi' ? event.venueNameHindi : event.venueName}
                </span>
                <span className="block font-body text-[11px] sm:text-xs text-maroon-900/85">
                  {language === 'hi'
                    ? event.venueAddressHindi || event.venueAddress
                    : event.venueAddress || t('स्थान शीघ्र सूचित किया जाएगा', 'Venue to be confirmed')}
                </span>
              </div>
            </div>
          </div>

          {/* Special Baraat Note */}
          {isBaraat && (
            <div className="p-2.5 rounded-xl bg-maroon-50 border border-maroon-200/80 flex items-center gap-2 text-maroon">
              <Sparkles className="w-4 h-4 text-maroon flex-shrink-0" />
              <p className="text-xs font-hindi font-medium">
                {t('सभी बारातियों के लिए कुन्दन निवास से कारों की सुगम व्यवस्था की गई है।', 'Car transportation arranged for all Baraatis departing from Kundan Niwas.')}
              </p>
            </div>
          )}

          {/* Dress Code Palette Mini Preview if available */}
          {event.dressCode && (
            <div className="pt-2 border-t border-gold/30">
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="inline-flex items-center gap-1 font-semibold text-maroon-900 text-[11px]">
                  <Shirt className="w-3.5 h-3.5 text-gold-deep" />
                  {t('परिधान', 'Attire')}: {language === 'hi' ? event.dressCode.titleHindi || event.dressCode.title : event.dressCode.title}
                </span>
              </div>
              <div className="flex items-center gap-1.5 flex-wrap">
                {event.dressCode.colors.map((color) => (
                  <div
                    key={color.name}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white border border-gold/30 text-[10px] shadow-2xs"
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full border border-black/20"
                      style={{ backgroundColor: color.hex }}
                    />
                    <span className="text-maroon-950 font-medium">{color.name}</span>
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

