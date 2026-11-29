import React from 'react';
import { weddingConfig } from '../../config/weddingConfig';
import { VenueCard } from './VenueCard';
import { RoyalDivider } from '../common/RoyalMotifs';
import { MapPin, Navigation, Car, ExternalLink } from 'lucide-react';

export const GoogleMapsSection: React.FC = () => {
  const { venues, baraat } = weddingConfig;

  return (
    <section id="venue" className="py-16 sm:py-24 px-4 bg-ivory-50 relative">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center justify-center gap-1.5 px-3 py-1 rounded-full bg-gold/15 border border-gold/40 text-maroon text-xs font-semibold uppercase tracking-wider mb-2">
            <MapPin className="w-3.5 h-3.5 text-gold-deep" />
            <span>Locations &amp; Directions</span>
          </div>

          <h2 className="font-heading text-3xl sm:text-5xl font-bold text-maroon tracking-tight">
            Wedding Venues
          </h2>

          <p className="font-hindi text-maroon-800 text-lg sm:text-xl font-medium mt-1">
            विवाह एवं उत्सव स्थल
          </p>

          <RoyalDivider variant="ornate" className="my-3 text-gold" />

          <p className="font-body text-maroon-900/80 text-xs sm:text-sm leading-relaxed">
            Conveniently navigate to the Baraat pickup point, the auspicious wedding ceremony hall, and traditional celebration venues in Purnea, Bihar.
          </p>
        </div>

        {/* Driving Directions Feature Banner: Kundan's Home -> Wedding Hall */}
        <div className="mb-10 p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-maroon-800 via-maroon to-maroon-900 text-ivory border-2 border-gold shadow-royal flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 text-left">
            <div className="w-12 h-12 rounded-full bg-gold/20 border border-gold flex items-center justify-center text-gold flex-shrink-0">
              <Car className="w-6 h-6 text-gold-light" />
            </div>
            <div>
              <h4 className="font-heading text-lg sm:text-xl font-bold text-gold-shimmer">
                Driving Route: Kundan's Home ➜ Wedding Hall, Purnea
              </h4>
              <p className="text-xs text-ivory/80 mt-0.5">
                Convenient direct navigation from the Baraat assembly point to the wedding hall.
              </p>
            </div>
          </div>

          {baraat.routeMapUrl ? (
            <a
              href={baraat.routeMapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gold hover:bg-gold-light text-maroon-950 font-bold text-xs sm:text-sm shadow-md transition-all active:scale-95 flex-shrink-0"
            >
              <Navigation className="w-4 h-4 text-maroon-900" />
              <span>Open Driving Directions</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          ) : (
            <button
              disabled
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-maroon-950/70 text-ivory/50 font-medium text-xs sm:text-sm border border-gold/30 cursor-not-allowed flex-shrink-0"
              title="Route link will be updated soon"
            >
              <Navigation className="w-4 h-4 text-ivory/40" />
              <span>Route link will be updated soon</span>
            </button>
          )}
        </div>

        {/* Venue Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {venues.map((venue) => (
            <VenueCard key={venue.id} venue={venue} />
          ))}
        </div>
      </div>
    </section>
  );
};
