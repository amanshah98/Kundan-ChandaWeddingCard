import { useAudio } from '../context/AudioContext';

/**
 * Custom hook to interact with the global royal wedding background music.
 * Controls playback of "Shubh Aagman" (Ustad Bismillah Khan - Shaadi Ki Shehnai).
 */
export const useWeddingMusic = () => {
  const {
    isPlaying,
    isMuted,
    volume,
    isAudioFileAvailable,
    usingSynthFallback,
    autoplayBlocked,
    trackInfo,
    playMusic,
    pauseMusic,
    togglePlay,
    toggleMute,
    setVolume,
    openAppleMusic,
  } = useAudio();

  return {
    isPlaying,
    isMuted,
    volume,
    isAudioFileAvailable,
    usingSynthFallback,
    autoplayBlocked,
    trackInfo,
    play: playMusic,
    pause: pauseMusic,
    togglePlay,
    toggleMute,
    setVolume,
    openAppleMusic,
  };
};
