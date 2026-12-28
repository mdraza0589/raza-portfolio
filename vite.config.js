import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Mohammad Raza Portfolio',
        short_name: 'Raza',
        description: 'Full Stack Website and Mobile Application Developer Portfolio',
        theme_color: '#101820',
        background_color: '#101820',
        display: 'standalone',
        start_url: '/',
        icons: [
          { src: '/faviIcon.png', sizes: '192x192', type: 'image/png' },
          { src: '/faviIcon.png', sizes: '512x512', type: 'image/png' }
        ]
      }
    })
  ],
  server: {
    host: true,
    port: 5173,
  },
  preview: {
    host: true,
    port: 4173,
  },
  optimizeDeps: {
    include: [
      'react-icons',
      'react-icons/fa',
      'react-icons/si',
      'react-icons/io5'
    ]
  }
});
