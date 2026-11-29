import React, { useState } from 'react';
import { VenueDetail } from '../../types/wedding';
import { MapPin, Navigation, Copy, Check, Share2, Compass } from 'lucide-react';

interface VenueCardProps {
  venue: VenueDetail;
}

export const VenueCard: React.FC<VenueCardProps> = ({ venue }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = () => {
    if (!venue.address) return;
    const fullText = `${venue.name}, ${venue.address}`;
    navigator.clipboard.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleShareWhatsApp = () => {
    const message = encodeURIComponent(
      `📍 Wedding Venue Location:\n*${venue.name}* (${venue.role})\nAddress: ${
        venue.address || 'Purnea, Bihar'
      }\n${venue.googleMapsUrl ? `Google Maps: ${venue.googleMapsUrl}` : ''}`
    );
    window.open(`https://api.whatsapp.com/send?text=${message}`, '_blank');
  };

  return (
    <div
      id={venue.id}
      className="flex flex-col justify-between rounded-3xl bg-gradient-to-b from-[#FFFDF9] via-[#FFF9EE] to-[#FFF5E1] border-2 border-gold/70 shadow-card hover:shadow-royal transition-all duration-300 overflow-hidden text-left"
    >
      {/* Venue Photo & Role Badge */}
      <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-maroon-900">
        <img
          src={venue.image}
          alt={venue.name}
          loading="lazy"
          className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-maroon-950/80 via-transparent to-transparent" />

        {/* Role Pill */}
        <div className="absolute top-3 left-3">
          <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-gold text-maroon-950 shadow-md border border-white/60">
            {venue.role}
          </span>
        </div>

        {/* Venue Title over image base */}
        <div className="absolute bottom-3 left-3 right-3">
          <h3 className="font-heading text-xl sm:text-2xl font-bold text-white drop-shadow-md">
            {venue.name}
          </h3>
          {venue.nameHindi && (
            <p className="font-hindi text-gold-shimmer text-xs sm:text-sm font-semibold">
              {venue.nameHindi}
            </p>
          )}
        </div>
      </div>

      {/* Details Body */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-3">
          {/* Address Line */}
          <div className="flex items-start gap-2.5 p-3 rounded-xl bg-gold/10 border border-gold/30">
            <MapPin className="w-5 h-5 text-maroon flex-shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm">
              <span className="block font-semibold text-maroon-900">
                {venue.address || 'Address will be updated soon'}
              </span>
              {venue.landmark && (
                <span className="block text-maroon-800/80 text-xs mt-0.5">
                  Landmark: {venue.landmark}
                </span>
              )}
            </div>
          </div>

          {/* Embedded Google Maps if URL is available */}
          {venue.embedMapUrl ? (
            <div className="w-full h-44 rounded-xl overflow-hidden border border-gold/40 shadow-inner">
              <iframe
                title={`Map for ${venue.name}`}
                src={venue.embedMapUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          ) : (
            <div className="w-full py-4 px-3 rounded-xl bg-ivory-200/60 border border-gold/30 text-center">
              <Compass className="w-6 h-6 text-gold-deep mx-auto mb-1 opacity-70" />
              <p className="text-xs font-medium text-maroon-800">
                Exact Map Location Pin
              </p>
              <p className="text-[11px] text-maroon-700/80 italic mt-0.5">
                Location link will be updated soon by the wedding host.
              </p>
            </div>
          )}
        </div>

        {/* Action Buttons: Directions, Copy, WhatsApp */}
        <div className="pt-3 border-t border-gold/40 space-y-2">
          {/* Directions Button */}
          {venue.googleMapsUrl || venue.directionsUrl ? (
            <a
              href={venue.googleMapsUrl || venue.directionsUrl || '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-maroon hover:bg-maroon-800 text-ivory text-xs sm:text-sm font-semibold transition-all shadow-sm active:scale-95"
            >
              <Navigation className="w-4 h-4 text-gold-light" />
              <span>Get Directions</span>
            </a>
          ) : (
            <button
              disabled
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-maroon/20 text-maroon-900/50 text-xs sm:text-sm font-medium cursor-not-allowed border border-maroon/10"
              title="Google Maps link will be updated soon"
            >
              <Navigation className="w-4 h-4 text-maroon/40" />
              <span>Location will be updated soon</span>
            </button>
          )}

          {/* Secondary Action Row: Copy Address & WhatsApp Share */}
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={handleCopyAddress}
              disabled={!venue.address}
              className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-white/80 hover:bg-white text-maroon-900 border border-gold/50 text-xs font-medium transition-all"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700 font-semibold">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-maroon" />
                  <span>Copy Address</span>
                </>
              )}
            </button>

            <button
              onClick={handleShareWhatsApp}
              className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 text-xs font-semibold transition-all"
            >
              <Share2 className="w-3.5 h-3.5 text-emerald-700" />
              <span>Share Location</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
