import React from 'react';
import { weddingConfig } from '../../config/weddingConfig';
import { RoyalMonogram } from '../common/RoyalMotifs';
import { Calendar, Share2 } from 'lucide-react';

interface DesktopNavigationProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onOpenCalendarModal: () => void;
  onOpenShareModal: () => void;
}

export const DesktopNavigation: React.FC<DesktopNavigationProps> = ({
  activeSection,
  onNavigate,
  onOpenCalendarModal,
  onOpenShareModal,
}) => {
  const navLinks = [
    { id: 'invitation', label: 'Invitation' },
    { id: 'events', label: 'Events' },
    { id: 'baraat', label: 'The Baraat' },
    { id: 'venue', label: 'Venues & Map' },
    { id: 'dress-code', label: 'Dress Code' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'family', label: 'Family & Blessings' },
  ];

  return (
    <header className="hidden md:block sticky top-0 left-0 right-0 z-40 bg-[#FFFDF9]/95 backdrop-blur-md border-b border-gold/40 shadow-sm transition-all duration-300">
      <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Left: Couple Brand Monogram */}
        <button
          onClick={() => onNavigate('invitation')}
          className="flex items-center gap-3 group text-left"
          aria-label="Back to top"
        >
          <RoyalMonogram size={48} />
          <div>
            <span className="font-couple text-xl font-bold text-maroon block leading-tight group-hover:text-gold-dark transition-colors">
              {weddingConfig.couple.groom.name} &amp; {weddingConfig.couple.bride.name}
            </span>
            <span className="text-[11px] font-heading uppercase tracking-widest text-gold-deep block font-medium">
              6 December 2026 • Purnea
            </span>
          </div>
        </button>

        {/* Center: Navigation Links */}
        <nav className="flex items-center space-x-1 lg:space-x-2">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                onClick={() => onNavigate(link.id)}
                className={`px-3 py-1.5 rounded-full text-xs lg:text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-maroon text-ivory font-semibold shadow-xs'
                    : 'text-maroon-900/80 hover:text-maroon hover:bg-gold/15'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Right: Quick Action Buttons */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={onOpenCalendarModal}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gold/15 hover:bg-gold/25 text-maroon text-xs font-semibold border border-gold/40 transition-all"
            title="Add to Calendar"
          >
            <Calendar className="w-3.5 h-3.5 text-maroon" />
            <span>Calendar</span>
          </button>

          <button
            onClick={onOpenShareModal}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-maroon to-maroon-800 hover:from-maroon-800 hover:to-maroon-900 text-ivory text-xs font-semibold border border-gold shadow-xs transition-all active:scale-95"
            title="Share with family and friends"
          >
            <Share2 className="w-3.5 h-3.5 text-gold-light" />
            <span>Share</span>
          </button>
        </div>
      </div>
    </header>
  );
};
