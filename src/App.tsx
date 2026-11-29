import { useState, useEffect } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { AudioProvider } from './context/AudioContext';
import { useWeddingMusic } from './hooks/useWeddingMusic';
import { RoyalInvitationOpening } from './components/opening/RoyalInvitationOpening';
import { DesktopNavigation } from './components/navigation/DesktopNavigation';
import { MobileBottomNavigation } from './components/navigation/MobileBottomNavigation';
import { WeddingHero } from './components/hero/WeddingHero';
import { InvitationMessage } from './components/invitation/InvitationMessage';
import { EventSchedule } from './components/events/EventSchedule';
import { BaraatJourney } from './components/baraat/BaraatJourney';
import { GoogleMapsSection } from './components/venue/GoogleMapsSection';
import { CoupleIntroduction } from './components/couple/CoupleIntroduction';
import { OriginalCardViewer } from './components/invitation/OriginalCardViewer';
import { DressCodeSection } from './components/dresscode/DressCodeSection';
import { PhotoGallery } from './components/gallery/PhotoGallery';
import { FamilyContact } from './components/family/FamilyContact';
import { WeddingFooter } from './components/footer/WeddingFooter';
import { MusicPlayer } from './components/MusicPlayer';
import { CalendarModal } from './components/calendar/CalendarModal';
import { WhatsAppShareModal } from './components/sharing/WhatsAppShareModal';
import { WeddingEvent } from './types/wedding';

function WeddingAppContent() {
  const [isOpened, setIsOpened] = useState(false);
  const { play: playMusic } = useWeddingMusic();
  const [activeSection, setActiveSection] = useState('invitation');

  // Modals state
  const [calendarModalOpen, setCalendarModalOpen] = useState(false);
  const [selectedCalendarEvent, setSelectedCalendarEvent] = useState<WeddingEvent | null>(null);
  const [shareModalOpen, setShareModalOpen] = useState(false);

  // Smooth scroll handler
  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Open calendar modal for specific event or all
  const handleAddToCalendar = (event?: WeddingEvent) => {
    setSelectedCalendarEvent(event || null);
    setCalendarModalOpen(true);
  };

  // Open venue section
  const handleOpenVenueLocation = () => {
    handleNavigate('venue');
  };

  // IntersectionObserver to update active navigation item as user scrolls
  useEffect(() => {
    const sectionIds = [
      'invitation',
      'invitation-card',
      'events',
      'baraat',
      'venue',
      'couple',
      'card-viewer',
      'dress-code',
      'gallery',
      'family',
    ];
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-ivory-50 text-maroon-900 selection:bg-gold-light selection:text-maroon-900 flex flex-col justify-between">
      {/* 1. Royal Envelope Opening Animation */}
      {!isOpened && (
        <RoyalInvitationOpening
          onOpen={() => setIsOpened(true)}
          onEnableMusic={() => {
            playMusic();
            setIsOpened(true);
          }}
        />
      )}

      {/* 2. Floating Royal Music Player */}
      <MusicPlayer />

      {/* 3. Desktop Sticky Top Navigation */}
      <DesktopNavigation
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenCalendarModal={() => handleAddToCalendar()}
        onOpenShareModal={() => setShareModalOpen(true)}
      />

      {/* 4. Main Content Sections */}
      <main className="flex-1 pb-safe md:pb-0">
        {/* Cinematic Hero Section */}
        <WeddingHero
          onOpenCalendarModal={() => handleAddToCalendar()}
          onOpenShareModal={() => setShareModalOpen(true)}
          onNavigateToSection={handleNavigate}
        />

        {/* Traditional Royal Sanskrit Shloka & Invitation Card */}
        <InvitationMessage />

        {/* 7-Event Chronological Celebration Schedule */}
        <EventSchedule
          onAddToCalendar={handleAddToCalendar}
          onOpenLocation={handleOpenVenueLocation}
        />

        {/* Dedicated Animated Baraat Procession & Car Timeline */}
        <BaraatJourney onNavigateToVenue={handleNavigate} />

        {/* 2 Official Venues & Google Maps Section */}
        <GoogleMapsSection />

        {/* Couple Introduction & Portraits */}
        <CoupleIntroduction />

        {/* Traditional Printed Wedding Invitation Card Viewer */}
        <OriginalCardViewer />

        {/* Dress Code Inspiration Section */}
        <DressCodeSection />

        {/* Photo Gallery & Lightbox */}
        <PhotoGallery />

        {/* Family Blessings, Bal Manuhar & Contacts */}
        <FamilyContact />
      </main>

      {/* 5. Royal Wedding Footer */}
      <WeddingFooter
        onNavigate={handleNavigate}
        onOpenShareModal={() => setShareModalOpen(true)}
      />

      {/* 6. Mobile & Tablet Fixed Bottom Navigation Bar */}
      <MobileBottomNavigation
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      {/* 7. Add to Calendar Modal */}
      <CalendarModal
        isOpen={calendarModalOpen}
        onClose={() => setCalendarModalOpen(false)}
        initialEvent={selectedCalendarEvent}
      />

      {/* 8. WhatsApp Sharing & QR Code Modal */}
      <WhatsAppShareModal
        isOpen={shareModalOpen}
        onClose={() => setShareModalOpen(false)}
      />
    </div>
  );
}

export function App() {
  return (
    <LanguageProvider>
      <AudioProvider>
        <WeddingAppContent />
      </AudioProvider>
    </LanguageProvider>
  );
}

export default App;
