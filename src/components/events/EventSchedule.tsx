import React, { useState } from 'react';
import { weddingConfig } from '../../config/weddingConfig';
import { WeddingEvent } from '../../types/wedding';
import { EventCard } from './EventCard';
import { RoyalDivider } from '../common/RoyalMotifs';
import { useLanguage } from '../../context/LanguageContext';
import { CalendarDays } from 'lucide-react';

interface EventScheduleProps {
  onAddToCalendar: (event: WeddingEvent) => void;
  onOpenLocation: (event: WeddingEvent) => void;
}

export const EventSchedule: React.FC<EventScheduleProps> = ({
  onAddToCalendar,
  onOpenLocation,
}) => {
  const { language, t } = useLanguage();
  const [selectedDay, setSelectedDay] = useState<string>('all');

  const filteredEvents =
    selectedDay === 'all'
      ? weddingConfig.events
      : weddingConfig.events.filter((e) => e.dateISO === selectedDay);

  const dayTabs = [
    { id: 'all', labelEn: 'All Functions (7)', labelHi: 'संपूर्ण कार्यक्रम (7)' },
    { id: '2026-12-05', labelEn: '5 Dec • Puja, Haldi & Matkor', labelHi: '05 दिस. • पूजन, हल्दी एवं मटकोर' },
    { id: '2026-12-06', labelEn: '6 Dec • Baraat & Vivah', labelHi: '06 दिस. • बारात एवं शुभ विवाह' },
    { id: '2026-12-07', labelEn: '7 Dec • Bahu Bhoj', labelHi: '07 दिस. • बहू भोज' },
  ];

  return (
    <section id="events" className="py-16 sm:py-24 px-4 bg-ivory-100 relative">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
          <div className="inline-flex items-center justify-center gap-1.5 px-3 py-1 rounded-full bg-gold/15 border border-gold/40 text-maroon text-xs font-semibold uppercase tracking-wider mb-2">
            <CalendarDays className="w-3.5 h-3.5 text-gold-deep" />
            <span>{t('पावन विवाह कार्यक्रम', 'Wedding Itinerary')}</span>
          </div>

          <h2 className="font-heading text-3xl sm:text-5xl font-bold text-maroon tracking-tight">
            {t('मांगलिक कार्यक्रम विवरण', 'Celebration Schedule')}
          </h2>

          <p className="font-hindi text-maroon-800 text-base sm:text-xl font-medium mt-1">
            {t('तीन दिवसीय पावन उत्सव एवं मांगलिक बेला', 'Three Days of Joyous Celebrations & Auspicious Traditions')}
          </p>

          <RoyalDivider variant="ornate" className="my-3 text-gold" />

          <p className="font-body text-maroon-900/80 text-xs sm:text-sm leading-relaxed">
            {t(
              'सत्यनारायण पूजन, हल्दी, मेहंदी, मटकोर, बारात, पावन विवाह एवं बहू भोज का संपूर्ण कार्यक्रम विवरण।',
              'Chronological itinerary of Satyanarayan Pujan, Haldi, Mehendi, Matkor, Royal Baraat, Shubh Vivah, and Bahu Bhoj.'
            )}
          </p>
        </div>

        {/* Day Filter Tabs */}
        <div className="flex items-center justify-center gap-2 mb-8 flex-wrap">
          {dayTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedDay(tab.id)}
              className={`px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 border shadow-2xs ${
                selectedDay === tab.id
                  ? 'bg-maroon text-white border-maroon shadow-md'
                  : 'bg-white text-maroon-900 border-gold/40 hover:bg-gold/15'
              }`}
            >
              {language === 'hi' ? tab.labelHi : tab.labelEn}
            </button>
          ))}
        </div>

        {/* Event Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredEvents.map((event, index) => (
            <EventCard
              key={event.id}
              event={event}
              index={index}
              onAddToCalendar={onAddToCalendar}
              onOpenLocation={onOpenLocation}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
