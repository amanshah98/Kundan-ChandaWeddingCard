import React, { useState } from 'react';
import { useWeddingMusic } from '../hooks/useWeddingMusic';
import { Volume2, VolumeX, Music, ExternalLink, Play, Disc } from 'lucide-react';

export const MusicPlayer: React.FC = () => {
  const {
    isPlaying,
    isMuted,
    togglePlay,
    toggleMute,
    trackInfo,
    openAppleMusic,
    usingSynthFallback,
  } = useWeddingMusic();

  const [showTooltip, setShowTooltip] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  return (
    <>
      {/* Floating Music Control Container - Positioned cleanly above mobile bottom nav */}
      <div className="fixed bottom-20 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end">
        {/* Expanded Track Information Card */}
        {showDetails && (
          <div
            className="mb-3 w-72 sm:w-80 p-4 rounded-2xl bg-[#FFFDF9]/95 backdrop-blur-md border-2 border-gold shadow-royal text-maroon text-left animate-in fade-in slide-in-from-bottom-2 duration-200"
            role="region"
            aria-label="Wedding Music Details"
          >
            <div className="flex items-start justify-between gap-2 border-b border-gold/30 pb-2 mb-2.5">
              <div className="flex items-center gap-2">
                <Disc className={`w-5 h-5 text-gold-deep ${isPlaying ? 'animate-spin' : ''}`} />
                <span className="font-heading font-bold text-xs uppercase tracking-wider text-maroon-800">
                  {trackInfo.tooltipText}
                </span>
              </div>
              <button
                onClick={() => setShowDetails(false)}
                className="text-xs text-maroon-700 hover:text-maroon px-1.5 py-0.5 rounded-full hover:bg-gold/20"
                aria-label="Close track info"
              >
                ✕
              </button>
            </div>

            <div className="space-y-1">
              <p className="font-heading font-bold text-sm text-maroon leading-tight">
                {trackInfo.trackName}
              </p>
              <p className="font-body text-xs font-semibold text-maroon-800">
                {trackInfo.artist}
              </p>
              <p className="font-body text-[11px] text-maroon-700/80 italic">
                Album: {trackInfo.album}
              </p>
            </div>

            {/* Audio Engine Status */}
            <div className="mt-2.5 pt-2 border-t border-gold/30 flex items-center justify-between text-[11px]">
              <span className="inline-flex items-center gap-1.5 text-maroon-700 font-medium">
                <span
                  className={`w-2 h-2 rounded-full ${
                    isPlaying ? 'bg-emerald-500 animate-ping' : 'bg-gold'
                  }`}
                />
                {usingSynthFallback ? 'पारंपरिक शहनाई वादन' : 'Authentic Shehnai Audio'}
              </span>

              {/* Mute Button inside card */}
              <button
                onClick={toggleMute}
                className="inline-flex items-center gap-1 text-xs text-maroon font-semibold hover:text-gold-dark transition-colors"
                title={isMuted ? 'Unmute' : 'Mute'}
              >
                {isMuted ? (
                  <>
                    <VolumeX className="w-3.5 h-3.5 text-rose-700" />
                    <span>Unmute</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-3.5 h-3.5 text-gold-deep" />
                    <span>Mute</span>
                  </>
                )}
              </button>
            </div>

            {/* Track Action / Badge */}
            {trackInfo.appleMusicUrl ? (
              <div className="mt-3">
                <button
                  onClick={openAppleMusic}
                  className="w-full flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-xl bg-gradient-to-r from-maroon-800 to-maroon text-gold-light hover:text-white text-xs font-semibold border border-gold/50 shadow-sm transition-all active:scale-95"
                >
                  <span>Listen on Apple Music</span>
                  <ExternalLink className="w-3 h-3 text-gold" />
                </button>
              </div>
            ) : (
              <div className="mt-3 text-center py-1.5 px-2 rounded-xl bg-gold/15 border border-gold/40 text-[11px] font-hindi text-maroon font-semibold">
                ✨ मांगलिक विवाह शहनाई एवं बांसुरी धुन
              </div>
            )}
          </div>
        )}

        {/* Hover / Focus Royal Tooltip */}
        {showTooltip && !showDetails && (
          <div className="mb-2 px-3.5 py-1.5 rounded-xl bg-[#35131B] text-[#FFF8E7] text-xs font-hindi font-bold border-2 border-gold shadow-royal whitespace-nowrap animate-in fade-in zoom-in-95 duration-150 relative">
            <span className="text-gold-light font-bold">✨ {trackInfo.tooltipText}</span>
            <div className="absolute right-4 -bottom-1 w-2 h-2 bg-[#35131B] border-r-2 border-b-2 border-gold rotate-45" />
          </div>
        )}

        {/* Floating Royal Music Control Button */}
        <div className="relative group">
          {/* Animated floating musical notes when playing */}
          {isPlaying && (
            <div className="absolute -top-3 -left-3 pointer-events-none select-none">
              <span className="text-gold text-xs animate-bounce inline-block">♪</span>
            </div>
          )}
          {isPlaying && (
            <div className="absolute -top-4 right-1 pointer-events-none select-none">
              <span className="text-gold-light text-sm animate-pulse inline-block delay-300">♫</span>
            </div>
          )}

          {/* Main Royal Circular Button */}
          <button
            onClick={togglePlay}
            onMouseEnter={() => setShowTooltip(true)}
            onMouseLeave={() => setShowTooltip(false)}
            onFocus={() => setShowTooltip(true)}
            onBlur={() => setShowTooltip(false)}
            className={`relative flex items-center justify-center w-14 h-14 rounded-full border-2 border-gold shadow-royal transition-all duration-300 transform active:scale-95 focus:outline-none focus:ring-2 focus:ring-gold/60 ${
              isPlaying
                ? 'bg-gradient-to-br from-[#741B30] via-[#5C1526] to-[#35131B] text-gold-shimmer shadow-royal-gold ring-2 ring-gold/40'
                : 'bg-gradient-to-br from-[#741B30] to-[#45101E] text-gold/80 hover:text-gold shadow-md'
            }`}
            aria-label={isPlaying ? 'Pause wedding music' : 'Play wedding music'}
            title={trackInfo.tooltipText}
          >
            {/* Subtle rotating circular vinyl groove border animation when playing */}
            {isPlaying && (
              <div className="absolute inset-0.5 rounded-full border border-dashed border-gold/40 animate-[spin_10s_linear_infinite] pointer-events-none" />
            )}

            {/* Inner Golden Ring */}
            <div className="absolute inset-1.5 rounded-full border border-gold/30 pointer-events-none" />

            {/* Play/Pause/Music Icon with Animation */}
            <div className="relative z-10 flex items-center justify-center">
              {isPlaying ? (
                <div className="flex items-center justify-center">
                  <Music className="w-5 h-5 text-gold-light animate-pulse" />
                </div>
              ) : (
                <div className="flex items-center justify-center">
                  <Play className="w-5 h-5 text-gold fill-gold ml-0.5" />
                </div>
              )}
            </div>

            {/* Equalizer Bars indicator on button bottom */}
            {isPlaying && (
              <div className="absolute bottom-2 flex items-end gap-0.5 h-2 w-4 pointer-events-none">
                <span className="w-0.5 bg-gold rounded-full animate-[pulse_0.6s_ease-in-out_infinite] h-full" />
                <span className="w-0.5 bg-gold rounded-full animate-[pulse_0.9s_ease-in-out_infinite] h-2/3" />
                <span className="w-0.5 bg-gold rounded-full animate-[pulse_0.75s_ease-in-out_infinite] h-4/5" />
              </div>
            )}
          </button>

          {/* Quick info toggle trigger badge */}
          <button
            onClick={() => setShowDetails(!showDetails)}
            className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-gold border border-maroon text-maroon flex items-center justify-center text-[10px] font-bold shadow hover:bg-gold-light transition-transform active:scale-90"
            title="Track info & Apple Music"
            aria-label="View music details"
          >
            i
          </button>
        </div>
      </div>
    </>
  );
};
