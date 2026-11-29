export interface WeddingEvent {
  id: string;
  title: string;
  titleHindi: string;
  date: string;
  dateHindi?: string;
  day: string;
  dayHindi?: string;
  dateISO: string; // YYYY-MM-DD
  startTime?: string | null; // e.g. "12:00 PM"
  endTime?: string | null;   // e.g. "04:00 PM"
  time: string | null;       // Display string or null
  timeHindi?: string | null;
  timeLabel?: string;
  isConfirmedTime: boolean;
  startDateTimeISO?: string; // For dynamic upcoming tracker e.g. "2026-12-05T12:00:00+05:30"
  endDateTimeISO?: string;   // e.g. "2026-12-05T16:00:00+05:30"
  venueName: string;
  venueNameHindi: string;
  venueAddress: string | null;
  venueAddressHindi: string | null;
  googleMapsUrl: string | null;
  description: string;
  descriptionHindi: string;
  theme: {
    name: string;
    primaryColor: string;
    secondaryColor: string;
    accentColor: string;
    bgGradient: string;
  };
  dressCode?: {
    title: string;
    titleHindi?: string;
    colors: Array<{ name: string; hex: string }>;
    menInspiration: string;
    womenInspiration: string;
    notes?: string;
  };
  image: string;
  badge?: string;
  badgeHindi?: string;
}

export interface VenueDetail {
  id: string;
  name: string;
  nameHindi: string;
  role: string;
  roleHindi: string;
  addressEn: string;
  addressHi: string;
  landmark?: string | null;
  city: string;
  googleMapsUrl: string | null;
  embedMapUrl: string | null;
  directionsUrl: string | null;
  isConfirmedLocation: boolean;
  image: string;
  confirmedFunctions: string[];
  confirmedFunctionsHindi: string[];
}

export interface BaraatConfig {
  title: string;
  titleHindi: string;
  date: string;
  dateHindi: string;
  reportingTime: string;
  departureTime: string | null; // To be confirmed
  pickupLocation: string;
  pickupLocationHindi: string;
  pickupAddress: string;
  pickupAddressHindi: string;
  destination: string;
  destinationHindi: string;
  destinationAddress: string;
  destinationAddressHindi: string;
  transportationType: string;
  descriptionEn: string;
  descriptionHi: string;
  notes: string[];
  pickupMapUrl: string;
  destinationMapUrl: string | null;
  routeMapUrl: string | null;
}

export interface GalleryPhoto {
  id: string;
  url: string;
  thumbnailUrl?: string;
  title: string;
  titleHindi?: string;
  caption: string;
  captionHindi?: string;
  category: 'ceremony' | 'pre-wedding' | 'couple' | 'decor' | 'family';
}

export interface FamilyConfig {
  groomSide: {
    title: string;
    titleHindi: string;
    parents: {
      father: string;
      fatherHindi: string;
      mother: string;
      motherHindi: string;
    };
    akankshi: {
      mother: string;
      father: string;
    };
    swagatakankshi: {
      mamaJi: string[];
      jijaJi: string[];
    };
    balManuhar: {
      text: string;
      subtext?: string;
    };
    snehSahit: string;
  };
  brideSide: {
    title: string;
    titleHindi: string;
    parents: {
      father: string;
      fatherHindi: string;
      mother: string;
      motherHindi: string;
    };
    elders: {
      badiMaa: string;
      badePapa: string;
    };
  };
  contacts: Array<{
    phone: string;
    displayPhone: string;
    whatsapp: string;
    label: string;
    labelHindi: string;
  }>;
  contactsVisible: boolean;
}

export interface MusicConfig {
  trackName: string;
  artist: string;
  album: string;
  raga?: string;
  appleMusicUrl: string;
  audioPath: string;
  initialVolume: number;
  fadeInDuration: number;
  tooltipText: string;
}

export interface WeddingConfig {
  projectName: string;
  githubRepoName: string;
  couple: {
    groom: {
      displayName: string;
      fullName: string;
      nameHindi: string;
      traditionalTitle: string;
      father: string;
      mother: string;
      bio?: string;
      image?: string;
    };
    bride: {
      displayName: string;
      fullName: string;
      nameHindi: string;
      traditionalTitle: string;
      father: string;
      mother: string;
      badiMaa: string;
      badePapa: string;
      bio?: string;
      image?: string;
    };
    hashtag: string;
    monogram: string;
    taglineEn: string;
    taglineHi: string;
  };
  weddingDate: {
    displayEn: string;
    displayHi: string;
    dayEn: string;
    dayHi: string;
    date: number;
    monthEn: string;
    monthHi: string;
    year: number;
    ceremonyTime: string;
    ceremonyTimeHindi: string;
    countdownTarget: string; // "2026-12-06T20:00:00+05:30"
    timezone: string;
  };
  location: {
    district: string;
    state: string;
    country: string;
  };
  events: WeddingEvent[];
  baraat: BaraatConfig;
  venues: VenueDetail[];
  gallery: GalleryPhoto[];
  family: FamilyConfig;
  music: MusicConfig;
  sharing: {
    websiteUrl: string;
    ogImage: string;
    whatsappMessageHi: string;
    whatsappMessageEn: string;
  };
}
