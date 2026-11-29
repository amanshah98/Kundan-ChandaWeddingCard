# Kundan Weds Chanda — Royal Wedding Invitation Website 👑💍

A production-ready, royal Indian digital wedding invitation website crafted for **Kundan & Chanda**. Designed for sharing via WhatsApp, mobile devices, tablets, and desktops, presenting a luxurious digital wedding experience inspired by royal Indian palaces, Mughal arches, traditional wedding invitation cards, and Bihari wedding heritage.

---

## 🌟 Key Highlights & Features

1. **Royal Envelope & Palace Opening Experience**
   - Elegant royal maroon invitation envelope / palace opening with golden ornamental borders and corners.
   - Traditional wax seal featuring a golden **"K & C"** monogram.
   - "Open Invitation" button with celebratory rose and marigold flower-petal confetti.
   - Instant "Skip" option and respect for reduced-motion accessibility preferences.

2. **Full-Width Hero Section & Live Countdown**
   - Auspicious invocation: `॥ श्री गणेशाय नमः ॥`
   - Playfair Display typography for couple names: **Kundan & Chanda** (`कुंदन संग चंदा`).
   - "Two Hearts, One Beautiful Beginning"
   - Real-time countdown timer in **Indian Standard Time (IST, Asia/Kolkata)** targeting Sunday, 6 December 2026.
   - Dynamic celebration state: Shows celebratory congratulatory message once the date arrives.

3. **Traditional Royal Invitation Card (स्नेह निमंत्रण)**
   - Authentic Hindi & English wedding invitation text with traditional golden frames, lotus dividers, auspicious Kalash, and Diya motifs:
     > *“ईश्वर की असीम कृपा एवं परिवार के आशीर्वाद से हमारे जीवन के इस शुभ अवसर पर आपकी स्नेहमयी उपस्थिति सादर प्रार्थनीय है।”*
     > *“आपकी उपस्थिति ही हमारा सबसे बड़ा उपहार है।”*

4. **Celebration Schedule (3 Distinct Events)**
   - **Event 1: Haldi & Matkor (हल्दी एवं मटकोर)** — Saturday, 5 December 2026 (Turmeric yellow, marigold, earthen pot rituals).
   - **Event 2: Wedding Ceremony (शुभ विवाह)** — Sunday, 6 December 2026 (Royal maroon, antique gold, sacred mandap, Baraat departure info).
   - **Event 3: Bahu Bhoj (बहू भोज)** — Monday, 7 December 2026 (Emerald green, gold, grand feast and family celebration).
   - Each card features date, configurable time, venue, suggested dress code palette, **Add to Calendar**, and **Directions** buttons.

5. **Dedicated Royal Baraat & Car Transportation Section (बारात प्रस्थान)**
   - Visual journey timeline: **Kundan's Home ➜ Car Convoy ➜ Wedding Hall, Purnea**.
   - Important guest message in English & Hindi:
     > *“सभी बारातियों से अनुरोध है कि कुंदन के घर पर एकत्रित हों। सभी बारातियों के लिए विवाह स्थल तक जाने हेतु कार की व्यवस्था की गई है।”*
   - Details for reporting time, departure time, pickup location, destination, coordinator phone/WhatsApp, and driving route.
   - Unconfigured items display *“Details will be updated soon”* without breaking the layout.

6. **Google Maps & Venue Cards**
   - Individual venue cards for:
     1. Kundan's Home (Baraat Assembly & Pickup)
     2. Wedding Hall, Purnea, Bihar
     3. Haldi & Matkor Venue
     4. Bahu Bhoj Venue
   - Features: Complete address, landmark, Google Maps directions, one-tap address copy with visual toast, and WhatsApp location share.
   - Dedicated direct driving route button from Kundan's home to the wedding hall.

7. **Suggested Dress Code Inspiration**
   - Haldi & Matkor: Yellow, White, Marigold Orange, Light Green.
   - Wedding: Royal Maroon, Antique Gold, Deep Red, Deep Emerald.
   - Bahu Bhoj: Pastel Pink, Warm Ivory, Emerald Green, Soft Gold.
   - Includes Indian outfit inspirations for both gentlemen and ladies.

8. **Photo Gallery ("Beautiful Moments")**
   - Responsive masonry grid with fullscreen lightbox viewer, next/previous buttons, image captions, and touch-friendly controls.

9. **Celebratory Wedding Music Player**
   - Floating audio toggle with animated royal soundwave equalizer bars.
   - Music is off by default and starts only on explicit guest interaction.
   - Includes a built-in classical Indian Shehnai / Flute melodic synthesizer that works out of the box, with support for hosting an external MP3 track.

