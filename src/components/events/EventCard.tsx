import React from 'react';
import { WeddingEvent } from '../../types/wedding';
import { Calendar, Clock, MapPin, Navigation, Sparkles, Shirt } from 'lucide-react';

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
  // Theme color accents based on event
  const isHaldi = event.id === 'haldi-matkor';
  const isWedding = event.id === 'shubh-vivah';

  const getBorderColor = () => {
    if (isHaldi) return 'border-amber-400/80 hover:border-amber-500';
    if (isWedding) return 'border-maroon/80 hover:border-maroon';
    return 'border-emerald-700/80 hover:border-emerald-800';
  };

  const getBadgeBg = () => {
    if (isHaldi) return 'bg-amber-100 text-amber-900 border-amber-300';
    if (isWedding) return 'bg-maroon-100 text-maroon-900 border-maroon-300';
    return 'bg-emerald-100 text-emerald-900 border-emerald-300';
  };

  return (
    <div
      className={`relative flex flex-col justify-between rounded-3xl bg-gradient-to-b from-[#FFFDF9] via-[#FFF9EE] to-[#FFF5E1] border-2 shadow-card hover:shadow-royal transition-all duration-300 overflow-hidden ${getBorderColor()}`}
    >
      {/* Top Banner & Image */}
      <div className="relative h-48 sm:h-56 w-full overflow-hidden">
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
              {event.badge}
            </span>
          </div>
        )}

        {/* Event Sequence Number */}
        <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gold/90 text-maroon-900 font-bold font-heading flex items-center justify-center text-sm shadow-md border border-white">
          0{index + 1}
        </div>

        {/* Floating Titles over image base */}
        <div className="absolute bottom-3 left-4 right-4 text-left">
          <p className="font-hindi text-gold-shimmer text-base sm:text-lg font-semibold drop-shadow">
            {event.titleHindi}
          </p>
          <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white tracking-wide drop-shadow-md">
            {event.title}
          </h3>
        </div>
      </div>

      {/* Content Body */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between text-left">
        <div className="space-y-4">
          {/* Date & Time Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
            <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-gold/10 border border-gold/30">
              <Calendar className="w-5 h-5 text-maroon flex-shrink-0" />
              <div>
                <span className="block text-[10px] uppercase tracking-wider text-maroon-700 font-semibold">
                  Date
                </span>
                <span className="font-heading font-bold text-maroon text-sm sm:text-base">
                  {event.date}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-gold/10 border border-gold/30">
              <Clock className="w-5 h-5 text-maroon flex-shrink-0" />
              <div>
                <span className="block text-[10px] uppercase tracking-wider text-maroon-700 font-semibold">
                  Time
                </span>
                <span className="font-body text-xs sm:text-sm text-maroon-900 font-medium">
                  {event.time ? event.time : event.timeLabel || 'To be updated soon'}
                </span>
              </div>
            </div>
          </div>

          {/* Description */}
          <p className="font-body text-maroon-900/85 text-xs sm:text-sm leading-relaxed">
            {event.description}
          </p>

          {/* Venue Info */}
          <div className="p-3 rounded-xl bg-white/70 border border-gold/30 space-y-1">
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-maroon flex-shrink-0 mt-0.5" />
              <div>
                <span className="block font-heading font-bold text-maroon text-sm sm:text-base">
                  {event.venueName}
                </span>
                <span className="block font-body text-xs text-maroon-800/80">
                  {event.venueAddress || 'Address will be updated soon'}
                </span>
              </div>
            </div>
          </div>

          {/* Special Baraat note for Wedding Ceremony */}
          {isWedding && (
            <div className="p-2.5 rounded-xl bg-maroon-50 border border-maroon-200 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-maroon flex-shrink-0" />
              <p className="text-xs text-maroon font-medium">
                Car transportation arranged for all Baraatis departing from Kundan's home.
              </p>
            </div>
          )}

          {/* Dress Code Palette Mini Preview */}
          <div className="pt-2 border-t border-gold/30">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="inline-flex items-center gap-1 font-semibold text-maroon-800">
                <Shirt className="w-3.5 h-3.5 text-gold-deep" />
                Dress Theme: {event.dressCode.title}
              </span>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              {event.dressCode.colors.map((color) => (
                <div
                  key={color.name}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white border border-gray-200 text-[11px] shadow-2xs"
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
        </div>

        {/* Action Buttons */}
        <div className="mt-6 pt-3 border-t border-gold/40 flex items-center gap-2.5">
          <button
            onClick={() => onAddToCalendar(event)}
            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-maroon text-ivory hover:bg-maroon-800 text-xs sm:text-sm font-semibold transition-all duration-200 shadow-sm active:scale-95"
          >
            <Calendar className="w-4 h-4 text-gold-light" />
            <span>Add to Calendar</span>
          </button>

          <button
            onClick={() => onOpenLocation(event)}
            className="flex items-center justify-center gap-1.5 py-2.5 px-3.5 rounded-xl bg-gold/20 hover:bg-gold/30 text-maroon border border-gold/60 text-xs sm:text-sm font-semibold transition-all duration-200 active:scale-95"
            title="View venue and map details"
          >
            <Navigation className="w-4 h-4 text-maroon" />
            <span>Directions</span>
          </button>
        </div>
      </div>
    </div>
  );
};
