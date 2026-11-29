import { useState, useEffect } from 'react';

export interface CountdownResult {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isStarted: boolean;
  isCompleted: boolean;
  formattedText: string;
}

export function useCountdown(targetIsoDate: string): CountdownResult {
  const [timeLeft, setTimeLeft] = useState<CountdownResult>(() => calculateTimeLeft(targetIsoDate));

  useEffect(() => {
    // Immediate calculation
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

  // If wedding day has arrived or passed
  if (difference <= 0) {
    // Check if within 48 hours of wedding date (celebration in progress)
    const twoDaysAfter = target + 48 * 60 * 60 * 1000;
    const isOngoing = now <= twoDaysAfter;

    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isStarted: true,
      isCompleted: !isOngoing,
      formattedText: isOngoing
        ? "The celebration of love begins!"
        : "Celebrating the blessed union of Kundan & Chanda!",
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
    formattedText: `${days} Days, ${hours} Hours until the Royal Wedding`,
  };
}