10. **WhatsApp Sharing & Downloadable QR Code**
    - Native Web Share API + WhatsApp direct share fallback.
    - Pre-crafted wedding message with event highlights.
    - Built-in QR code generator allowing guests and hosts to download an invitation QR code image.
    - Complete Open Graph and Twitter card metadata in `index.html` with a 1200 × 630 px social banner (`public/kundan-weds-chanda-share.png`).

11. **Add to Calendar Integration**
    - Supports Google Calendar, Apple Calendar (iOS/Mac), Outlook, and downloadable `.ics` calendar files.
    - Configured for Asia/Kolkata timezone with all-day and timed event support.

12. **Mobile-First Bottom Navigation & Desktop Sticky Header**
    - Fixed bottom navigation bar with iPhone safe-area padding (`env(safe-area-inset-bottom)`) and minimum 44px touch targets.
    - Active section highlighting for Invitation, Events, Baraat, Venue, and Gallery.
    - Desktop sticky header with couple monogram and action shortcuts.

---

## 🛠️ Technology Stack

- **Framework**: React 18 + Vite + TypeScript
- **Styling**: Tailwind CSS + Custom Royal Indian theme
- **Icons**: Lucide React
- **Celebration Effects**: Canvas Confetti
- **QR Code**: QRCode generator
- **Typography**: Cormorant Garamond, Playfair Display, Noto Serif Devanagari, Poppins, Great Vibes

---

## 📁 Project Architecture

```
Kundan&ChandaWeddingCard/
├── public/
│   ├── favicon.svg                  # Royal couple monogram favicon
│   ├── kundan-weds-chanda-share.png # 1200x630 WhatsApp social preview banner
│   └── kundan-weds-chanda-share.svg # Scalable SVG vector banner
├── src/
│   ├── components/
│   │   ├── common/
│   │   │   └── RoyalMotifs.tsx      # Ganesha motif, dividers, corners, kalash, diya, monogram
│   │   ├── opening/
│   │   │   └── RoyalInvitationOpening.tsx # Royal envelope opening & confetti
│   │   ├── hero/
│   │   │   ├── WeddingHero.tsx      # Hero section
│   │   │   └── WeddingCountdown.tsx # Real-time IST countdown timer
│   │   ├── invitation/
│   │   │   └── InvitationMessage.tsx # Traditional Hindi & English invitation card
│   │   ├── events/
│   │   │   ├── EventSchedule.tsx    # 3-day wedding schedule
│   │   │   └── EventCard.tsx        # Event details, dress code & calendar
│   │   ├── baraat/
│   │   │   └── BaraatJourney.tsx    # Dedicated Baraat procession & car travel
│   │   ├── venue/
│   │   │   ├── GoogleMapsSection.tsx # Locations section & route directions
│   │   │   └── VenueCard.tsx        # Individual location cards & copy address
│   │   ├── dresscode/
│   │   │   └── DressCodeSection.tsx # Ethnic attire inspiration & color swatches
│   │   ├── gallery/
│   │   │   └── PhotoGallery.tsx     # Lightbox photo gallery
│   │   ├── family/
│   │   │   └── FamilyContact.tsx    # Family elders, blessings & coordinators
│   │   ├── navigation/
│   │   │   ├── DesktopNavigation.tsx # Desktop sticky top bar
│   │   │   └── MobileBottomNavigation.tsx # Mobile fixed bottom nav
│   │   ├── music/
│   │   │   └── MusicToggle.tsx      # Floating Shehnai music player & equalizer
│   │   ├── calendar/
│   │   │   └── CalendarModal.tsx    # Google, Apple, Outlook & ICS modal
│   │   ├── sharing/
│   │   │   └── WhatsAppShareModal.tsx # WhatsApp share, link copy & QR code
│   │   └── footer/
│   │       └── WeddingFooter.tsx    # Auspicious closing, hashtags & links
│   ├── config/
│   │   └── weddingConfig.ts         # ⭐ CENTRALIZED WEDDING CONFIGURATION
│   ├── hooks/
│   │   └── useCountdown.ts          # IST Countdown timer logic
│   ├── types/
│   │   └── wedding.ts               # Strongly-typed configuration interfaces
│   ├── utils/
│   │   └── calendar.ts              # ICS file & Google Calendar URL generator
│   ├── App.tsx                      # Root component orchestrating all sections
│   ├── index.css                    # Tailwind CSS & Royal design utilities
│   └── main.tsx                     # React entry point
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

---

## ⚙️ How to Update Wedding Details

All wedding details are centralized in a single file:
👉 **`src/config/weddingConfig.ts`**

You do **not** need to touch individual components. Simply edit `weddingConfig.ts`:

### 1. Updating Event Timings & Muhurat
```typescript
events: [
  {
    id: "haldi-matkor",
    time: "10:00 AM onwards", // Set your confirmed timing here
    // ...
  },
  {
    id: "shubh-vivah",
    time: "7:00 PM onwards (Vivah Muhurat)",
    // ...
  }
]
```

### 2. Updating Venues & Google Maps Links
```typescript
venues: [
  {
    id: "venue-wedding-hall",
    name: "Rajwada Palace Banquet, Purnea",
    address: "Line Bazar, Purnea, Bihar 854301",
    googleMapsUrl: "https://maps.app.goo.gl/YourVerifiedLink",
    embedMapUrl: "https://www.google.com/maps/embed?pb=...",
    directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=...",
    // ...
  }
]
```

### 3. Updating Baraat & Transportation Details
```typescript
baraat: {
  reportingTime: "4:30 PM",
  departureTime: "5:30 PM Sharp",
  pickupAddress: "Kundan's Home, Near City Hospital, Purnea",
  destinationAddress: "Rajwada Palace, Purnea",
  coordinator: {
    name: "Shri Rajesh Kumar",
    phone: "+91 98765 43210",
    whatsapp: "+91 98765 43210"
  },
  routeMapUrl: "https://www.google.com/maps/dir/HomeLocation/HallLocation"
}
```

### 4. Replacing Photographs
Place your photos in `public/images/` or use secure HTTPS URLs, then update `gallery` in `weddingConfig.ts`:
```typescript
gallery: [
  {
    id: "moment-1",
    url: "/images/couple-photo-1.jpg",
    title: "Our Engagement Blessing",
    caption: "A joyful moment celebrating our bond.",
    category: "couple"
  }
]
```

### 5. Adding Background Music
Place an MP3 audio file in `public/audio/shehnai.mp3` and update:
```typescript
music: {
  title: "Mangal Vadya (Shehnai & Flute)",
  artist: "Traditional Indian Wedding Instrumental",
  audioUrl: "./audio/shehnai.mp3"
}
```

---

## 🚀 Local Development & Build

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

### 3. Production Build
```bash
npm run build
```
The optimized static build will be generated in `dist/`.

---

## 🌐 Deployment Instructions

### A. Deploy to GitHub Pages

1. Push your code to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial royal wedding invitation commit"
   git remote add origin https://github.com/<username>/<repo-name>.git
   git push -u origin main
   ```
