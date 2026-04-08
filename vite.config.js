import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  base: '/expt8/',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'React Performance Demo',
        short_name: 'PerfDemo',
        description: 'React performance optimization techniques',
        theme_color: '#4f46e5',
        background_color: '#f0f2f5',
        display: 'standalone',
        icons: [
          { src: '/expt8/vite.svg', sizes: '192x192', type: 'image/svg+xml' },
          { src: '/expt8/vite.svg', sizes: '512x512', type: 'image/svg+xml' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg}'],
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/jsonplaceholder\.typicode\.com\/.*/i,
            handler: 'NetworkFirst',
            options: { cacheName: 'api-cache', expiration: { maxEntries: 20 } },
          },
        ],
      },
    }),
  ],
})