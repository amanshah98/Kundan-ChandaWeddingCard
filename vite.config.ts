import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'strip-gh-pages-redirect-for-dist',
      transformIndexHtml(html) {
        return html.replace(/<script id="gh-pages-root-redirect">[\s\S]*?<\/script>\s*/, '');
      },
    },
  ],
  // On Vercel serve at root '/', on GitHub Pages/local use relative './'
  base: process.env.VERCEL ? '/' : './',
  server: {
    port: 3000,
    open: true,
  },
});

