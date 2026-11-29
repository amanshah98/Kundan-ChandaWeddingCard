import React, { useState } from 'react';
import { weddingConfig } from '../../config/weddingConfig';
import { WeddingEvent } from '../../types/wedding';
import { generateGoogleCalendarUrl, downloadIcsFile } from '../../utils/calendar';
import { useLanguage } from '../../context/LanguageContext';
import { X, Calendar, Download, ExternalLink } from 'lucide-react';

interface CalendarModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialEvent?: WeddingEvent | null;
}

export const CalendarModal: React.FC<CalendarModalProps> = ({
  isOpen,
  onClose,
  initialEvent = null,
}) => {
  const { language, t } = useLanguage();
  const [selectedEventId, setSelectedEventId] = useState<string>(
    initialEvent ? initialEvent.id : 'all'
  );

  if (!isOpen) return null;

  const currentEvent =
    selectedEventId === 'all'
      ? undefined
      : weddingConfig.events.find((e) => e.id === selectedEventId);

  const handleGoogleCalendar = () => {
    const url = generateGoogleCalendarUrl(currentEvent);
    window.open(url, '_blank');
  };

  const handleIcsDownload = () => {
    downloadIcsFile(currentEvent);
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200 select-none"
      role="dialog"
      aria-modal="true"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg bg-gradient-to-b from-[#FFFDF9] via-[#FFF9EE] to-[#FFF5E1] rounded-3xl border-3 border-gold p-6 sm:p-8 shadow-2xl relative text-left"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-maroon-100 hover:bg-maroon-200 text-maroon transition-colors"
          aria-label="Close calendar options"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-gold/20 border border-gold flex items-center justify-center text-maroon">
            <Calendar className="w-5 h-5 text-maroon" />
          </div>
          <div>
            <h3 className="font-heading text-xl sm:text-2xl font-bold text-maroon">
              {t('कैलेंडर में जोड़ें', 'Add to Calendar')}
            </h3>
            <p className="text-xs text-maroon-800/80">
              {t(
                'कार्यक्रम को अपने कैलेंडर में सेव करें ताकि कोई रस्म छूट न जाए।',
                'Save the dates so you never miss a moment of celebration.'
              )}
            </p>
          </div>
        </div>

        {/* Event Selection Tabs */}
        <div className="my-4">
          <label className="text-xs uppercase tracking-wider text-maroon-900 font-bold block mb-2">
            {t('कार्यक्रम चुनें :', 'Select Event:')}
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <button
              onClick={() => setSelectedEventId('all')}
              className={`p-2 rounded-xl text-xs font-semibold border transition-all text-center ${
                selectedEventId === 'all'
                  ? 'bg-maroon text-white border-maroon shadow-sm'
                  : 'bg-white text-maroon-900 border-gold/40 hover:bg-gold/10'
              }`}
            >
              {t('सभी कार्यक्रम (3 दिन)', 'All Events (3 Days)')}
            </button>

            {weddingConfig.events.slice(0, 7).map((event) => (
              <button
                key={event.id}
                onClick={() => setSelectedEventId(event.id)}
                className={`p-2 rounded-xl text-xs font-semibold border transition-all text-center truncate ${
                  selectedEventId === event.id
                    ? 'bg-maroon text-white border-maroon shadow-sm'
                    : 'bg-white text-maroon-900 border-gold/40 hover:bg-gold/10'
                }`}
                title={language === 'hi' ? event.titleHindi : event.title}
              >
                {language === 'hi' ? event.titleHindi.split(' ')[0] : event.title.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Summary of what will be added */}
        <div className="p-3.5 rounded-2xl bg-gold/10 border border-gold/30 my-4 text-xs space-y-1">
          <span className="font-bold text-maroon block font-heading text-sm">
            {currentEvent
              ? (language === 'hi' ? currentEvent.titleHindi : currentEvent.title)
              : t('संपूर्ण विवाह समारोह (5 - 7 दिसंबर 2026)', 'All Wedding Festivities (5 - 7 Dec 2026)')}
          </span>
          <p className="text-maroon-900/80">
            {currentEvent
              ? `${language === 'hi' ? currentEvent.dateHindi : currentEvent.date} • ${language === 'hi' ? currentEvent.venueNameHindi : currentEvent.venueName}`
              : '5 Dec – 7 Dec 2026 • Banmankhi & Belauri, Purnea, Bihar'}
          </p>
          <span className="text-[11px] text-maroon-700 italic block">
            {t('समय क्षेत्र: भारतीय मानक समय (Asia/Kolkata)', 'Timezone: Indian Standard Time (Asia/Kolkata)')}
          </span>
        </div>

        {/* Calendar Options Grid */}
        <div className="space-y-2.5 mt-5">
          {/* Google Calendar */}
          <button
            onClick={handleGoogleCalendar}
            className="w-full flex items-center justify-between p-3.5 rounded-xl bg-white hover:bg-gold/15 border border-gold/60 text-maroon font-semibold text-xs sm:text-sm shadow-xs transition-all group"
          >
            <div className="flex items-center gap-3">
              <span className="text-lg">📅</span>
              <span>Google Calendar</span>
            </div>
            <ExternalLink className="w-4 h-4 text-gold-deep group-hover:translate-x-0.5 transition-transform" />
          </button>

          {/* Apple Calendar (.ics) */}
          <button
            onClick={handleIcsDownload}
            className="w-full flex items-center justify-between p-3.5 rounded-xl bg-white hover:bg-gold/15 border border-gold/60 text-maroon font-semibold text-xs sm:text-sm shadow-xs transition-all group"
          >
            <div className="flex items-center gap-3">
              <span className="text-lg">🍏</span>
              <span>Apple Calendar (iPhone, Mac, iPad)</span>
            </div>
            <Download className="w-4 h-4 text-gold-deep group-hover:translate-y-0.5 transition-transform" />
          </button>

          {/* Outlook / Download ICS */}
          <button
            onClick={handleIcsDownload}
            className="w-full flex items-center justify-between p-3.5 rounded-xl bg-white hover:bg-gold/15 border border-gold/60 text-maroon font-semibold text-xs sm:text-sm shadow-xs transition-all group"
          >
            <div className="flex items-center gap-3">
              <span className="text-lg">✉️</span>
              <span>Outlook &amp; Other Apps (.ics file)</span>
            </div>
            <Download className="w-4 h-4 text-gold-deep group-hover:translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};
