import React from 'react';
import { useCountdown } from '../../hooks/useCountdown';
import { Sparkles, Heart } from 'lucide-react';

interface WeddingCountdownProps {
  targetDate: string;
}

export const WeddingCountdown: React.FC<WeddingCountdownProps> = ({ targetDate }) => {
  const { days, hours, minutes, seconds, isStarted, isCompleted, formattedText } =
    useCountdown(targetDate);

  // If wedding day has arrived or passed
  if (isStarted || isCompleted) {
    return (
      <div className="w-full max-w-xl mx-auto my-6 px-4 py-4 rounded-2xl bg-gradient-to-r from-maroon/90 via-maroon-800 to-maroon/90 text-ivory border-2 border-gold shadow-royal text-center">
        <div className="flex items-center justify-center gap-2 text-gold mb-1">
          <Sparkles className="w-5 h-5 text-gold animate-pulse" />
          <Heart className="w-5 h-5 text-rose-soft fill-rose-soft" />
          <Sparkles className="w-5 h-5 text-gold animate-pulse" />
        </div>
        <p className="font-heading text-xl sm:text-2xl font-bold text-gold-shimmer">
          {formattedText}
        </p>
        <p className="font-hindi text-gold-light/90 text-sm mt-1">
          ॥ आप सभी का आशीर्वाद एवं स्नेह सादर प्रार्थनीय है ॥
        </p>
      </div>
    );
  }

  const units = [
    { label: 'Days', hindi: 'दिन', value: days },
    { label: 'Hours', hindi: 'घंटे', value: hours },
    { label: 'Minutes', hindi: 'मिनट', value: minutes },
    { label: 'Seconds', hindi: 'सेकंड', value: seconds, isLive: true },
  ];

  return (
    <div className="w-full max-w-2xl mx-auto my-6 px-3">
      {/* Label */}
      <div className="flex items-center justify-center gap-2 mb-3">
        <span className="h-[1px] w-8 sm:w-12 bg-gradient-to-r from-transparent to-gold" />
        <span className="font-heading uppercase tracking-widest text-xs sm:text-sm text-gold-deep font-semibold">
          Countdown to the Wedding Day
        </span>
        <span className="h-[1px] w-8 sm:w-12 bg-gradient-to-l from-transparent to-gold" />
      </div>

      {/* Grid of 4 Countdown Cards */}
      <div className="grid grid-cols-4 gap-2 sm:gap-4">
        {units.map((unit) => (
          <div
            key={unit.label}
            className="relative flex flex-col items-center justify-center p-2.5 sm:p-4 rounded-xl sm:rounded-2xl bg-gradient-to-b from-[#FFFDF9] via-[#FFF8E7] to-[#F5E6BE] border-2 border-gold/70 shadow-md group hover:border-gold transition-all"
          >
            {/* Top gold accent dot */}
            <div className="w-1.5 h-1.5 rounded-full bg-gold mb-1 hidden sm:block" />

            {/* Digit */}
            <span
              className={`font-couple font-bold text-2xl sm:text-4xl md:text-5xl text-maroon tracking-tight ${
                unit.isLive ? 'animate-pulse-slow' : ''
              }`}
            >
              {String(unit.value).padStart(2, '0')}
            </span>

            {/* English Label */}
            <span className="font-body uppercase text-[10px] sm:text-xs tracking-wider text-maroon-800 font-semibold mt-1">
              {unit.label}
            </span>

            {/* Hindi Label */}
            <span className="font-hindi text-[9px] sm:text-[11px] text-maroon-700/80 -mt-0.5">
              {unit.hindi}
            </span>
          </div>
        ))}
      </div>

      <p className="text-center text-[11px] text-maroon-800/70 mt-2.5 font-body">
        Indian Standard Time (IST) • 6 December 2026
      </p>
    </div>
  );
};
