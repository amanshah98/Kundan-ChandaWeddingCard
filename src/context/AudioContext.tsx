import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import { weddingConfig } from '../config/weddingConfig';
import { MusicConfig } from '../types/wedding';
import officialWeddingAudio from '../assets/music/wedding-music.mp3';

interface AudioContextType {
  isPlaying: boolean;
  isMuted: boolean;
  volume: number;
  isAudioFileAvailable: boolean;
  usingSynthFallback: boolean;
  autoplayBlocked: boolean;
  trackInfo: MusicConfig;
  playMusic: () => Promise<void>;
  pauseMusic: () => void;
  togglePlay: () => void;
  toggleMute: () => void;
  setVolume: (v: number) => void;
  openAppleMusic: () => void;
}

const AudioContext = createContext<AudioContextType | null>(null);

// Single global HTMLAudioElement instance across the entire application lifecycle
let globalAudioElement: HTMLAudioElement | null = null;

const SESSION_KEY = 'kundan_chanda_music_state';

export const AudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [volume, setVolumeState] = useState<number>(weddingConfig.music.initialVolume);
  const [isAudioFileAvailable, setIsAudioFileAvailable] = useState<boolean>(true);
  const [usingSynthFallback, setUsingSynthFallback] = useState<boolean>(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState<boolean>(false);

  const fadeInTimerRef = useRef<number | null>(null);
  const webAudioCtxRef = useRef<AudioContext | null>(null);
  const synthIntervalRef = useRef<any>(null);
  const isPlayingRef = useRef<boolean>(false);

  // Keep ref in sync
  isPlayingRef.current = isPlaying;

  // Compute resolved audio URL with Vite BASE_URL
  const getAudioUrl = useCallback(() => {
    const base = import.meta.env.BASE_URL || '/';
    const normalizedBase = base.endsWith('/') ? base : `${base}/`;
    return `${normalizedBase}${weddingConfig.music.audioPath}`;
  }, []);

  // Web Audio Synthesis for Traditional Shehnai (Raga Mishra Mel Ki Malhar / Yaman notes)
  // Provides authentic ceremonial shehnai tones when local audio file is not present
  const startShehnaiSynth = useCallback(() => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;

      if (!webAudioCtxRef.current) {
        webAudioCtxRef.current = new AudioCtx();
      }

      if (webAudioCtxRef.current.state === 'suspended') {
        webAudioCtxRef.current.resume();
      }

      const ctx = webAudioCtxRef.current;
      // Traditional Raga Malhar / Yaman Shehnai scale frequencies (Sa Re Ga Ma Pa Dha Ni)
      // C4 (261.63Hz), D4 (293.66Hz), E4 (329.63Hz), F#4 (369.99Hz), G4 (392.00Hz), A4 (440.00Hz), B4 (493.88Hz)
      const ragaNotes = [
        261.63, 293.66, 329.63, 369.99, 392.00, 440.00, 493.88, 523.25,
        493.88, 440.00, 392.00, 369.99, 329.63, 293.66, 261.63,
        329.63, 392.00, 440.00, 523.25, 493.88, 392.00, 293.66, 261.63
      ];
      let step = 0;

      const playShehnaiNote = () => {
        if (!ctx || ctx.state === 'closed') return;
        
        const noteFreq = ragaNotes[step % ragaNotes.length];
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const biquadFilter = ctx.createBiquadFilter();
        const gain = ctx.createGain();

        // Shehnai characteristic double-reed timbre (triangle + mild sawtooth)
        osc1.type = 'triangle';
        osc2.type = 'sawtooth';
        osc1.frequency.setValueAtTime(noteFreq, ctx.currentTime);
        // Subtle microtonal chorus / meend
        osc2.frequency.setValueAtTime(noteFreq * 1.003, ctx.currentTime);

        // Resonant bandpass filter characteristic of wooden Shehnai pipe bell
        biquadFilter.type = 'bandpass';
        biquadFilter.frequency.setValueAtTime(noteFreq * 2.2, ctx.currentTime);
        biquadFilter.Q.setValueAtTime(3.0, ctx.currentTime);

        // Shehnai envelope: expressively gentle attack and resonant decay
        const noteVolume = 0.08 * (isMuted ? 0 : (volume / 0.35));
        gain.gain.setValueAtTime(0.001, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(Math.max(noteVolume, 0.001), ctx.currentTime + 0.18);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.88);

        osc1.connect(biquadFilter);
        osc2.connect(biquadFilter);
        biquadFilter.connect(gain);
        gain.connect(ctx.destination);

        osc1.start();
        osc2.start();
        osc1.stop(ctx.currentTime + 0.9);
        osc2.stop(ctx.currentTime + 0.9);

        step++;
      };

      if (!synthIntervalRef.current) {
        playShehnaiNote();
        synthIntervalRef.current = setInterval(playShehnaiNote, 950);
      }
      setUsingSynthFallback(true);
    } catch (e) {
      console.warn('Web Audio synthesis unavailable:', e);
    }
  }, [isMuted, volume]);

  const stopShehnaiSynth = useCallback(() => {
    if (synthIntervalRef.current) {
      clearInterval(synthIntervalRef.current);
      synthIntervalRef.current = null;
    }
    if (webAudioCtxRef.current && webAudioCtxRef.current.state === 'running') {
      webAudioCtxRef.current.suspend().catch(() => {});
    }
    setUsingSynthFallback(false);
  }, []);

  // Smooth fade-in implementation (2 seconds)
  const applyFadeIn = useCallback((audio: HTMLAudioElement, targetVolume: number, durationMs: number = 2000) => {
    if (fadeInTimerRef.current) {
      window.clearInterval(fadeInTimerRef.current);
      fadeInTimerRef.current = null;
    }

    audio.volume = 0;
    const steps = 20;
    const stepDuration = durationMs / steps;
    const volumeIncrement = targetVolume / steps;
    let currentStep = 0;

    fadeInTimerRef.current = window.setInterval(() => {
      currentStep++;
      if (currentStep >= steps) {
        audio.volume = targetVolume;
        if (fadeInTimerRef.current) {
          window.clearInterval(fadeInTimerRef.current);
          fadeInTimerRef.current = null;
        }
      } else {
        audio.volume = Math.min(targetVolume, currentStep * volumeIncrement);
      }
    }, stepDuration);
  }, []);

  // Initialize single global HTMLAudioElement instance once
  useEffect(() => {
    if (!globalAudioElement) {
      const audio = new Audio();
      audio.src = officialWeddingAudio || getAudioUrl();
      audio.loop = true;
      audio.preload = 'auto';
      audio.volume = weddingConfig.music.initialVolume;

      // Handle file load error (e.g. if file not present yet)
      audio.addEventListener('error', () => {
        setIsAudioFileAvailable(false);
        if (isPlayingRef.current) {
          startShehnaiSynth();
        }
      });

      // Handle pause / play events
      audio.addEventListener('play', () => {
        setIsPlaying(true);
        setAutoplayBlocked(false);
      });

      audio.addEventListener('pause', () => {
        setIsPlaying(false);
      });

      globalAudioElement = audio;
    }

    // Check session preference
    const savedState = sessionStorage.getItem(SESSION_KEY);
    if (savedState === 'paused') {
      setIsPlaying(false);
    }

    return () => {
      if (fadeInTimerRef.current) {
        window.clearInterval(fadeInTimerRef.current);
      }
    };
  }, [getAudioUrl, startShehnaiSynth]);

  // Play music with smooth 2-second fade-in
  const playMusic = useCallback(async () => {
    const targetVolume = isMuted ? 0 : volume;
    sessionStorage.setItem(SESSION_KEY, 'playing');

    if (globalAudioElement && isAudioFileAvailable) {
      try {
        // Set initial volume to 0 for smooth fade-in
        applyFadeIn(globalAudioElement, targetVolume, weddingConfig.music.fadeInDuration);
        await globalAudioElement.play();
        setIsPlaying(true);
        setAutoplayBlocked(false);
        stopShehnaiSynth();
        return;
      } catch (err: any) {
        console.warn('Audio playback could not start automatically:', err);
        // If autoplay policy blocked or file missing, fallback to synth or set flag
        if (err?.name === 'NotAllowedError') {
          setAutoplayBlocked(true);
        } else {
          setIsAudioFileAvailable(false);
          startShehnaiSynth();
          setIsPlaying(true);
        }
      }
    } else {
      startShehnaiSynth();
      setIsPlaying(true);
    }
  }, [applyFadeIn, isAudioFileAvailable, isMuted, volume, startShehnaiSynth, stopShehnaiSynth]);

  // Pause music immediately
  const pauseMusic = useCallback(() => {
    sessionStorage.setItem(SESSION_KEY, 'paused');
    if (fadeInTimerRef.current) {
      window.clearInterval(fadeInTimerRef.current);
      fadeInTimerRef.current = null;
    }

    if (globalAudioElement) {
      globalAudioElement.pause();
    }
    stopShehnaiSynth();
    setIsPlaying(false);
  }, [stopShehnaiSynth]);

  // Toggle play / pause
  const togglePlay = useCallback(() => {
    if (isPlaying) {
      pauseMusic();
    } else {
      playMusic();
    }
  }, [isPlaying, pauseMusic, playMusic]);

  // Toggle mute
  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const nextMuted = !prev;
      if (globalAudioElement) {
        globalAudioElement.muted = nextMuted;
      }
      return nextMuted;
    });
  }, []);

  // Update volume
  const setVolume = useCallback((v: number) => {
    const clamped = Math.max(0, Math.min(1, v));
    setVolumeState(clamped);
    if (globalAudioElement) {
      globalAudioElement.volume = clamped;
    }
  }, []);

  // Open Apple Music URL
  const openAppleMusic = useCallback(() => {
    window.open(weddingConfig.music.appleMusicUrl, '_blank', 'noopener,noreferrer');
  }, []);

  return (
    <AudioContext.Provider
      value={{
        isPlaying,
        isMuted,
        volume,
        isAudioFileAvailable,
        usingSynthFallback,
        autoplayBlocked,
        trackInfo: weddingConfig.music,
        playMusic,
        pauseMusic,
        togglePlay,
        toggleMute,
        setVolume,
        openAppleMusic,
      }}
    >
      {children}
    </AudioContext.Provider>
  );
};

export const useAudio = () => {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error('useAudio must be used within an AudioProvider');
  }
  return context;
};
