import { WeddingConfig } from '../types/wedding';

/**
 * ============================================================================
 * KUNDAN & CHANDA ROYAL WEDDING INVITATION CONFIGURATION
 * ============================================================================
 * All wedding details, dates, timings, venues, Google Maps links, family
 * members, contact numbers, and media assets are centralized here.
 *
 * NOTE: As per guidelines, unconfirmed details (such as exact car drivers,
 * unconfirmed street addresses or phone numbers) are left as null and
 * handled gracefully by the UI with informative placeholders.
 */

export const weddingConfig: WeddingConfig = {
  couple: {
    groom: {
      name: "Kundan",
      nameHindi: "कुंदन",
      fullName: "Kundan",
      designation: "Groom",
      bio: "Son of beloved parents, stepping into a lifetime of love and companionship.",
    },
    bride: {
      name: "Chanda",
      nameHindi: "चंदा",
      fullName: "Chanda",
      designation: "Bride",
      bio: "Daughter of cherished parents, beginning a sacred chapter of joy and togetherness.",
    },
    hashtag: "#KundanWedsChanda",
    monogram: "K & C",
  },

  weddingDate: {
    display: "Sunday, 6 December 2026",
    day: "Sunday",
    date: 6,
    month: "December",
    year: 2026,
    // Indian Standard Time (Asia/Kolkata: UTC+05:30)
    // Starting countdown target (beginning of wedding day until specific muhurat time is provided)
    countdownTarget: "2026-12-06T00:00:00+05:30",
    timezone: "Asia/Kolkata",
  },

  location: {
    city: "Purnea",
    state: "Bihar",
    country: "India",
  },

  events: [
    {
      id: "haldi-matkor",
      title: "Haldi & Matkor",
      titleHindi: "हल्दी एवं मटकोर",
      date: "Saturday, 5 December 2026",
      day: "Saturday",
      dateISO: "2026-12-05",
      time: null, // Keep configurable: set e.g. "10:00 AM onwards" when confirmed
      timeLabel: "Timings to be announced",
      venueName: "Kundan's Residence",
      venueAddress: "Purnea, Bihar (Exact address to be updated)",
      googleMapsUrl: null, // Set exact Google Maps link when provided
      description:
        "A beautiful beginning to the wedding festivities, filled with traditional rituals, turmeric, laughter, music and the blessings of loved ones.",
      theme: {
        name: "Turmeric & Marigold",
        primaryColor: "#F59E0B",
        secondaryColor: "#FDE68A",
        accentColor: "#D97706",
        bgGradient: "from-amber-500/10 via-amber-100/30 to-amber-500/5",
      },
      dressCode: {
        title: "Sunshine & Traditional Vibrance",
        colors: [
          { name: "Turmeric Yellow", hex: "#F59E0B" },
          { name: "Crisp White / Ivory", hex: "#FFF8E7" },
          { name: "Marigold Orange", hex: "#F97316" },
          { name: "Fresh Spring Green", hex: "#10B981" },
        ],
        menInspiration: "Yellow or White Kurta Pajama with ethnic jacket",
        womenInspiration: "Yellow Saree, Leheriya suit, or floral ethnic lehenga",
        notes: "Dress comfortably for turmeric and traditional folk rituals.",
      },
      image: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=80",
      badge: "Festive Rituals",
    },
    {
      id: "shubh-vivah",
      title: "Wedding Ceremony",
      titleHindi: "शुभ विवाह",
      date: "Sunday, 6 December 2026",
      day: "Sunday",
      dateISO: "2026-12-06",
      time: null, // Ceremony muhurat time to be updated
      timeLabel: "Auspicious Vivah Muhurat to be updated",
      venueName: "Wedding Hall, Purnea",
      venueAddress: "Purnea, Bihar (Exact wedding hall name & address to be updated)",
      googleMapsUrl: null, // Exact Google Maps link when provided
      description:
        "Join us for the auspicious wedding ceremony as Kundan and Chanda unite in a sacred bond of love, commitment and togetherness.",
      theme: {
        name: "Royal Mandap & Antique Gold",
        primaryColor: "#741B30",
        secondaryColor: "#C5A059",
        accentColor: "#35131B",
        bgGradient: "from-maroon-700/10 via-gold-light/20 to-maroon-900/10",
      },
      dressCode: {
        title: "Royal Indian Elegance",
        colors: [
          { name: "Royal Maroon", hex: "#741B30" },
          { name: "Antique Gold", hex: "#C5A059" },
          { name: "Deep Red / Crimson", hex: "#991B1B" },
          { name: "Deep Emerald", hex: "#173E32" },
        ],
        menInspiration: "Royal Sherwani, Bandhgala, or rich Silk Kurta with churidar",
        womenInspiration: "Banarasi / Kanjeevaram Saree, Royal Velvet or Silk Lehenga",
        notes: "Traditional royal Indian attire is warmly encouraged.",
      },
      image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
      badge: "Auspicious Ceremony",
    },
    {
      id: "bahu-bhoj",
      title: "Bahu Bhoj",
      titleHindi: "बहू भोज",
      date: "Monday, 7 December 2026",
      day: "Monday",
      dateISO: "2026-12-07",
      time: null, // Feast timing
      timeLabel: "Grand Feast Timings to be updated",
      venueName: "Kundan's Residence / Reception Banquet",
      venueAddress: "Purnea, Bihar (Exact venue to be updated)",
      googleMapsUrl: null,
      description:
        "Join us for a joyful traditional feast as we warmly welcome Chanda into the family and celebrate this beautiful new beginning with our loved ones.",
      theme: {
        name: "Emerald Grace & Ivory Gold",
        primaryColor: "#173E32",
        secondaryColor: "#C5A059",
        accentColor: "#FFF8E7",
        bgGradient: "from-emerald-900/10 via-gold-light/20 to-emerald-800/10",
      },
      dressCode: {
        title: "Festive Indian Grace",
        colors: [
          { name: "Pastel Pink", hex: "#F472B6" },
          { name: "Warm Ivory", hex: "#FFF8E7" },
          { name: "Emerald Green", hex: "#173E32" },
          { name: "Soft Gold", hex: "#E6C687" },
        ],
        menInspiration: "Classic Indo-Western suit or embroidered Silk Kurta",
        womenInspiration: "Pastel Gown, Anarkali suit, or elegant Designer Saree",
        notes: "Celebrate with culinary delights and joyful family conversations.",
      },
      image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=80",
      badge: "Family Celebration",
    },
  ],

  baraat: {
    title: "The Royal Baraat",
    titleHindi: "बारात प्रस्थान",
    date: "Sunday, 6 December 2026",
    reportingTime: null, // Will display "To be updated soon"
    departureTime: null, // Will display "To be updated soon"
    pickupLocation: "Kundan's Home",
    pickupAddress: "Purnea, Bihar (Assembly point address to be updated)",
    destination: "Wedding Hall, Purnea",
    destinationAddress: "Purnea, Bihar (Exact venue address to be updated)",
    transportationType: "Reserved Cars arranged for all Baraatis",
    descriptionEn:
      "All Baraatis are requested to assemble at Kundan's home. Car transportation has been arranged for everyone travelling from Kundan's home to the wedding hall.",
    descriptionHi:
      "सभी बारातियों से अनुरोध है कि कुंदन के घर पर एकत्रित हों। सभी बारातियों के लिए विवाह स्थल तक जाने हेतु कार की व्यवस्था की गई है।",
    notes: [
      "Comfortable air-conditioned cars will depart in convoy.",
      "Refreshments will be served upon arrival at the assembly point.",
      "Please arrive on time so we can proceed together in joyful celebration.",
    ],
    coordinator: {
      name: null, // Configurable: e.g. "Family Coordinator"
      phone: null, // Configurable: e.g. "+91 98765 43210"
      whatsapp: null, // Configurable: e.g. "+91 98765 43210"
    },
    pickupMapUrl: null,
    destinationMapUrl: null,
    routeMapUrl: null, // Google Maps driving directions link between home and hall
  },

  venues: [
    {
      id: "venue-kundan-home",
      name: "Kundan's Home",
      nameHindi: "कुंदन का निवास",
      role: "Baraat Assembly & Pickup Point",
      address: "Purnea, Bihar",
      landmark: "Near City Center (Exact landmark to be updated)",
      city: "Purnea",
      googleMapsUrl: null,
      embedMapUrl: null,
      directionsUrl: null,
      image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80",
      contactPerson: {
        name: null,
        phone: null,
        role: "Assembly Coordinator",
      },
    },
    {
      id: "venue-wedding-hall",
      name: "Wedding Hall, Purnea",
      nameHindi: "विवाह स्थल",
      role: "Main Wedding Ceremony & Mandap",
      address: "Purnea, Bihar",
      landmark: "Purnea, Bihar (Exact hall address to be updated)",
      city: "Purnea",
      googleMapsUrl: null,
      embedMapUrl: null,
      directionsUrl: null,
      image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
      contactPerson: {
        name: null,
        phone: null,
        role: "Venue Coordinator",
      },
    },
    {
      id: "venue-haldi",
      name: "Haldi & Matkor Venue",
      nameHindi: "हल्दी एवं मटकोर स्थल",
      role: "Traditional Haldi Celebrations",
      address: "Kundan's Residence, Purnea, Bihar",
      landmark: "Purnea",
      city: "Purnea",
      googleMapsUrl: null,
      embedMapUrl: null,
      directionsUrl: null,
      image: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80",
      contactPerson: {
        name: null,
        phone: null,
        role: "Ceremony Host",
      },
    },
    {
      id: "venue-bahu-bhoj",
      name: "Bahu Bhoj Banquet",
      nameHindi: "बहू भोज स्थल",
      role: "Grand Post-Wedding Feast",
      address: "Purnea, Bihar (Venue to be confirmed)",
      landmark: "Purnea",
      city: "Purnea",
      googleMapsUrl: null,
      embedMapUrl: null,
      directionsUrl: null,
      image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80",
      contactPerson: {
        name: null,
        phone: null,
        role: "Hospitality Lead",
      },
    },
  ],

  gallery: [
    {
      id: "moment-1",
      url: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1000&q=80",
      title: "Sacred Auspicious Traditions",
      caption: "Embracing cultural heritage and eternal vows with heartfelt blessings.",
      category: "ceremony",
    },
    {
      id: "moment-2",
      url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=80",
      title: "Royal Indian Mandap",
      caption: "Adorned with fragrant jasmine, marigold garlands and royal golden drapes.",
      category: "decor",
    },
    {
      id: "moment-3",
      url: "https://images.unsplash.com/photo-1601055283742-8b27e81b5553?auto=format&fit=crop&w=1000&q=80",
      title: "Vibrant Haldi Glow",
      caption: "Turmeric blessings, melodious folk songs and joyous laughter.",
      category: "pre-wedding",
    },
    {
      id: "moment-4",
      url: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1000&q=80",
      title: "Celebration of Togetherness",
      caption: "Two loving families uniting as one in joyous celebration.",
      category: "family",
    },
    {
      id: "moment-5",
      url: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1000&q=80",
      title: "Traditional Elegance",
      caption: "Intricate mehndi patterns and royal celebratory regalia.",
      category: "ceremony",
    },
    {
      id: "moment-6",
      url: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1000&q=80",
      title: "Festive Grandeur",
      caption: "Warm hospitality and eternal memories under golden palace lights.",
      category: "decor",
    },
  ],

  family: {
    groomSide: {
      title: "Kundan's Family",
      titleHindi: "वर पक्ष (कुंदन का परिवार)",
      parents: ["Smt. & Shri (Groom's Parents)"],
      elders: ["With the blessings of our revered Grandparents and Ancestors"],
      welcomeMessage: "We eagerly look forward to welcoming you and celebrating this auspicious milestone.",
    },
    brideSide: {
      title: "Chanda's Family",
      titleHindi: "वधू पक्ष (चंदा का परिवार)",
      parents: ["Smt. & Shri (Bride's Parents)"],
      elders: ["With heartfelt blessings and affection from all our elders"],
      welcomeMessage: "Your presence and warm blessings will grace our daughter's new beginning.",
    },
    coordinators: [
      {
        name: null, // Configurable
        role: "General Wedding Inquiry",
        phone: null,
        whatsapp: null,
      },
      {
        name: null, // Configurable
        role: "Baraat & Transportation Lead",
        phone: null,
        whatsapp: null,
      },
    ],
  },

  music: {
    title: "Mangal Vadya (Royal Shehnai & Flute)",
    artist: "Traditional Indian Wedding Instrumental",
    // Can be replaced with actual audio file link e.g. "/audio/shehnai.mp3"
    // Audio player includes graceful Web Audio synthesizer fallback if file is not provided
    audioUrl: null,
  },

  sharing: {
    websiteUrl: "https://amanshah98.github.io/Kundan-ChandaWeddingCard/", // Host domain
    ogImage: "./kundan-weds-chanda-share.png",
    whatsappMessage: `💐 शुभ विवाह निमंत्रण 💐

With immense joy, we invite you to celebrate the wedding of Kundan & Chanda.

🌼 Haldi & Matkor — 5 December 2026
💍 Wedding — 6 December 2026
🌸 Bahu Bhoj — 7 December 2026
📍 Purnea, Bihar

Your presence and blessings will make our celebration even more special.

View the complete wedding invitation, Baraat details and venue locations here:
{URL}

With love,
Kundan & Chanda`,
  },
};
