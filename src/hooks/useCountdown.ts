import { useState, useEffect } from 'react';
import { weddingConfig } from '../config/weddingConfig';
import { WeddingEvent } from '../types/wedding';

export interface CountdownResult {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isStarted: boolean;
  isCompleted: boolean;
  formattedTextEn: string;
  formattedTextHi: string;
}

export interface UpcomingEventStatus {
  event: WeddingEvent | null;
  state: 'upcoming' | 'ongoing' | 'all_completed';
  timeRemainingTextEn: string;
  timeRemainingTextHi: string;
}

export function useCountdown(targetIsoDate: string): CountdownResult {
  const [timeLeft, setTimeLeft] = useState<CountdownResult>(() => calculateTimeLeft(targetIsoDate));

  useEffect(() => {
    setTimeLeft(calculateTimeLeft(targetIsoDate));
    const interval = setInterval(() => {
      setTimeLeft(calculateTimeLeft(targetIsoDate));
    }, 1000);
    return () => clearInterval(interval);
  }, [targetIsoDate]);

  return timeLeft;
}

function calculateTimeLeft(targetIsoDate: string): CountdownResult {
  const target = new Date(targetIsoDate).getTime();
  const now = new Date().getTime();
  const difference = target - now;

  if (difference <= 0) {
    const weddingEndTime = target + 8 * 60 * 60 * 1000; // Vivah continues into the night
    const isOngoing = now <= weddingEndTime;

    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isStarted: true,
      isCompleted: !isOngoing,
      formattedTextEn: isOngoing
        ? "The auspicious wedding ceremony is in progress!"
        : "Celebrating the blessed union of Kundan & Chanda!",
      formattedTextHi: isOngoing
        ? "पावन शुभ विवाह समारोह हर्षोल्लास के साथ जारी है!"
        : "कुन्दन कुंज एवं कुमारी चंदा के पावन परिणयोत्सव की मंगलकामनाएं!",
    };
  }

  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((difference / 1000 / 60) % 60);
  const seconds = Math.floor((difference / 1000) % 60);

  return {
    days,
    hours,
    minutes,
    seconds,
    isStarted: false,
    isCompleted: false,
    formattedTextEn: `${days} Days, ${hours} Hours until Shubh Vivah`,
    formattedTextHi: `शुभ विवाह में ${days} दिन, ${hours} घंटे शेष`,
  };
}

/**
 * Calculates current active or next upcoming wedding function
 */
export function useUpcomingFunction(): UpcomingEventStatus {
  const [status, setStatus] = useState<UpcomingEventStatus>(() => getUpcomingStatus());

  useEffect(() => {
    setStatus(getUpcomingStatus());
    const interval = setInterval(() => {
      setStatus(getUpcomingStatus());
    }, 30000); // Check every 30 seconds
    return () => clearInterval(interval);
  }, []);

  return status;
}

function getUpcomingStatus(): UpcomingEventStatus {
  const now = new Date().getTime();
  const events = weddingConfig.events;

  // Check if any event is currently ongoing
  for (const event of events) {
    if (event.startDateTimeISO && event.endDateTimeISO) {
      const start = new Date(event.startDateTimeISO).getTime();
      const end = new Date(event.endDateTimeISO).getTime();
      if (now >= start && now <= end) {
        return {
          event,
          state: 'ongoing',
          timeRemainingTextEn: 'Celebration in Progress',
          timeRemainingTextHi: 'उत्सव जारी है',
        };
      }
    }
  }

  // Find next upcoming event with a future start time
  for (const event of events) {
    if (event.startDateTimeISO) {
      const start = new Date(event.startDateTimeISO).getTime();
      if (start > now) {
        const diffMs = start - now;
        const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
        const diffHours = Math.floor((diffMs / (1000 * 60 * 60)) % 24);
        const diffMins = Math.floor((diffMs / (1000 * 60)) % 60);

        let timeTextEn = '';
        let timeTextHi = '';

        if (diffDays > 0) {
          timeTextEn = `Starts in ${diffDays} day${diffDays > 1 ? 's' : ''} ${diffHours} hr`;
          timeTextHi = `${diffDays} दिन ${diffHours} घंटे में प्रारंभ`;
        } else if (diffHours > 0) {
          timeTextEn = `Starts in ${diffHours} hour${diffHours > 1 ? 's' : ''} ${diffMins} min`;
          timeTextHi = `${diffHours} घंटे ${diffMins} मिनट में प्रारंभ`;
        } else {
          timeTextEn = `Starts in ${diffMins} minutes`;
          timeTextHi = `${diffMins} मिनट में प्रारंभ`;
        }

        return {
          event,
          state: 'upcoming',
          timeRemainingTextEn: timeTextEn,
          timeRemainingTextHi: timeTextHi,
        };
      }
    }
  }

  // If all events have passed
  return {
    event: null,
    state: 'all_completed',
    timeRemainingTextEn: 'Thank you for being a part of our beautiful celebration.',
    timeRemainingTextHi: 'हमारे इस पावन उत्सव का हिस्सा बनने के लिए आपका हृदय से आभार।',
  };
}
