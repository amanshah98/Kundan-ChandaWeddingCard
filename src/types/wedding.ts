export interface WeddingEvent {
  id: string;
  title: string;
  titleHindi: string;
  date: string;
  day: string;
  dateISO: string; // YYYY-MM-DD
  time: string | null;
  timeLabel?: string;
  venueName: string;
  venueAddress: string | null;
  googleMapsUrl: string | null;
  description: string;
  theme: {
    name: string;
    primaryColor: string;
    secondaryColor: string;
    accentColor: string;
    bgGradient: string;
  };
  dressCode: {
    title: string;
    colors: Array<{ name: string; hex: string }>;
    menInspiration: string;
    womenInspiration: string;
    notes?: string;
  };
  image: string;
  badge?: string;
}

export interface VenueDetail {
  id: string;
  name: string;
  nameHindi?: string;
  role: string; // e.g. "Baraat Assembly & Pickup" | "Main Wedding Venue" | "Haldi Venue"
  address: string | null;
  landmark?: string | null;
  city: string;
  googleMapsUrl: string | null;
  embedMapUrl: string | null;
  directionsUrl: string | null;
  image: string;
  contactPerson?: {
    name: string | null;
    phone: string | null;
    role: string | null;
  };
}

export interface BaraatConfig {
  title: string;
  titleHindi: string;
  date: string;
  reportingTime: string | null;
  departureTime: string | null;
  pickupLocation: string;
  pickupAddress: string | null;
  destination: string;
  destinationAddress: string | null;
  transportationType: string;
  descriptionEn: string;
  descriptionHi: string;
  notes: string[];
  coordinator: {
    name: string | null;
    phone: string | null;
    whatsapp: string | null;
  };
  pickupMapUrl: string | null;
  destinationMapUrl: string | null;
  routeMapUrl: string | null;
}

export interface GalleryPhoto {
  id: string;
  url: string;
  thumbnailUrl?: string;
  title: string;
  caption: string;
  category: 'ceremony' | 'pre-wedding' | 'couple' | 'decor' | 'family';
}

export interface FamilyMember {
  relation: string;
  relationHindi?: string;
  names: string[];
}

export interface FamilyConfig {
  groomSide: {
    title: string;
    titleHindi: string;
    parents: string[];
    elders: string[];
    welcomeMessage?: string;
  };
  brideSide: {
    title: string;
    titleHindi: string;
    parents: string[];
    elders: string[];
    welcomeMessage?: string;
  };
  coordinators: Array<{
    name: string | null;
    role: string;
    phone: string | null;
    whatsapp: string | null;
  }>;
}

export interface WeddingConfig {
  couple: {
    groom: {
      name: string;
      nameHindi: string;
      fullName: string;
      designation?: string;
      bio?: string;
    };
    bride: {
      name: string;
      nameHindi: string;
      fullName: string;
      designation?: string;
      bio?: string;
    };
    hashtag: string;
    monogram: string;
  };
  weddingDate: {
    display: string;
    day: string;
    date: number;
    month: string;
    year: number;
    countdownTarget: string; // ISO string in IST, e.g. "2026-12-06T00:00:00+05:30"
    timezone: string;
  };
  location: {
    city: string;
    state: string;
    country: string;
  };
  events: WeddingEvent[];
  baraat: BaraatConfig;
  venues: VenueDetail[];
  gallery: GalleryPhoto[];
  family: FamilyConfig;
  music: {
    title: string;
    artist: string;
    audioUrl: string | null; // Null or path to shehnai/instrumental track
  };
  sharing: {
    websiteUrl: string;
    ogImage: string;
    whatsappMessage: string;
  };
}
