import { WeddingEvent } from '../types/wedding';
import { weddingConfig } from '../config/weddingConfig';

/**
 * Format date for Google Calendar and ICS
 * For all-day events: YYYYMMDD
 * For timed events: YYYYMMDDTHHmmssZ
 */

export function generateGoogleCalendarUrl(event?: WeddingEvent): string {
  const isSingle = !!event;
  const title = isSingle
    ? `${event.title} — Kundan & Chanda Wedding`
    : `Kundan & Chanda Royal Wedding Celebrations`;

  const details = isSingle
    ? `${event.description}\n\nVenue: ${event.venueName}, ${event.venueAddress || 'Purnea, Bihar'}\n\nWebsite: ${weddingConfig.sharing.websiteUrl}`
    : `Wedding celebrations of Kundan & Chanda in Purnea, Bihar.\n\n5 Dec: Haldi & Matkor\n6 Dec: Wedding Ceremony & Baraat\n7 Dec: Bahu Bhoj\n\nWebsite: ${weddingConfig.sharing.websiteUrl}`;

  const location = isSingle
    ? `${event.venueName}, ${event.venueAddress || 'Purnea, Bihar'}`
    : `Wedding Hall, Purnea, Bihar`;

  // Date formatted: YYYYMMDD for all-day events
  const dateStr = isSingle ? event.dateISO.replace(/-/g, '') : '20261206';
  // Next day for all-day end
  const endDateStr = isSingle
    ? getNextDayISO(event.dateISO).replace(/-/g, '')
    : '20261208';

  const dates = `${dateStr}/${endDateStr}`;

  const url = new URL('https://calendar.google.com/calendar/render');
  url.searchParams.set('action', 'TEMPLATE');
  url.searchParams.set('text', title);
  url.searchParams.set('dates', dates);
  url.searchParams.set('details', details);
  url.searchParams.set('location', location);
  url.searchParams.set('ctz', 'Asia/Kolkata');

  return url.toString();
}

export function downloadIcsFile(event?: WeddingEvent): void {
  const isSingle = !!event;
  const title = isSingle
    ? `${event.title} - Kundan & Chanda Wedding`
    : `Kundan & Chanda Royal Wedding Celebrations`;

  const description = isSingle
    ? `${event.description} - Venue: ${event.venueName}`
    : `Wedding Celebrations of Kundan & Chanda in Purnea, Bihar`;

  const location = isSingle
    ? `${event.venueName}, ${event.venueAddress || 'Purnea, Bihar'}`
    : `Wedding Hall, Purnea, Bihar`;

  const startDateStr = isSingle ? event.dateISO.replace(/-/g, '') : '20261206';
  const endDateStr = isSingle ? getNextDayISO(event.dateISO).replace(/-/g, '') : '20261208';

  const uid = `${Date.now()}-kundan-chanda@wedding`;

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Kundan Weds Chanda//Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'X-WR-TIMEZONE:Asia/Kolkata',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${formatIcsTimestamp(new Date())}`,
    `DTSTART;VALUE=DATE:${startDateStr}`,
    `DTEND;VALUE=DATE:${endDateStr}`,
    `SUMMARY:${title}`,
    `DESCRIPTION:${description}`,
    `LOCATION:${location}`,
    'STATUS:CONFIRMED',
    'TRANSP:TRANSPARENT',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const filename = isSingle
    ? `kundan-chanda-${event.id}.ics`
    : 'kundan-chanda-wedding.ics';

  const link = document.createElement('a');
  link.href = window.URL.createObjectURL(blob);
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function getNextDayISO(isoDate: string): string {
  const d = new Date(isoDate);
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
}

function formatIcsTimestamp(date: Date): string {
  return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
}
