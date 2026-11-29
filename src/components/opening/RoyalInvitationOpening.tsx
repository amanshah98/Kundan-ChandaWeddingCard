import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { GaneshMotif, RoyalDivider, RoyalMonogram, FloralCorner } from '../common/RoyalMotifs';
import { Sparkles, Heart, ChevronRight, Music } from 'lucide-react';

interface RoyalInvitationOpeningProps {
  onOpen: () => void;
  onEnableMusic?: () => void;
}

export const RoyalInvitationOpening: React.FC<RoyalInvitationOpeningProps> = ({
  onOpen,
  onEnableMusic,
}) => {
  const [isOpenAnimation, setIsOpenAnimation] = useState(false);
  const [isRemoved, setIsRemoved] = useState(false);

  // Check reduced motion preference
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const triggerPetals = () => {
    if (prefersReducedMotion) return;

    // Rose & Marigold petals shower
    const count = 70;
    const defaults = {
      origin: { y: 0.6 },
      zIndex: 9999,
    };

    function fire(particleRatio: number, opts: confetti.Options) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio),
      });
    }

    // Custom colors matching Indian wedding petals: maroon, antique gold, amber, rose
    const weddingColors = ['#741B30', '#C5A059', '#F59E0B', '#E8C4BC', '#FFF8E7'];

    fire(0.25, {
      spread: 26,
      startVelocity: 55,
      colors: weddingColors,
      shapes: ['circle'],
      scalar: 1.2,
    });
    fire(0.2, {
      spread: 60,
      colors: weddingColors,
      scalar: 1.5,
    });
    fire(0.35, {
      spread: 100,
      decay: 0.91,
      scalar: 1,
      colors: weddingColors,
    });
    fire(0.1, {
      spread: 120,
      startVelocity: 25,
      decay: 0.92,
      colors: weddingColors,
    });
  };

  const handleOpenInvitation = (withMusic: boolean = true) => {
    if (withMusic && onEnableMusic) {
      onEnableMusic();
    }
    triggerPetals();

    if (prefersReducedMotion) {
      onOpen();
      setIsRemoved(true);
      return;
    }

    setIsOpenAnimation(true);
    setTimeout(() => {
      onOpen();
      setIsRemoved(true);
    }, 1100);
  };

  const handleSkip = () => {
    onOpen();
    setIsRemoved(true);
  };

  if (isRemoved) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-[#2B0E16]/95 backdrop-blur-md px-4 py-6 transition-all duration-1000 select-none ${
        isOpenAnimation ? 'opacity-0 pointer-events-none scale-105' : 'opacity-100'
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Wedding Invitation Envelope"
    >
      {/* Background Palace Illumination */}
      <div className="absolute inset-0 bg-radial-gradient from-[#741B30]/60 via-[#35131B]/90 to-[#1F070E] pointer-events-none" />

      {/* Floating subtle sparkles */}
      <div className="absolute top-10 left-10 text-gold/30 animate-pulse hidden sm:block">✦</div>
      <div className="absolute top-1/4 right-12 text-gold/40 animate-pulse delay-500 hidden sm:block">✦</div>
      <div className="absolute bottom-16 left-16 text-gold/30 animate-pulse delay-1000 hidden sm:block">✦</div>
      <div className="absolute bottom-20 right-20 text-gold/40 animate-pulse delay-700 hidden sm:block">✦</div>

      {/* Quick Skip Button in Top Right */}
      <button
        onClick={handleSkip}
        className="absolute top-5 right-5 sm:top-8 sm:right-8 z-30 flex items-center gap-1.5 px-3.5 py-1.5 text-xs uppercase tracking-widest text-gold-light hover:text-white bg-maroon-900/80 hover:bg-maroon-800 border border-gold/40 rounded-full transition-all duration-200 shadow-md backdrop-blur-sm"
        aria-label="Skip to main invitation"
      >
        <span>Skip</span>
        <ChevronRight className="w-3.5 h-3.5" />
      </button>

      {/* Royal Invitation Card / Envelope Container */}
      <div
        className={`relative w-full max-w-lg mx-auto bg-gradient-to-b from-[#FFFDF9] via-[#FFF8E7] to-[#F9EED2] rounded-2xl shadow-2xl border-4 border-gold p-6 sm:p-9 text-center overflow-hidden transition-transform duration-1000 ${
          isOpenAnimation ? 'rotate-x-12 scale-95 opacity-50' : 'scale-100'
        }`}
      >
        {/* Ornate Corner Accents */}
        <FloralCorner position="top-left" size={60} color="#C5A059" className="absolute top-1.5 left-1.5" />
        <FloralCorner position="top-right" size={60} color="#C5A059" className="absolute top-1.5 right-1.5" />
        <FloralCorner position="bottom-left" size={60} color="#C5A059" className="absolute bottom-1.5 left-1.5" />
        <FloralCorner position="bottom-right" size={60} color="#C5A059" className="absolute bottom-1.5 right-1.5" />

        {/* Inner Golden Dashed Border */}
        <div className="absolute inset-3 border border-dashed border-gold/60 rounded-xl pointer-events-none" />

        {/* Top Ganesh Invocation */}
        <div className="relative z-10 pt-2 pb-1">
          <GaneshMotif size={52} className="text-gold mx-auto drop-shadow-sm" />
          <p className="font-hindi text-maroon text-sm font-semibold tracking-wider mt-1.5">
            ॥ श्री गणेशाय नमः ॥
          </p>
        </div>

        {/* Monogram Seal */}
        <div className="relative z-10 my-4 flex justify-center">
          <RoyalMonogram size={84} />
        </div>

        {/* Text Header */}
        <div className="relative z-10 space-y-1.5">
          <p className="font-heading italic text-maroon-700 text-base sm:text-lg tracking-wide">
            A Royal Celebration of Love
          </p>
          <h1 className="font-couple text-3xl sm:text-4xl text-maroon font-bold tracking-tight">
            Kundan &amp; Chanda
          </h1>
          <p className="font-hindi text-maroon-800 text-sm font-medium">
            कुंदन संग चंदा
          </p>
        </div>

        <RoyalDivider variant="ornate" className="my-3 text-gold" />

        {/* Invocation snippet */}
        <p className="relative z-10 text-maroon-900/80 text-xs sm:text-sm font-body max-w-xs mx-auto leading-relaxed">
          Together with our families, we cordially invite you to celebrate our wedding.
        </p>

        {/* Date & Location Highlight */}
        <div className="relative z-10 mt-3 mb-6 inline-flex flex-col items-center justify-center px-4 py-1.5 rounded-lg bg-gold/15 border border-gold/40">
          <span className="font-heading font-bold text-maroon text-sm sm:text-base">
            Sunday, 6 December 2026
          </span>
          <span className="text-xs uppercase tracking-widest text-maroon-700 font-medium">
            Purnea, Bihar
          </span>
        </div>

        {/* Primary Open Invitation Button */}
        <div className="relative z-10 flex flex-col gap-2.5 items-center justify-center">
          <button
            onClick={() => handleOpenInvitation(true)}
            className="group relative w-full sm:w-auto min-w-[240px] px-8 py-3.5 rounded-full bg-gradient-to-r from-maroon-700 via-maroon to-maroon-900 text-gold-light hover:text-white font-heading font-bold text-lg sm:text-xl tracking-wider uppercase shadow-royal-gold hover:shadow-glow transition-all duration-300 transform active:scale-95 border-2 border-gold overflow-hidden"
            aria-label="Open wedding invitation"
          >
            {/* Shimmer overlay */}
            <div className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 animate-gold-shine" />

            <div className="flex items-center justify-center gap-2 relative z-10">
              <Sparkles className="w-5 h-5 text-gold animate-pulse" />
              <span>Open Invitation</span>
              <Heart className="w-4 h-4 text-rose-soft fill-rose-soft group-hover:scale-125 transition-transform" />
            </div>
          </button>

          {/* Subtitle / Alternate without music */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-3 text-xs text-maroon-800/80 pt-1">
            <span className="inline-flex items-center gap-1.5 font-hindi font-medium">
              <Music className="w-3.5 h-3.5 text-gold-deep" />
              <span>शुभ शहनाई : उस्ताद बिस्मिल्लाह खाँ (शुभ आगमन)</span>
            </span>
            <span className="hidden sm:inline text-gold">•</span>
            <button
              onClick={() => handleOpenInvitation(false)}
              className="text-[11px] underline hover:text-maroon transition-colors text-maroon-700/70"
            >
              बिना संगीत खोलें (Open quietly)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
