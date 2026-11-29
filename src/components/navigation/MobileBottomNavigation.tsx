import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { Heart, Calendar, Car, MapPin, BookOpen } from 'lucide-react';

interface MobileBottomNavigationProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export const MobileBottomNavigation: React.FC<MobileBottomNavigationProps> = ({
  activeSection,
  onNavigate,
}) => {
  const { language } = useLanguage();

  const navItems = [
    { id: 'invitation', labelEn: 'Invitation', labelHi: 'निमंत्रण', icon: Heart },
    { id: 'events', labelEn: 'Schedule', labelHi: 'कार्यक्रम', icon: Calendar },
    { id: 'baraat', labelEn: 'Baraat', labelHi: 'बारात', icon: Car },
    { id: 'venue', labelEn: 'Venues', labelHi: 'स्थान', icon: MapPin },
    { id: 'card-viewer', labelEn: 'Card', labelHi: 'पत्रिका', icon: BookOpen },
  ];

  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FFFDF9]/95 backdrop-blur-lg border-t-2 border-gold shadow-[0_-4px_20px_rgba(116,27,48,0.15)] pb-[env(safe-area-inset-bottom,0px)]"
      role="navigation"
      aria-label="Mobile Navigation"
    >
      <div className="grid grid-cols-5 h-16 max-w-lg mx-auto px-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex flex-col items-center justify-center h-full min-h-[44px] transition-all duration-200 relative ${
                isActive
                  ? 'text-maroon font-bold'
                  : 'text-maroon-800/70 hover:text-maroon'
              }`}
              aria-label={language === 'hi' ? item.labelHi : item.labelEn}
              aria-current={isActive ? 'page' : undefined}
            >
              {/* Active Indicator Top Pill */}
              {isActive && (
                <span className="absolute top-0 w-8 h-1 bg-gradient-to-r from-gold via-maroon to-gold rounded-full shadow-sm" />
              )}

              {/* Icon Container */}
              <div
                className={`p-1 rounded-full transition-transform duration-200 ${
                  isActive
                    ? 'scale-110 text-maroon bg-gold/20'
                    : 'text-maroon-800/80'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'fill-maroon/20' : ''}`} />
              </div>

              {/* Text Label */}
              <span className="text-[10px] tracking-tight mt-0.5 leading-none font-medium">
                {language === 'hi' ? item.labelHi : item.labelEn}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
