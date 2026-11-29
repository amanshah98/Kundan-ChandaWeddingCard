import React from 'react';
import { weddingConfig } from '../../config/weddingConfig';
import { WeddingEvent } from '../../types/wedding';
import { EventCard } from './EventCard';
import { RoyalDivider } from '../common/RoyalMotifs';
import { CalendarDays } from 'lucide-react';

interface EventScheduleProps {
  onAddToCalendar: (event: WeddingEvent) => void;
  onOpenLocation: (event: WeddingEvent) => void;
}

export const EventSchedule: React.FC<EventScheduleProps> = ({
  onAddToCalendar,
  onOpenLocation,
}) => {
  return (
    <section id="events" className="py-16 sm:py-24 px-4 bg-ivory-100 relative">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center justify-center gap-1.5 px-3 py-1 rounded-full bg-gold/15 border border-gold/40 text-maroon text-xs font-semibold uppercase tracking-wider mb-2">
            <CalendarDays className="w-3.5 h-3.5 text-gold-deep" />
            <span>Wedding Itinerary</span>
          </div>

          <h2 className="font-heading text-3xl sm:text-5xl font-bold text-maroon tracking-tight">
            Celebration Schedule
          </h2>

          <p className="font-hindi text-maroon-800 text-lg sm:text-xl font-medium mt-1">
            शुभ विवाह कार्यक्रम
          </p>

          <RoyalDivider variant="ornate" className="my-3 text-gold" />

          <p className="font-body text-maroon-900/80 text-xs sm:text-sm leading-relaxed">
            Three days of joyous festivities, sacred Vedic rituals, vibrant colors, music and royal feast in Purnea, Bihar.
          </p>
        </div>

        {/* 3 Event Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {weddingConfig.events.map((event, index) => (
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
