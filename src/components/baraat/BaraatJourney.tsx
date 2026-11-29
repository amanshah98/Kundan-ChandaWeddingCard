import React from 'react';
import { weddingConfig } from '../../config/weddingConfig';
import { RoyalDivider } from '../common/RoyalMotifs';
import {
  Car,
  Clock,
  MapPin,
  Phone,
  MessageCircle,
  Navigation,
  Sparkles,
  Users,
  Compass,
} from 'lucide-react';

interface BaraatJourneyProps {
  onNavigateToVenue: (venueId: string) => void;
}

export const BaraatJourney: React.FC<BaraatJourneyProps> = ({ onNavigateToVenue }) => {
  const { baraat } = weddingConfig;
  const coordinator = baraat.coordinator;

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
          <span>Wedding Procession &amp; Travel</span>
        </div>

        <h2 className="font-heading text-3xl sm:text-5xl font-bold text-gold-light tracking-tight">
          {baraat.title}
        </h2>

        <p className="font-hindi text-gold text-lg sm:text-2xl font-semibold mt-1">
          {baraat.titleHindi}
        </p>

        <RoyalDivider variant="ornate" color="#FFE8A3" className="my-3 text-gold" />

        <p className="font-body text-ivory/80 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
          Join Kundan in his joyous royal Baraat procession to the wedding hall with wedding music, celebrations and floral fanfare.
        </p>

        {/* Procession Illustration Graphic */}
        <div className="my-8 max-w-3xl mx-auto p-4 sm:p-6 rounded-2xl bg-maroon-800/60 border border-gold/40 backdrop-blur-sm shadow-royal">
          <div className="flex items-center justify-center gap-4 text-gold mb-3">
            <Sparkles className="w-5 h-5 text-gold animate-pulse" />
            <span className="font-heading text-lg sm:text-xl font-bold text-gold-shimmer tracking-wider uppercase">
              Car Convoy Arranged for All Baraatis
            </span>
            <Sparkles className="w-5 h-5 text-gold animate-pulse" />
          </div>

          {/* Visual Journey Timeline Diagram: Kundan's Home -> Car Transport -> Wedding Hall */}
          <div className="relative my-6 px-2 sm:px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
              {/* Step 1: Assembly at Kundan's Home */}
              <div className="flex flex-col items-center p-4 rounded-xl bg-maroon-900/80 border border-gold/40 text-center shadow-md">
                <div className="w-12 h-12 rounded-full bg-gold/20 border-2 border-gold flex items-center justify-center text-gold mb-2 shadow-inner">
                  <MapPin className="w-6 h-6 text-gold-light" />
                </div>
                <span className="text-[11px] uppercase tracking-wider text-gold-shimmer font-semibold">
                  Origin / Assembly
                </span>
                <h4 className="font-heading text-lg font-bold text-white mt-0.5">
                  {baraat.pickupLocation}
                </h4>
                <p className="text-xs text-ivory/70 mt-1">
                  {baraat.pickupAddress || 'Address will be updated soon'}
                </p>
                <button
                  onClick={() => onNavigateToVenue('venue-kundan-home')}
                  className="mt-3 text-xs text-gold underline hover:text-gold-light transition-colors"
                >
                  View Assembly Location ➜
                </button>
              </div>

              {/* Step 2: Car Transportation Middle Connector */}
              <div className="flex flex-col items-center justify-center py-2 text-center">
                <div className="hidden md:flex items-center w-full justify-center">
                  <div className="h-[2px] flex-1 bg-gradient-to-r from-gold/30 to-gold" />
                  <div className="px-3 py-2 rounded-full bg-gold text-maroon-950 font-bold flex items-center gap-1.5 shadow-glow">
                    <Car className="w-5 h-5 animate-pulse" />
                    <span className="text-xs uppercase tracking-wider">Car Convoy</span>
                  </div>
                  <div className="h-[2px] flex-1 bg-gradient-to-l from-gold/30 to-gold" />
                </div>

                <div className="md:hidden flex items-center gap-2 text-gold py-1">
                  <span className="h-4 w-[2px] bg-gold" />
                  <Car className="w-5 h-5 animate-pulse" />
                  <span className="text-xs font-semibold">Car Transportation</span>
                  <span className="h-4 w-[2px] bg-gold" />
                </div>

                <p className="text-[11px] text-ivory/80 mt-2">
                  Sunday, 6 December 2026
                </p>
                <span className="text-[10px] text-gold-light/90 italic">
                  Arranged for all Baraat guests
                </span>
              </div>

              {/* Step 3: Destination Wedding Hall, Purnea */}
              <div className="flex flex-col items-center p-4 rounded-xl bg-maroon-900/80 border border-gold/40 text-center shadow-md">
                <div className="w-12 h-12 rounded-full bg-gold/20 border-2 border-gold flex items-center justify-center text-gold mb-2 shadow-inner">
                  <Compass className="w-6 h-6 text-gold-light" />
                </div>
                <span className="text-[11px] uppercase tracking-wider text-gold-shimmer font-semibold">
                  Destination / Vivah
                </span>
                <h4 className="font-heading text-lg font-bold text-white mt-0.5">
                  {baraat.destination}
                </h4>
                <p className="text-xs text-ivory/70 mt-1">
                  {baraat.destinationAddress || 'Purnea, Bihar (Address to be updated)'}
                </p>
                <button
                  onClick={() => onNavigateToVenue('venue-wedding-hall')}
                  className="mt-3 text-xs text-gold underline hover:text-gold-light transition-colors"
                >
                  View Wedding Hall ➜
                </button>
              </div>
            </div>
          </div>

          {/* Important Guest Message in English & Hindi */}
          <div className="mt-6 p-4 sm:p-5 rounded-xl bg-gradient-to-r from-gold/15 via-gold/25 to-gold/15 border border-gold/60 text-left">
            <div className="flex items-start gap-3">
              <Users className="w-6 h-6 text-gold flex-shrink-0 mt-0.5" />
              <div className="space-y-2">
                <h5 className="font-heading text-base sm:text-lg font-bold text-gold-shimmer">
                  Important Information for All Baraatis
                </h5>
                <p className="font-body text-xs sm:text-sm text-ivory leading-relaxed">
                  “{baraat.descriptionEn}”
                </p>
                <p className="font-hindi text-xs sm:text-sm text-gold-light font-medium leading-relaxed pt-1 border-t border-gold/20">
                  “{baraat.descriptionHi}”
                </p>
              </div>
            </div>
          </div>

          {/* Timings and Schedule Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4 text-left">
            <div className="p-3 rounded-lg bg-maroon-900/60 border border-gold/30 flex items-center gap-3">
              <Clock className="w-5 h-5 text-gold flex-shrink-0" />
              <div>
                <span className="block text-[10px] uppercase tracking-wider text-gold/80 font-semibold">
                  Assembly &amp; Reporting Time
                </span>
                <span className="font-heading text-sm sm:text-base font-bold text-white">
                  {baraat.reportingTime || 'Details will be updated soon'}
                </span>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-maroon-900/60 border border-gold/30 flex items-center gap-3">
              <Clock className="w-5 h-5 text-gold flex-shrink-0" />
              <div>
                <span className="block text-[10px] uppercase tracking-wider text-gold/80 font-semibold">
                  Baraat Departure Time
                </span>
                <span className="font-heading text-sm sm:text-base font-bold text-white">
                  {baraat.departureTime || 'Details will be updated soon'}
                </span>
              </div>
            </div>
          </div>

          {/* Transportation Coordinator Contact Card */}
          <div className="mt-6 p-4 rounded-xl bg-maroon-950/70 border border-gold/40 text-left">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div>
                <span className="text-[10px] uppercase tracking-wider text-gold font-semibold block">
                  Transportation Coordinator
                </span>
                <p className="font-heading text-base font-bold text-white">
                  {coordinator.name || 'Transportation Helpdesk'}
                </p>
                <p className="text-xs text-ivory/70">
                  {coordinator.phone
                    ? `Contact: ${coordinator.phone}`
                    : 'Coordinator contact number will be updated soon'}
                </p>
              </div>

              {/* Call and WhatsApp Action Buttons */}
              <div className="flex items-center gap-2 flex-wrap">
                {coordinator.phone ? (
                  <a
                    href={`tel:${coordinator.phone.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-gold hover:bg-gold-light text-maroon-950 text-xs font-bold transition-all shadow-sm"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Call Coordinator</span>
                  </a>
                ) : (
                  <button
                    disabled
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-maroon-800 text-ivory/40 text-xs font-medium cursor-not-allowed border border-gold/20"
                    title="Number will be updated soon"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Call Coordinator (Soon)</span>
                  </button>
                )}

                {coordinator.whatsapp ? (
                  <a
                    href={`https://wa.me/${coordinator.whatsapp.replace(/[^0-9]/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all shadow-sm"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>
                ) : (
                  <button
                    disabled
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-maroon-800 text-ivory/40 text-xs font-medium cursor-not-allowed border border-gold/20"
                    title="WhatsApp will be updated soon"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp (Soon)</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Quick Route and Navigation Buttons */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
            <button
              onClick={() => onNavigateToVenue('venue-kundan-home')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gold/20 hover:bg-gold/30 text-gold-light border border-gold/50 text-xs font-semibold transition-all"
            >
              <Navigation className="w-3.5 h-3.5 text-gold" />
              <span>Open Pickup Location</span>
            </button>

            <button
              onClick={() => onNavigateToVenue('venue-wedding-hall')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gold/20 hover:bg-gold/30 text-gold-light border border-gold/50 text-xs font-semibold transition-all"
            >
              <Navigation className="w-3.5 h-3.5 text-gold" />
              <span>Open Wedding Hall Location</span>
            </button>

            {baraat.routeMapUrl ? (
              <a
                href={baraat.routeMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-gold via-gold-light to-gold text-maroon-950 font-bold text-xs shadow-md hover:shadow-glow transition-all"
              >
                <Compass className="w-3.5 h-3.5 text-maroon-900" />
                <span>View Complete Driving Route</span>
              </a>
            ) : (
              <button
                disabled
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-maroon-800/80 text-ivory/50 border border-gold/20 text-xs font-medium cursor-not-allowed"
                title="Driving route map will be updated soon"
              >
                <Compass className="w-3.5 h-3.5" />
                <span>View Complete Route (Updating Soon)</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
