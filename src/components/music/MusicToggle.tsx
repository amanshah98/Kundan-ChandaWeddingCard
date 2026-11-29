import React, { useState, useEffect, useRef } from 'react';
import { weddingConfig } from '../../config/weddingConfig';
import { Volume2, VolumeX } from 'lucide-react';

interface MusicToggleProps {
  autoPlayTrigger?: boolean;
}

export const MusicToggle: React.FC<MusicToggleProps> = ({ autoPlayTrigger }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const synthIntervalRef = useRef<any>(null);

  // If a real audio file is supplied in weddingConfig
  const audioUrl = weddingConfig.music.audioUrl;

  // Web Audio Synth for Traditional Indian Shehnai / Flute notes (Raga Yaman / Bhairavi notes)
  const startSynthMelody = () => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;

      if (!audioContextRef.current) {
        audioContextRef.current = new AudioCtx();
      }

      if (audioContextRef.current.state === 'suspended') {
        audioContextRef.current.resume();
      }

      const ctx = audioContextRef.current;
      // Traditional Indian frequencies: Sa, Re, Ga, Ma, Pa, Dha, Ni (Root C4 = 261.63Hz)
      const notes = [
        261.63, 293.66, 329.63, 349.23, 392.0, 440.0, 493.88, 523.25,
        493.88, 440.0, 392.0, 329.63, 261.63,
      ];
      let step = 0;

      const playNote = () => {
        if (!ctx || ctx.state === 'closed') return;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        // Warm harmonic timbre for Shehnai / Bamboo Flute effect
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(notes[step % notes.length], ctx.currentTime);

        // Soft attack, gentle swell and natural decay
        gain.gain.setValueAtTime(0.001, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + 0.15);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.85);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        osc.stop(ctx.currentTime + 0.9);

        step++;
      };

      playNote();
      synthIntervalRef.current = setInterval(playNote, 950);
    } catch (e) {
      console.warn('Web Audio synthesis unavailable:', e);
    }
  };

  const stopSynthMelody = () => {
    if (synthIntervalRef.current) {
      clearInterval(synthIntervalRef.current);
      synthIntervalRef.current = null;
    }
    if (audioContextRef.current && audioContextRef.current.state === 'running') {
      audioContextRef.current.suspend();
    }
  };

  const toggleMusic = () => {
    setHasInteracted(true);

    if (isPlaying) {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      stopSynthMelody();
      setIsPlaying(false);
    } else {
      if (audioUrl && audioRef.current) {
        audioRef.current.play().catch(() => {
          // If audio file playback is blocked or missing, fall back to synth
          startSynthMelody();
        });
      } else {
        startSynthMelody();
      }
      setIsPlaying(true);
    }
  };

  // Watch for external trigger (e.g. from Open Invitation button)
  useEffect(() => {
    if (autoPlayTrigger && !isPlaying && !hasInteracted) {
      setHasInteracted(true);
      if (audioUrl && audioRef.current) {
        audioRef.current.play().then(() => setIsPlaying(true)).catch(() => {
          startSynthMelody();
          setIsPlaying(true);
        });
      } else {
        startSynthMelody();
        setIsPlaying(true);
      }
    }
  }, [autoPlayTrigger]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopSynthMelody();
      if (audioContextRef.current) {
        audioContextRef.current.close().catch(() => {});
      }
    };
  }, []);

  return (
    <>
      {audioUrl && (
        <audio ref={audioRef} src={audioUrl} loop preload="none" />
      )}

      {/* Floating Music Button in Top Right on mobile / desktop */}
      <div className="fixed top-4 right-4 sm:top-6 sm:right-6 z-40">
        <button
          onClick={toggleMusic}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-full border-2 shadow-royal-gold backdrop-blur-md transition-all duration-300 transform active:scale-95 group ${
            isPlaying
              ? 'bg-maroon-900/90 text-gold-shimmer border-gold shadow-glow'
              : 'bg-ivory-50/90 text-maroon hover:text-maroon-900 border-gold/60'
          }`}
          aria-label={isPlaying ? 'Mute wedding instrumental music' : 'Play wedding shehnai instrumental music'}
          title={isPlaying ? 'Pause music' : 'Play traditional wedding music'}
        >
          {isPlaying ? (
            <>
              {/* Animated Equalizer Bars */}
              <div className="flex items-end gap-0.5 h-3.5 w-3.5">
                <span className="w-0.5 bg-gold rounded-full animate-[pulse_0.6s_ease-in-out_infinite] h-full" />
                <span className="w-0.5 bg-gold rounded-full animate-[pulse_0.9s_ease-in-out_infinite] h-2/3" />
                <span className="w-0.5 bg-gold rounded-full animate-[pulse_0.75s_ease-in-out_infinite] h-4/5" />
              </div>
              <Volume2 className="w-4 h-4 text-gold" />
              <span className="hidden sm:inline text-xs font-semibold tracking-wider uppercase font-heading text-gold">
                Music On
              </span>
            </>
          ) : (
            <>
              <VolumeX className="w-4 h-4 text-maroon" />
              <span className="hidden sm:inline text-xs font-semibold tracking-wider uppercase font-heading">
                Play Music
              </span>
            </>
          )}
        </button>
      </div>
    </>
  );
};
