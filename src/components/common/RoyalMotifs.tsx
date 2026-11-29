import React from 'react';

/**
 * Lord Ganesha Auspicious Motif - Traditional Indian Wedding Invocation
 */
export const GaneshMotif: React.FC<{ className?: string; size?: number }> = ({
  className = "text-gold",
  size = 56,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    className={`inline-block ${className}`}
    aria-label="Lord Ganesha Motif"
  >
    {/* Stylized Auspicious Ganesha Emblem */}
    <path
      d="M50 10 C46 10 43 14 43 18 C43 23 48 26 50 30 C52 26 57 23 57 18 C57 14 54 10 50 10 Z"
      fill="currentColor"
    />
    <circle cx="50" cy="18" r="3" fill="#C72A4E" />
    {/* Tilak and Tika */}
    <path
      d="M49 22 H51 V32 H49 Z M46 25 H54 V27 H46 Z"
      fill="#C5A059"
    />
    {/* Head and Ears */}
    <path
      d="M38 28 C28 28 20 36 20 45 C20 54 28 58 35 56 C33 50 34 42 38 38 Z"
      fill="currentColor"
      opacity="0.9"
    />
    <path
      d="M62 28 C72 28 80 36 80 45 C80 54 72 58 65 56 C67 50 66 42 62 38 Z"
      fill="currentColor"
      opacity="0.9"
    />
    {/* Trunk curving gracefully to the left/modak */}
    <path
      d="M46 36 C46 36 44 48 44 58 C44 68 36 72 32 68 C29 65 30 60 34 60 C36 60 38 64 36 66 C38 67 40 64 40 58 C40 50 42 42 45 36 Z"
      fill="currentColor"
    />
    {/* Modak / Sweet */}
    <circle cx="28" cy="66" r="3.5" fill="#F59E0B" />
    {/* Eyes */}
    <circle cx="43" cy="34" r="1.8" fill="#35131B" />
    <circle cx="57" cy="34" r="1.8" fill="#35131B" />
    {/* Crown / Mukut */}
    <path
      d="M42 16 L50 4 L58 16 L53 14 L50 8 L47 14 Z"
      fill="currentColor"
    />
    {/* Base Lotus Petals */}
    <path
      d="M35 78 C42 74 50 74 50 74 C50 74 58 74 65 78 C70 82 72 88 72 88 C72 88 58 84 50 84 C42 84 28 88 28 88 C28 88 30 82 35 78 Z"
      fill="currentColor"
      opacity="0.8"
    />
    <path
      d="M40 82 C46 80 50 80 50 80 C50 80 54 80 60 82 C64 85 65 89 65 89 C65 89 55 86 50 86 C45 86 35 89 35 89 C35 89 36 85 40 82 Z"
      fill="#C5A059"
    />
  </svg>
);

/**
 * Royal Golden Filigree Divider
 */
export const RoyalDivider: React.FC<{
  className?: string;
  variant?: 'simple' | 'ornate' | 'lotus';
  color?: string;
}> = ({ className = "", variant = 'ornate', color = "#C5A059" }) => {
  if (variant === 'simple') {
    return (
      <div className={`flex items-center justify-center gap-3 my-4 ${className}`}>
        <div className="h-[1px] w-12 sm:w-20 bg-gradient-to-r from-transparent via-gold to-gold" />
        <span className="text-gold text-sm font-serif">✦</span>
        <div className="h-[1px] w-12 sm:w-20 bg-gradient-to-l from-transparent via-gold to-gold" />
      </div>
    );
  }

  return (
    <div className={`flex items-center justify-center gap-2 my-4 select-none ${className}`}>
      <svg
        width="140"
        height="24"
        viewBox="0 0 140 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-28 sm:w-36 md:w-44 h-5"
      >
        <path
          d="M0 12 H50 M50 12 C55 8, 62 8, 67 12 C62 16, 55 16, 50 12 Z"
          stroke={color}
          strokeWidth="1.2"
        />
        <circle cx="58.5" cy="12" r="2.5" fill={color} />
        <path
          d="M20 12 C25 6, 35 6, 40 12 C35 18, 25 18, 20 12 Z"
          stroke={color}
          strokeWidth="0.8"
          strokeDasharray="1 2"
        />
      </svg>

      {/* Central Emblem */}
      <div className="flex items-center justify-center">
        <svg
          width="28"
          height="28"
          viewBox="0 0 28 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="text-gold"
        >
          <path
            d="M14 2 L17 11 L26 14 L17 17 L14 26 L11 17 L2 14 L11 11 Z"
            fill={color}
            opacity="0.85"
          />
          <circle cx="14" cy="14" r="3" fill="#741B30" />
          <circle cx="14" cy="14" r="1.5" fill="#FFE8A3" />
        </svg>
      </div>

      <svg
        width="140"
        height="24"
        viewBox="0 0 140 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-28 sm:w-36 md:w-44 h-5 transform rotate-180"
      >
        <path
          d="M0 12 H50 M50 12 C55 8, 62 8, 67 12 C62 16, 55 16, 50 12 Z"
          stroke={color}
          strokeWidth="1.2"
        />
        <circle cx="58.5" cy="12" r="2.5" fill={color} />
        <path
          d="M20 12 C25 6, 35 6, 40 12 C35 18, 25 18, 20 12 Z"
          stroke={color}
          strokeWidth="0.8"
          strokeDasharray="1 2"
        />
      </svg>
    </div>
  );
};

/**
 * Traditional Indian Floral Corner Artwork
 */
export const FloralCorner: React.FC<{
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  className?: string;
  size?: number;
  color?: string;
}> = ({ position = 'top-left', className = "", size = 64, color = "#C5A059" }) => {
  const getRotation = () => {
    switch (position) {
      case 'top-right':
        return 'scale-x-[-1]';
      case 'bottom-left':
        return 'scale-y-[-1]';
      case 'bottom-right':
        return 'scale-x-[-1] scale-y-[-1]';
      default:
        return '';
    }
  };

  return (
    <div className={`pointer-events-none select-none ${getRotation()} ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Outer border lines */}
        <path d="M4 96 V20 C4 11 11 4 20 4 H96" stroke={color} strokeWidth="2" />
        <path d="M12 96 V24 C12 17 17 12 24 12 H96" stroke={color} strokeWidth="1" strokeDasharray="3 3" />
        
        {/* Paisley / Paisley flourish */}
        <path
          d="M24 24 C30 15 45 15 50 25 C55 35 45 45 35 45 C25 45 20 35 24 24 Z"
          fill={color}
          opacity="0.25"
          stroke={color}
          strokeWidth="1.5"
        />
        <circle cx="34" cy="30" r="4" fill={color} />
        
        {/* Lotus petal flourishes */}
        <path
          d="M20 60 C26 50 35 55 30 65 C25 72 16 68 20 60 Z"
          fill={color}
          opacity="0.35"
        />
        <path
          d="M60 20 C50 26 55 35 65 30 C72 25 68 16 60 20 Z"
          fill={color}
          opacity="0.35"
        />
        <circle cx="16" cy="16" r="3" fill={color} />
      </svg>
    </div>
  );
};

/**
 * Auspicious Kalash Motif with Mango Leaves & Coconut
 */
export const KalashMotif: React.FC<{ className?: string; size?: number }> = ({
  className = "text-gold",
  size = 48,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="Auspicious Kalash"
  >
    {/* Coconut */}
    <ellipse cx="32" cy="16" rx="8" ry="10" fill="#735824" />
    <path d="M26 12 Q32 4 38 12" stroke="#F5E6BE" strokeWidth="1.5" fill="none" />
    {/* Mango Leaves */}
    <path d="M20 22 C14 16 12 8 16 4 C20 12 24 18 25 22 Z" fill="#173E32" />
    <path d="M44 22 C50 16 52 8 48 4 C44 12 40 18 39 22 Z" fill="#173E32" />
    <path d="M26 23 C22 17 22 9 28 6 C28 14 30 19 30 23 Z" fill="#235D4B" />
    <path d="M38 23 C42 17 42 9 36 6 C36 14 34 19 34 23 Z" fill="#235D4B" />
    {/* Kalash Pot (Brass/Gold) */}
    <path
      d="M22 24 H42 L46 32 C49 40 48 52 32 54 C16 52 15 40 18 32 Z"
      fill="#C5A059"
    />
    {/* Swastika / Auspicious red mark on pot */}
    <circle cx="32" cy="38" r="6" fill="#741B30" />
    <path d="M30 35 H34 V41 H30 Z" fill="#FFE8A3" />
    {/* Pot Base */}
    <path d="M25 54 H39 V58 H25 Z" fill="#9A7836" />
    <ellipse cx="32" cy="58" rx="8" ry="2" fill="#735824" />
  </svg>
);

/**
 * Traditional Indian Diya / Deepam (Lamp) Motif
 */
export const DiyaMotif: React.FC<{ className?: string; size?: number }> = ({
  className = "text-gold",
  size = 36,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="Auspicious Diya"
  >
    {/* Flame */}
    <path
      d="M24 4 C24 4 29 12 29 17 C29 20 26.8 22 24 22 C21.2 22 19 20 19 17 C19 12 24 4 24 4 Z"
      fill="#F59E0B"
      className="animate-pulse"
    />
    <path
      d="M24 9 C24 9 26.5 13.5 26.5 16.5 C26.5 18 25.4 19 24 19 C22.6 19 21.5 18 21.5 16.5 C21.5 13.5 24 9 24 9 Z"
      fill="#FDE68A"
    />
    {/* Brass Lamp Base */}
    <path
      d="M10 24 C14 36 34 36 38 24 C38 24 33 28 24 28 C15 28 10 24 10 24 Z"
      fill="#C5A059"
    />
    <path
      d="M19 32 L16 40 H32 L29 32 Z"
      fill="#9A7836"
    />
    <ellipse cx="24" cy="40" rx="9" ry="2" fill="#735824" />
  </svg>
);

/**
 * Royal Couple Monogram (K & C) Crest
 */
export const RoyalMonogram: React.FC<{
  className?: string;
  size?: number;
}> = ({ className = "", size = 80 }) => (
  <div
    style={{ width: size, height: size }}
    className={`relative flex items-center justify-center rounded-full bg-gradient-to-br from-[#FFF8E7] via-[#FFFDF9] to-[#F5E6BE] border-2 border-gold shadow-royal-gold p-2 ${className}`}
  >
    {/* Decorative Circular Border */}
    <svg
      className="absolute inset-0 w-full h-full text-gold animate-spin-slow pointer-events-none"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="50" cy="50" r="46" stroke="#C5A059" strokeWidth="1" strokeDasharray="3 3" />
      <circle cx="50" cy="50" r="42" stroke="#C5A059" strokeWidth="0.5" />
      {/* 8 floral compass dots */}
      <circle cx="50" cy="4" r="2.5" fill="#741B30" />
      <circle cx="50" cy="96" r="2.5" fill="#741B30" />
      <circle cx="4" cy="50" r="2.5" fill="#741B30" />
      <circle cx="96" cy="50" r="2.5" fill="#741B30" />
      <circle cx="17.5" cy="17.5" r="2" fill="#C5A059" />
      <circle cx="82.5" cy="17.5" r="2" fill="#C5A059" />
      <circle cx="17.5" cy="82.5" r="2" fill="#C5A059" />
      <circle cx="82.5" cy="82.5" r="2" fill="#C5A059" />
    </svg>

    {/* Center Typography Monogram */}
    <div className="flex items-center justify-center font-heading font-bold select-none text-maroon z-10">
      <span className="text-xl sm:text-2xl tracking-tighter text-maroon drop-shadow-sm font-couple">
        K
      </span>
      <span className="text-xs sm:text-sm text-gold mx-0.5 font-script font-normal italic">
        &
      </span>
      <span className="text-xl sm:text-2xl tracking-tighter text-maroon drop-shadow-sm font-couple">
        C
      </span>
    </div>

    {/* Top crown jewel */}
    <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 text-gold">
      <svg width="18" height="12" viewBox="0 0 18 12" fill="none">
        <path d="M1 10 L4 2 L9 7 L14 2 L17 10 Z" fill="#C5A059" stroke="#9A7836" strokeWidth="0.5" />
        <circle cx="9" cy="6" r="1.5" fill="#741B30" />
        <circle cx="4" cy="2" r="1" fill="#FFE8A3" />
        <circle cx="14" cy="2" r="1" fill="#FFE8A3" />
      </svg>
    </div>
  </div>
);

/**
 * Traditional Marigold Garland Floral Border Top/Bottom
 */
export const MarigoldGarland: React.FC<{ className?: string }> = ({ className = "" }) => (
  <div className={`w-full overflow-hidden flex justify-center py-1 select-none pointer-events-none ${className}`}>
    <div className="flex items-center space-x-1 sm:space-x-2">
      {Array.from({ length: 18 }).map((_, i) => (
        <div key={i} className="flex items-center">
          {/* Orange Marigold */}
          <div className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-gradient-to-br from-turmeric to-turmeric-deep shadow-sm border border-amber-300" />
          {/* Yellow Marigold */}
          <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-gradient-to-br from-amber-200 to-amber-400 -ml-1 border border-yellow-200" />
          {/* Green Mango Leaf */}
          {i % 2 === 0 && (
            <div className="w-1.5 h-3 bg-emerald rounded-full transform rotate-12 -ml-0.5" />
          )}
        </div>
      ))}
    </div>
  </div>
);
