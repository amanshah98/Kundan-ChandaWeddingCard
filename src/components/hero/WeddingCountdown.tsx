import React from 'react';
import { useCountdown, useUpcomingFunction } from '../../hooks/useCountdown';
import { useLanguage } from '../../context/LanguageContext';
import { Sparkles, Heart, BellRing, Clock } from 'lucide-react';

interface WeddingCountdownProps {
  targetDate: string;
}

export const WeddingCountdown: React.FC<WeddingCountdownProps> = ({ targetDate }) => {
  const { language, t } = useLanguage();
  const { days, hours, minutes, seconds, isStarted, isCompleted, formattedTextEn, formattedTextHi } =
    useCountdown(targetDate);
  const upcoming = useUpcomingFunction();

  // If wedding day has arrived or passed
  if (isStarted || isCompleted) {
    return (
      <div className="w-full max-w-xl mx-auto my-6 px-4 py-5 rounded-2xl bg-gradient-to-r from-maroon/95 via-maroon-800 to-maroon/95 text-ivory border-2 border-gold shadow-royal text-center">
        <div className="flex items-center justify-center gap-2 text-gold mb-1.5">
          <Sparkles className="w-5 h-5 text-gold animate-pulse" />
          <Heart className="w-5 h-5 text-rose-soft fill-rose-soft" />
          <Sparkles className="w-5 h-5 text-gold animate-pulse" />
        </div>
        <p className="font-heading text-xl sm:text-2xl font-bold text-gold-shimmer">
          {language === 'hi' ? formattedTextHi : formattedTextEn}
        </p>
        <p className="font-hindi text-gold-light/90 text-sm mt-1">
          {t('॥ आप सभी का आशीर्वाद एवं स्नेह सादर प्रार्थनीय है ॥', 'Your blessings and presence are warmly cherished.')}
        </p>
      </div>
    );
  }

  const units = [
    { labelEn: 'Days', labelHi: 'दिन', value: days },
    { labelEn: 'Hours', labelHi: 'घंटे', value: hours },
    { labelEn: 'Minutes', labelHi: 'मिनट', value: minutes },
    { labelEn: 'Seconds', labelHi: 'सेकंड', value: seconds, isLive: true },
  ];

  return (
    <div className="w-full max-w-2xl mx-auto my-6 px-3">
      {/* Countdown Label */}
      <div className="flex items-center justify-center gap-2 mb-3">
        <span className="h-[1px] w-8 sm:w-12 bg-gradient-to-r from-transparent to-gold" />
        <span className="font-heading uppercase tracking-widest text-xs sm:text-sm text-gold-deep font-semibold">
          {t('शुभ विवाह काउंटडाउन', 'Countdown to Shubh Vivah')}
        </span>
        <span className="h-[1px] w-8 sm:w-12 bg-gradient-to-l from-transparent to-gold" />
      </div>

      {/* Grid of 4 Countdown Cards */}
      <div className="grid grid-cols-4 gap-2 sm:gap-4">
        {units.map((unit) => (
          <div
            key={unit.labelEn}
            className="relative flex flex-col items-center justify-center p-2.5 sm:p-4 rounded-xl sm:rounded-2xl bg-gradient-to-b from-[#FFFDF9] via-[#FFF8E7] to-[#F5E6BE] border-2 border-gold/70 shadow-md group hover:border-gold transition-all"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-gold mb-1 hidden sm:block" />

            <span
              className={`font-couple font-bold text-2xl sm:text-4xl md:text-5xl text-maroon tracking-tight ${
                unit.isLive ? 'animate-pulse-slow' : ''
              }`}
            >
              {String(unit.value).padStart(2, '0')}
            </span>

            <span className="font-body uppercase text-[10px] sm:text-xs tracking-wider text-maroon-800 font-semibold mt-1">
              {language === 'hi' ? unit.labelHi : unit.labelEn}
            </span>
          </div>
        ))}
      </div>

      <p className="text-center text-[11px] text-maroon-800/70 mt-2 font-body">
        {t('भारतीय मानक समय (IST) • 06 दिसंबर 2026, रात्रि 08:00 बजे', 'Indian Standard Time (IST) • 6 December 2026 at 8:00 PM')}
      </p>

      {/* Dynamic Next Upcoming Function Tracker */}
      {upcoming.event && (
        <div className="mt-4 p-3.5 rounded-2xl bg-gradient-to-r from-maroon-900/90 via-maroon-800/90 to-maroon-900/90 text-ivory border border-gold/60 shadow-md flex items-center justify-between gap-3 text-left">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-gold/20 border border-gold flex items-center justify-center text-gold flex-shrink-0 animate-pulse">
              <BellRing className="w-4 h-4 text-gold-shimmer" />
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-wider text-gold-shimmer font-semibold block">
                {upcoming.state === 'ongoing'
                  ? t('वर्तमान उत्सव', 'Active Celebration')
                  : t('आगामी कार्यक्रम', 'Next Celebration')}
              </span>
              <h4 className="font-heading text-sm sm:text-base font-bold text-white leading-tight">
                {language === 'hi' ? upcoming.event.titleHindi : upcoming.event.title}
              </h4>
              <p className="text-[11px] text-ivory/80">
                {upcoming.event.time ? (language === 'hi' ? upcoming.event.timeHindi : upcoming.event.time) : upcoming.event.date}
              </p>
            </div>
          </div>

          <div className="text-right flex-shrink-0">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gold/25 border border-gold/40 text-gold-light text-xs font-semibold">
              <Clock className="w-3 h-3 text-gold" />
              <span>{language === 'hi' ? upcoming.timeRemainingTextHi : upcoming.timeRemainingTextEn}</span>
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
