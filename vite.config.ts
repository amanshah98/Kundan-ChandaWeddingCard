import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Exact repository base for GitHub Pages
  base: '/Kundan-ChandaWeddingCard/',
  server: {
    port: 3000,
    open: true,
  },
});