2. In `vite.config.ts`, `base: './'` is already configured for relative paths, ensuring assets load properly on GitHub Pages sub-paths (`https://<username>.github.io/<repo-name>/`).
3. In GitHub repository settings:
   - Navigate to **Settings** ➜ **Pages**.
   - Under **Build and deployment**, select **GitHub Actions** (or deploy the `dist` branch via `gh-pages`).

### B. Deploy to Vercel

1. Push to GitHub, GitLab, or Bitbucket.
2. Sign in to [Vercel](https://vercel.com) and click **Add New Project**.
3. Select your repository. Vercel automatically detects Vite:
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Click **Deploy**.

### C. Deploy to Netlify

1. Drag-and-drop the `dist/` folder directly onto [Netlify Drop](https://app.netlify.com/drop), or:
2. Connect your Git repository to Netlify with:
   - Build Command: `npm run build`
   - Publish directory: `dist`

---

## 📱 WhatsApp Sharing Preview

When sharing the website link on WhatsApp, the invitation displays an attractive link preview:
- **Title**: `Kundan Weds Chanda — Royal Wedding Invitation`
- **Description**: `💐 शुभ विवाह निमंत्रण 💐 With immense joy, we invite you to celebrate the wedding of Kundan & Chanda on 6 December 2026 in Purnea, Bihar.`
- **Preview Image**: 1200 × 630 px royal maroon & gold invitation card banner (`./kundan-weds-chanda-share.png`).

---

## 🌺 Auspicious Greetings

> *“मंगलम भगवान विष्णुः, मंगलम गरुड़ध्वजः। मंगलम पुण्डरीकाक्षः, मंगलाय तनो हरिः॥”*
>
> With warm regards,  
> **Kundan & Chanda and their families**
