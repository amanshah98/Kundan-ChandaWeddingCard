import { WeddingConfig } from '../types/wedding';

/**
 * ============================================================================
 * OFFICIAL WEDDING CONFIGURATION: THE KUNDAN CHANDA WEDDING
 * ============================================================================
 * Final source of truth for wedding details, ceremonies, families, and venues.
 */

export const weddingConfig: WeddingConfig = {
  projectName: "The Kundan Chanda Wedding",
  githubRepoName: "Kundan-ChandaWeddingCard",

  couple: {
    groom: {
      displayName: "Kundan",
      fullName: "Kundan Kunj",
      nameHindi: "कुन्दन कुंज",
      traditionalTitle: "आयुष्मान कुन्दन कुंज",
      father: "श्री चन्द्रेश्वरी महलदार",
      mother: "श्रीमती दया देवी",
      bio: "Suputra of Smt. Daya Devi & Shri Chandreshwari Mahaldar, stepping into a sacred lifetime of companionship.",
      image: "./images/couple/kundan.jpg",
    },
    bride: {
      displayName: "Chanda",
      fullName: "Kumari Chanda",
      nameHindi: "कुमारी चंदा",
      traditionalTitle: "आयुष्मती कुमारी चंदा",
      father: "श्री जनार्दन महलदार",
      mother: "श्रीमती रेखा देवी",
      badiMaa: "श्रीमती पिंकी देवी",
      badePapa: "श्री मनोज महलदार",
      bio: "Suputri of Smt. Rekha Devi & Shri Janardan Mahaldar, blessed by Badi Maa Smt. Pinki Devi & Bade Papa Shri Manoj Mahaldar.",
      image: "./images/couple/chanda.jpg",
    },
    hashtag: "#KundanWedsChanda",
    monogram: "K & C",
    taglineEn: "Two Hearts, One Beautiful Beginning",
    taglineHi: "दो दिल, एक खूबसूरत शुरुआत",
  },

  weddingDate: {
    displayEn: "Sunday, 6 December 2026",
    displayHi: "रविवार, 06 दिसंबर 2026",
    dayEn: "Sunday",
    dayHi: "रविवार",
    date: 6,
    monthEn: "December",
    monthHi: "दिसंबर",
    year: 2026,
    ceremonyTime: "8:00 PM onwards",
    ceremonyTimeHindi: "रात्रि 08:00 बजे से",
    // Official target timestamp for Vivah Ceremony in Asia/Kolkata
    countdownTarget: "2026-12-06T20:00:00+05:30",
    timezone: "Asia/Kolkata",
  },

  location: {
    district: "Purnea",
    state: "Bihar",
    country: "India",
  },

  events: [
    {
      id: "satyanarayan-pujan",
      title: "Satyanarayan Pujan",
      titleHindi: "सत्यनारायण पूजन",
      date: "Saturday, 5 December 2026",
      dateHindi: "शनिवार, 05 दिसंबर 2026",
      day: "Saturday",
      dayHindi: "शनिवार",
      dateISO: "2026-12-05",
      time: null,
      timeHindi: "समय शीघ्र सूचित किया जाएगा",
      timeLabel: "Time to be confirmed",
      isConfirmedTime: false,
      startDateTimeISO: "2026-12-05T09:00:00+05:30",
      endDateTimeISO: "2026-12-05T11:00:00+05:30",
      venueName: "Venue to be confirmed",
      venueNameHindi: "स्थान शीघ्र सूचित किया जाएगा",
      venueAddress: "Purnea, Bihar",
      venueAddressHindi: "पूर्णियाँ, बिहार",
      googleMapsUrl: null,
      description:
        "Auspicious invocation and divine blessings of Lord Satyanarayan to begin the sacred wedding celebrations.",
      descriptionHindi:
        "पावन विवाह समारोह के शुभारंभ पर भगवान श्री सत्यनारायण जी का दिव्य पूजन एवं आशीर्वाद।",
      theme: {
        name: "Devotional Gold & Saffron",
        primaryColor: "#D97706",
        secondaryColor: "#FEF3C7",
        accentColor: "#B45309",
        bgGradient: "from-amber-500/10 via-amber-100/30 to-amber-500/5",
      },
      image: "https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=1200&q=80",
      badge: "Vedic Puja",
      badgeHindi: "वैदिक पूजन",
    },
    {
      id: "haldi",
      title: "Haldi Ceremony",
      titleHindi: "हल्दी",
      date: "Saturday, 5 December 2026",
      dateHindi: "शनिवार, 05 दिसंबर 2026",
      day: "Saturday",
      dayHindi: "शनिवार",
      dateISO: "2026-12-05",
      startTime: "12:00 PM",
      endTime: "04:00 PM",
      time: "12:00 PM – 4:00 PM",
      timeHindi: "दोपहर 12:00 बजे से शाम 04:00 बजे तक",
      timeLabel: "12:00 PM to 4:00 PM",
      isConfirmedTime: true,
      startDateTimeISO: "2026-12-05T12:00:00+05:30",
      endDateTimeISO: "2026-12-05T16:00:00+05:30",
      venueName: "Groom's Home (Kundan Niwas)",
      venueNameHindi: "कुन्दन निवास (वर गृह)",
      venueAddress: "Bus Stand, Vishal Nagar, Ward No. 03, Banmankhi, Purnea, Bihar",
      venueAddressHindi: "बस स्टेण्ड, विशाल नगर, वार्ड-03, बनमनखी, पूर्णियाँ, बिहार।",
      googleMapsUrl: "https://maps.app.goo.gl/7wubr93uECSpRsWWA",
      description:
        "A joyful celebration filled with turmeric, laughter, traditions and the blessings of our loved ones.",
      descriptionHindi:
        "हल्दी, उल्लास, पारंपरिक लोकगीतों और पारिवारिक स्नेह से सजी पावन रस्म।",
      theme: {
        name: "Turmeric Yellow & Marigold",
        primaryColor: "#F4C430",
        secondaryColor: "#FEF08A",
        accentColor: "#D97706",
        bgGradient: "from-yellow-400/15 via-amber-100/30 to-yellow-500/10",
      },
      dressCode: {
        title: "Sunshine & Yellow Ethnic",
        titleHindi: "हल्दी पीला एवं पारंपरिक श्वेत परिधान",
        colors: [
          { name: "Turmeric Yellow", hex: "#F4C430" },
          { name: "Crisp White / Ivory", hex: "#FFF8E7" },
          { name: "Marigold Orange", hex: "#F97316" },
        ],
        menInspiration: "Yellow or White Kurta Pajama with traditional stole",
        womenInspiration: "Yellow Saree, Leheriya suit, or festive ethnic wear",
        notes: "Dress comfortably for fragrant turmeric and floral rituals.",
      },
      image: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=80",
      badge: "Confirmed Time",
      badgeHindi: "समय निर्धारित",
    },
    {
      id: "mehendi",
      title: "Mehendi Ceremony",
      titleHindi: "मेहंदी",
      date: "Saturday, 5 December 2026",
      dateHindi: "शनिवार, 05 दिसंबर 2026",
      day: "Saturday",
      dayHindi: "शनिवार",
      dateISO: "2026-12-05",
      time: null,
      timeHindi: "समय शीघ्र सूचित किया जाएगा",
      timeLabel: "Time to be confirmed",
      isConfirmedTime: false,
      startDateTimeISO: "2026-12-05T16:00:00+05:30",
      endDateTimeISO: "2026-12-05T18:00:00+05:30",
      venueName: "Venue to be confirmed",
      venueNameHindi: "स्थान शीघ्र सूचित किया जाएगा",
      venueAddress: "Purnea, Bihar",
      venueAddressHindi: "पूर्णियाँ, बिहार",
      googleMapsUrl: null,
      description:
        "Adorning hands with auspicious henna motifs, melodious music, folk dance, and joyous family memories.",
      descriptionHindi:
        "हाथों में रचेगी खुशियों की मेहंदी, सुरमई संगीत और अपनों का अनमोल साथ।",
      theme: {
        name: "Henna Emerald Green",
        primaryColor: "#173E32",
        secondaryColor: "#A7F3D0",
        accentColor: "#047857",
        bgGradient: "from-emerald-900/10 via-emerald-100/30 to-emerald-800/10",
      },
      image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1200&q=80",
      badge: "Henna Rituals",
      badgeHindi: "मेहंदी रस्म",
    },
    {
      id: "matkor",
      title: "Matkor Ceremony",
      titleHindi: "मटकोर",
      date: "Saturday, 5 December 2026",
      dateHindi: "शनिवार, 05 दिसंबर 2026",
      day: "Saturday",
      dayHindi: "शनिवार",
      dateISO: "2026-12-05",
      startTime: "06:00 PM",
      endTime: "08:00 PM",
      time: "6:00 PM – 8:00 PM",
      timeHindi: "शाम 06:00 बजे से रात 08:00 बजे तक",
      timeLabel: "6:00 PM to 8:00 PM",
      isConfirmedTime: true,
      startDateTimeISO: "2026-12-05T18:00:00+05:30",
      endDateTimeISO: "2026-12-05T20:00:00+05:30",
      venueName: "Groom's Home (Kundan Niwas)",
      venueNameHindi: "कुन्दन निवास (वर गृह)",
      venueAddress: "Bus Stand, Vishal Nagar, Ward No. 03, Banmankhi, Purnea, Bihar",
      venueAddressHindi: "बस स्टेण्ड, विशाल नगर, वार्ड-03, बनमनखी, पूर्णियाँ, बिहार।",
      googleMapsUrl: "https://maps.app.goo.gl/7wubr93uECSpRsWWA",
      description:
        "A beautiful traditional Bihari wedding ritual celebrating our culture, heritage and auspicious beginnings.",
      descriptionHindi:
        "मिथिला-अंगिका संस्कृति की पावन मटकोर पूजा, मंगल कलश एवं मंगलकामनाओं का उत्सव।",
      theme: {
        name: "Earthen Clay & Sacred Flame",
        primaryColor: "#9A3412",
        secondaryColor: "#FED7AA",
        accentColor: "#C2410C",
        bgGradient: "from-orange-800/15 via-amber-100/30 to-orange-700/10",
      },
      image: "https://images.unsplash.com/photo-1601055283742-8b27e81b5553?auto=format&fit=crop&w=1200&q=80",
      badge: "Traditional Bihari Ritual",
      badgeHindi: "पारंपरिक बिहारी रस्म",
    },
    {
      id: "baraat",
      title: "The Royal Baraat",
      titleHindi: "बारात प्रस्थान",
      date: "Sunday, 6 December 2026",
      dateHindi: "रविवार, 06 दिसंबर 2026",
      day: "Sunday",
      dayHindi: "रविवार",
      dateISO: "2026-12-06",
      startTime: "05:00 PM",
      endTime: null,
      time: "5:00 PM Assembly",
      timeHindi: "शाम 05:00 बजे एकत्रित हों",
      timeLabel: "Reporting: 5:00 PM (Departure to be confirmed)",
      isConfirmedTime: true,
      startDateTimeISO: "2026-12-06T17:00:00+05:30",
      endDateTimeISO: "2026-12-06T19:30:00+05:30",
      venueName: "Assembly at Kundan's Home ➜ Bride's Home, Belauri",
      venueNameHindi: "कुन्दन निवास, बनमनखी ➜ वधू निवास, बेलौरी",
      venueAddress: "Pickup: Vishal Nagar, Banmankhi • Destination: Satdobh, Belauri, Purnea",
      venueAddressHindi: "प्रस्थान: विशाल नगर, बनमनखी • गंतव्य: सतडोभ, बेलौरी, पूर्णियाँ",
      googleMapsUrl: "https://maps.app.goo.gl/7wubr93uECSpRsWWA",
      description:
        "All Baraatis are requested to assemble at Kundan's residence in Banmankhi by 5:00 PM on 6 December 2026. Car transportation has been arranged for everyone travelling to the bride's residence in Belauri, Purnea.",
      descriptionHindi:
        "सभी बारातियों से अनुरोध है कि दिनांक 6 दिसंबर 2026 को शाम 5 बजे तक कुन्दन निवास, बनमनखी में एकत्रित हों। सभी बारातियों के लिए वधू निवास, बेलौरी, पूर्णियाँ तक जाने हेतु कार की व्यवस्था की गई है।",
      theme: {
        name: "Royal Procession Gold & Crimson",
        primaryColor: "#741B30",
        secondaryColor: "#E5C78B",
        accentColor: "#35131B",
        bgGradient: "from-maroon-700/15 via-gold-light/20 to-maroon-900/15",
      },
      image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1200&q=80",
      badge: "Cars Arranged",
      badgeHindi: "कार व्यवस्था उपलब्ध",
    },
    {
      id: "shubh-vivah",
      title: "Wedding Ceremony (Shubh Vivah)",
      titleHindi: "शुभ विवाह",
      date: "Sunday, 6 December 2026",
      dateHindi: "रविवार, 06 दिसंबर 2026",
      day: "Sunday",
      dayHindi: "रविवार",
      dateISO: "2026-12-06",
      startTime: "08:00 PM",
      endTime: null,
      time: "8:00 PM onwards",
      timeHindi: "रात्रि 08:00 बजे से",
      timeLabel: "8:00 PM onwards",
      isConfirmedTime: true,
      startDateTimeISO: "2026-12-06T20:00:00+05:30",
      endDateTimeISO: "2026-12-07T02:00:00+05:30",
      venueName: "Bride's Home (Vadhu Niwas)",
      venueNameHindi: "वधू निवास (चंदा का घर)",
      venueAddress: "Village Satdobh, Belauri, Ward No. 44, Purnea, Bihar, India",
      venueAddressHindi: "ग्राम सतडोभ, बेलौरी, वार्ड-44, पूर्णियाँ, बिहार।",
      googleMapsUrl: null, // Configurable: Exact Google Maps URL will be updated soon
      description:
        "Join us as Kundan and Chanda begin their beautiful journey together in the sacred bond of marriage under the holy wedding mandap.",
      descriptionHindi:
        "परमपिता परमेश्वर की असीम अनुकम्पा से आयुष्मान कुन्दन कुंज एवं आयुष्मती कुमारी चंदा के पावन परिणयोत्सव की मांगलिक बेला।",
      theme: {
        name: "Royal Mandap Maroon & Gold",
        primaryColor: "#741B30",
        secondaryColor: "#C5A059",
        accentColor: "#35131B",
        bgGradient: "from-maroon-700/20 via-gold-light/25 to-maroon-900/20",
      },
      dressCode: {
        title: "Royal Indian Traditional",
        titleHindi: "शाही पारंपरिक भारतीय परिधान",
        colors: [
          { name: "Royal Maroon", hex: "#741B30" },
          { name: "Antique Gold", hex: "#C5A059" },
          { name: "Traditional Red", hex: "#B91C1C" },
          { name: "Deep Emerald", hex: "#173E32" },
        ],
        menInspiration: "Royal Sherwani, Silk Kurta Pajama, or Bandhgala",
        womenInspiration: "Banarasi / Silk Saree, Royal Lehenga, or festive Anarkali",
        notes: "Celebrate this sacred milestone in your finest Indian ethnic attire.",
      },
      image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
      badge: "Main Ceremony",
      badgeHindi: "मुख्य विवाह समारोह",
    },
    {
      id: "bahu-bhoj",
      title: "Bahu Bhoj (Reception Feast)",
      titleHindi: "बहू भोज",
      date: "Monday, 7 December 2026",
      dateHindi: "सोमवार, 07 दिसंबर 2026",
      day: "Monday",
      dayHindi: "सोमवार",
      dateISO: "2026-12-07",
      startTime: "06:00 PM",
      endTime: null,
      time: "6:00 PM onwards",
      timeHindi: "शाम 06:00 बजे से",
      timeLabel: "6:00 PM onwards",
      isConfirmedTime: true,
      startDateTimeISO: "2026-12-07T18:00:00+05:30",
      endDateTimeISO: "2026-12-07T23:00:00+05:30",
      venueName: "Groom's Home (Kundan Niwas)",
      venueNameHindi: "कुन्दन निवास (वर गृह)",
      venueAddress: "Bus Stand, Vishal Nagar, Ward No. 03, Banmankhi, Purnea, Bihar",
      venueAddressHindi: "बस स्टेण्ड, विशाल नगर, वार्ड-03, बनमनखी, पूर्णियाँ, बिहार।",
      googleMapsUrl: "https://maps.app.goo.gl/7wubr93uECSpRsWWA",
      description:
        "Join us for a traditional festive feast as we warmly welcome Chanda into the family and celebrate this beautiful new beginning.",
      descriptionHindi:
        "नववधू चंदा के स्वागत एवं बहू भोज के शुभ अवसर पर आप सपरिवार सादर आमंत्रित हैं।",
      theme: {
        name: "Emerald Green & Antique Gold",
        primaryColor: "#173E32",
        secondaryColor: "#C5A059",
        accentColor: "#FFF8E7",
        bgGradient: "from-emerald-900/15 via-gold-light/20 to-emerald-800/10",
      },
      dressCode: {
        title: "Festive Indian Attire",
        titleHindi: "उत्सव परिधान",
        colors: [
          { name: "Pastel Pink", hex: "#F472B6" },
          { name: "Warm Ivory", hex: "#FFF8E7" },
          { name: "Emerald Green", hex: "#173E32" },
          { name: "Champagne Gold", hex: "#E5C78B" },
        ],
        menInspiration: "Classic Indo-Western suit or embroidered Silk Kurta",
        womenInspiration: "Pastel Gown, Designer Saree, or festive Anarkali suit",
        notes: "Celebrate with joyous conversations and royal Bihari culinary hospitality.",
      },
      image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=80",
      badge: "Grand Family Feast",
      badgeHindi: "भव्य प्रीतिभोज",
    },
  ],

  baraat: {
    title: "The Royal Baraat",
    titleHindi: "बारात प्रस्थान",
    date: "Sunday, 6 December 2026",
    dateHindi: "रविवार, 06 दिसंबर 2026",
    reportingTime: "5:00 PM",
    departureTime: null, // To be confirmed
    pickupLocation: "Kundan's Home (कुन्दन निवास)",
    pickupLocationHindi: "कुन्दन निवास, बनमनखी",
    pickupAddress: "Bus Stand, Vishal Nagar, Ward No. 03, Banmankhi, Purnea, Bihar",
    pickupAddressHindi: "बस स्टेण्ड, विशाल नगर, वार्ड-03, बनमनखी, पूर्णियाँ, बिहार।",
    destination: "Chanda's Home (वधू निवास)",
    destinationHindi: "वधू निवास, बेलौरी",
    destinationAddress: "Village Satdobh, Belauri, Ward No. 44, Purnea, Bihar",
    destinationAddressHindi: "ग्राम सतडोभ, बेलौरी, वार्ड-44, पूर्णियाँ, बिहार।",
    transportationType: "Reserved Cars arranged for all Baraatis",
    descriptionEn:
      "All Baraatis are requested to assemble at Kundan's residence in Banmankhi by 5:00 PM on 6 December 2026. Car transportation has been arranged for everyone travelling to the bride's residence in Belauri, Purnea.",
    descriptionHi:
      "सभी बारातियों से अनुरोध है कि दिनांक 6 दिसंबर 2026 को शाम 5 बजे तक कुन्दन निवास, बनमनखी में एकत्रित हों। सभी बारातियों के लिए वधू निवास, बेलौरी, पूर्णियाँ तक जाने हेतु कार की व्यवस्था की गई है।",
    notes: [
      "Cars will depart in celebratory procession from Kundan Niwas, Banmankhi.",
      "Refreshments will be served to all guests upon arrival at the assembly point.",
      "Please arrive promptly by 5:00 PM so everyone can travel together in comfort.",
    ],
    pickupMapUrl: "https://maps.app.goo.gl/7wubr93uECSpRsWWA",
    destinationMapUrl: null, // Configurable: exact bride's location will be added
    routeMapUrl: null,       // Will automatically update once bride's location is provided
  },

  venues: [
    {
      id: "venue-kundan-home",
      name: "Kundan's Home — कुन्दन निवास",
      nameHindi: "कुन्दन निवास (वर गृह)",
      role: "Groom's Residence • Baraat Assembly & Functions",
      roleHindi: "वर निवास • बारात प्रस्थान एवं उत्सव स्थल",
      addressEn: "Bus Stand, Vishal Nagar, Ward No. 03, Banmankhi, Purnea, Bihar, India",
      addressHi: "बस स्टेण्ड, विशाल नगर, वार्ड-03, बनमनखी, पूर्णियाँ, बिहार।",
      landmark: "Near Bus Stand, Vishal Nagar",
      city: "Banmankhi, Purnea",
      googleMapsUrl: "https://maps.app.goo.gl/7wubr93uECSpRsWWA",
      embedMapUrl: null,
      directionsUrl: "https://maps.app.goo.gl/7wubr93uECSpRsWWA",
      isConfirmedLocation: true,
      image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80",
      confirmedFunctions: ["Haldi (5 Dec)", "Matkor (5 Dec)", "Baraat Assembly & Car Pickup (6 Dec)", "Bahu Bhoj (7 Dec)"],
      confirmedFunctionsHindi: ["हल्दी (05 दिसंबर)", "मटकोर (05 दिसंबर)", "बारात प्रस्थान (06 दिसंबर)", "बहू भोज (07 दिसंबर)"],
    },
    {
      id: "venue-chanda-home",
      name: "Chanda's Home — वधू निवास",
      nameHindi: "वधू निवास (चंदा का घर)",
      role: "Bride's Residence • Main Wedding Ceremony",
      roleHindi: "वधू निवास • शुभ विवाह मंडप",
      addressEn: "Village Satdobh, Belauri, Ward No. 44, Purnea, Bihar, India",
      addressHi: "ग्राम सतडोभ, बेलौरी, वार्ड-44, पूर्णियाँ, बिहार।",
      landmark: "Satdobh, Belauri",
      city: "Belauri, Purnea",
      googleMapsUrl: null, // Configurable: Update with exact URL when available
      embedMapUrl: null,
      directionsUrl: null,
      isConfirmedLocation: false, // Location text confirmed, GPS pin pending
      image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
      confirmedFunctions: ["Wedding Ceremony & Mandap (6 Dec, 8:00 PM)"],
      confirmedFunctionsHindi: ["शुभ विवाह समारोह एवं मंडप (06 दिसंबर, रात्रि 08:00 बजे)"],
    },
  ],

  gallery: [
    {
      id: "moment-groom",
      url: "./images/couple/kundan.jpg",
      title: "Ayushman Kundan Kunj",
      titleHindi: "आयुष्मान कुन्दन कुंज (वर)",
      caption: "The handsome groom preparing to lead the royal Baraat.",
      captionHindi: "शाही बारात के लिए तैयार आयुष्मान कुन्दन कुंज।",
      category: "couple",
    },
    {
      id: "moment-bride",
      url: "./images/couple/chanda.jpg",
      title: "Ayushmati Kumari Chanda",
      titleHindi: "आयुष्मती कुमारी चंदा (वधू)",
      caption: "The radiant bride adorned in traditional bridal elegance.",
      captionHindi: "पारंपरिक परिधान एवं मांगलिक श्रृंगार में सुशोभित वधू कुमारी चंदा।",
      category: "couple",
    },
    {
      id: "moment-1",
      url: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1000&q=80",
      title: "Sacred Vedic Traditions",
      titleHindi: "पावन वैदिक परंपराएं",
      caption: "Embracing cultural heritage and eternal vows with heartfelt blessings.",
      captionHindi: "सप्तपदी के सात फेरे और पारिवारिक आशीर्वाद का संगम।",
      category: "ceremony",
    },
    {
      id: "moment-2",
      url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=80",
      title: "Royal Vivah Mandap",
      titleHindi: "शाही विवाह मंडप",
      caption: "Adorned with marigold garlands, sacred fire, and royal golden drapes.",
      captionHindi: "गेंदे की मालाओं और पावन अग्नि के साए में विवाह मंडप।",
      category: "decor",
    },
    {
      id: "moment-3",
      url: "https://images.unsplash.com/photo-1601055283742-8b27e81b5553?auto=format&fit=crop&w=1000&q=80",
      title: "Traditional Haldi Glow",
      titleHindi: "उमंग भरी हल्दी",
      caption: "Turmeric blessings, melodious folk songs, and joyous laughter.",
      captionHindi: "हल्दी का रंग, ढोलक की थाप और अपनों की हंसी।",
      category: "pre-wedding",
    },
    {
      id: "moment-4",
      url: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1000&q=80",
      title: "Celebration of Togetherness",
      titleHindi: "पारिवारिक सौहार्द",
      caption: "Two loving families uniting as one in joyous celebration.",
      captionHindi: "दो परिवारों का आत्मीय मिलन और अटूट बंधन।",
      category: "family",
    },
    {
      id: "moment-5",
      url: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1000&q=80",
      title: "Auspicious Mehndi",
      titleHindi: "मांगलिक मेहंदी",
      caption: "Intricate mehndi patterns and royal celebratory regalia.",
      captionHindi: "हाथों में रची शगुन की मेहंदी और उमंग।",
      category: "ceremony",
    },
    {
      id: "moment-6",
      url: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1000&q=80",
      title: "Festive Grandeur",
      titleHindi: "उत्सव का उल्लास",
      caption: "Warm hospitality and eternal memories under golden palace lights.",
      captionHindi: "पारंपरिक आवभगत और संजोने योग्य स्मृतियां।",
      category: "decor",
    },
  ],

  family: {
    groomSide: {
      title: "Groom's Family",
      titleHindi: "वर पक्ष (कुन्दन कुंज का परिवार)",
      parents: {
        father: "Shri Chandreshwari Mahaldar",
        fatherHindi: "श्री चन्द्रेश्वरी महलदार",
        mother: "Smt. Daya Devi",
        motherHindi: "श्रीमती दया देवी",
      },
      akankshi: {
        mother: "श्रीमती दया देवी",
        father: "श्री चन्द्रेश्वरी महलदार",
      },
      swagatakankshi: {
        mamaJi: ["दुलारचंद महलदार"],
        jijaJi: ["अर्जुन सिंह", "हरिचन्द्र मुखिया"],
      },
      balManuhar: {
        text: "हल्दी है, चंदन है, रिश्तों का बंधन है।",
        subtext: "मेरे चाचू की शादी में आपका अभिनन्दन है।",
      },
      snehSahit: "समस्त महलदार परिवार",
    },
    brideSide: {
      title: "Bride's Family",
      titleHindi: "वधू पक्ष (कुमारी चंदा का परिवार)",
      parents: {
        father: "Shri Janardan Mahaldar",
        fatherHindi: "श्री जनार्दन महलदार",
        mother: "Smt. Rekha Devi",
        motherHindi: "श्रीमती रेखा देवी",
      },
      elders: {
        badiMaa: "श्रीमती पिंकी देवी",
        badePapa: "श्री मनोज महलदार",
      },
    },
    contacts: [
      {
        phone: "+916201665486",
        displayPhone: "+91 62016 65486",
        whatsapp: "+916201665486",
        label: "Wedding Coordinator",
        labelHindi: "विवाह व्यवस्थापक",
      },
      {
        phone: "+917646038362",
        displayPhone: "+91 76460 38362",
        whatsapp: "+917646038362",
        label: "Baraat & Travel Assistance",
        labelHindi: "बारात एवं यात्रा संपर्क",
      },
    ],
    contactsVisible: true,
  },

  music: {
    trackName: "Shubh Aagman (Raga Mishra Mel Ki Malhar)",
    artist: "Ustad Bismillah Khan",
    album: "Shaadi Ki Shehnai – Volume 1 & 2",
    raga: "Raga Mishra Mel Ki Malhar",
    appleMusicUrl: "https://music.apple.com/in/song/shubh-aagman-raga-mishra-mel-ki-malhar/80201051",
    audioPath: "music/shubh-aagman.mp3",
    initialVolume: 0.35, // 35% volume
    fadeInDuration: 2000, // 2-second smooth fade-in
    tooltipText: "शुभ शहनाई — Wedding Music",
  },

  sharing: {
    websiteUrl: "https://amanshah98.github.io/Kundan-ChandaWeddingCard/",
    ogImage: "./kundan-weds-chanda-share.png",
    whatsappMessageHi: `🌺 ॥ श्री गणेशाय नमः ॥ 🌺

💐 शुभ विवाह निमंत्रण 💐

कुन्दन कुंज संग चंदा

आप सपरिवार हमारे पावन विवाह समारोह में सादर आमंत्रित हैं।

📅 शनिवार, 05 दिसंबर 2026
🙏 सत्यनारायण पूजन
🌼 हल्दी — दोपहर 12 बजे से शाम 4 बजे तक
🌿 मेहंदी
🪔 मटकोर — शाम 6 बजे से रात 8 बजे तक

📅 रविवार, 06 दिसंबर 2026
🚘 बारात — शाम 5 बजे कुन्दन निवास, बनमनखी में एकत्रित हों।
💍 शुभ विवाह — रात 8 बजे, वधू निवास, बेलौरी, पूर्णियाँ।

📅 सोमवार, 07 दिसंबर 2026
🍽️ बहू भोज — शाम 6 बजे से कुन्दन निवास पर।

सभी बारातियों के लिए कार की व्यवस्था की गई है।

विवाह की संपूर्ण जानकारी एवं स्थान देखने के लिए नीचे दिए गए लिंक पर क्लिक करें:
{URL}

आपकी उपस्थिति एवं आशीर्वाद हमारे लिए अनमोल है।

सादर,
श्रीमती दया देवी
श्री चन्द्रेश्वरी महलदार
एवं समस्त महलदार परिवार।`,
    whatsappMessageEn: `💐 Shubh Vivah Invitation 💐

With immense joy, we invite you to celebrate the royal wedding of Kundan Kunj & Kumari Chanda.

🌼 Haldi & Matkor — Saturday, 5 December 2026
🚘 Royal Baraat — Sunday, 6 December 2026 (Assembly 5 PM at Kundan Niwas, Banmankhi)
💍 Shubh Vivah — Sunday, 6 December 2026 (8 PM onwards at Bride's Residence, Belauri, Purnea)
🌸 Bahu Bhoj — Monday, 7 December 2026 (6 PM onwards at Kundan Niwas)

Car transportation has been arranged for all Baraatis from Kundan Niwas to the wedding venue.

View complete event itinerary, Baraat route & Google Maps locations:
{URL}

With love & warm regards,
Smt. Daya Devi & Shri Chandreshwari Mahaldar
And Samast Mahaldar Family.`,
  },
};
