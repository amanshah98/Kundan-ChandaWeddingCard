/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        maroon: {
          DEFAULT: '#741B30',
          50: '#FDF2F4',
          100: '#FCE7EB',
          200: '#F7C5CF',
          300: '#EFA3B3',
          400: '#DF607D',
          500: '#C72A4E',
          600: '#A31F3E',
          700: '#741B30',
          800: '#521423',
          900: '#35131B', // Dark Burgundy
        },
        gold: {
          light: '#F5E6BE',
          DEFAULT: '#C5A059', // Antique Gold
          dark: '#9A7836',
          deep: '#735824',
          accent: '#E6C687',
          shimmer: '#FFE8A3',
        },
        ivory: {
          DEFAULT: '#FFF8E7', // Warm Ivory
          50: '#FFFEFA',
          100: '#FFFDF6',
          200: '#FFF8E7',
          300: '#F8EED1',
          400: '#EBDCB4',
        },
        emerald: {
          DEFAULT: '#173E32', // Deep Emerald
          dark: '#0F2B23',
          light: '#235D4B',
          accent: '#348B70',
        },
        rose: {
          soft: '#E8C4BC', // Soft Rose
          light: '#F4DFDA',
          blush: '#FBEFED',
        },
        turmeric: {
          DEFAULT: '#F59E0B',
          light: '#FDE68A',
          deep: '#D97706',
          marigold: '#F97316',
        }
      },
      fontFamily: {
        heading: ['"Cormorant Garamond"', 'serif'],
        couple: ['"Playfair Display"', 'serif'],
        body: ['"Poppins"', 'sans-serif'],
        hindi: ['"Noto Serif Devanagari"', 'serif'],
        script: ['"Great Vibes"', 'cursive'],
      },
      boxShadow: {
        'royal': '0 10px 35px -5px rgba(116, 27, 48, 0.15), 0 8px 10px -6px rgba(197, 160, 89, 0.2)',
        'royal-gold': '0 8px 30px -4px rgba(197, 160, 89, 0.35)',
        'card': '0 15px 35px rgba(53, 19, 27, 0.08), 0 5px 15px rgba(197, 160, 89, 0.12)',
        'glow': '0 0 25px rgba(197, 160, 89, 0.45)',
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #F5E6BE 0%, #C5A059 50%, #9A7836 100%)',
        'royal-maroon': 'linear-gradient(145deg, #741B30 0%, #521423 50%, #35131B 100%)',
        'ivory-card': 'linear-gradient(180deg, #FFFFFF 0%, #FFFDF6 50%, #FFF8E7 100%)',
      },
      animation: {
        'shimmer': 'shimmer 2.5s infinite linear',
        'float': 'float 4s ease-in-out infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 20s linear infinite',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
    },
  },
  plugins: [],
};
