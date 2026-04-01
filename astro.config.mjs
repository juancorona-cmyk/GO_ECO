import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import AstroPWA from '@vite-pwa/astro';
<<<<<<< HEAD
import vercel from '@astrojs/vercel/serverless';

export default defineConfig({
  site: 'https://grupo-ortiz.com',

  output: 'server',
  adapter: vercel({
    // Pasar headers CSP directamente al adapter también,
    // para que no los sobrescriba en rutas serverless
    isr: false,
  }),
=======
import node from '@astrojs/node';
import basicSsl from '@vitejs/plugin-basic-ssl';

export default defineConfig({
  site: 'https://example.com',

  // ✅ Server Rendered
  output: 'server',
  adapter: node({ mode: 'standalone' }),  // ← el servidor real
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc

  server: {
    host: true,
    port: 4321
  },

  integrations: [
    react(),
    mdx(),
    sitemap(),
    AstroPWA({
      registerType: 'autoUpdate',
<<<<<<< HEAD
      devOptions: {
        enabled: false
      },
      manifest: {
        name: 'GO - Grupo Ortiz',
=======
      manifest: {
        name: 'GO',
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
        short_name: 'GO',
        description: 'UI GO',
        theme_color: '#ffffff',
        background_color: '#ffffff',
        display: 'standalone',
        orientation: 'portrait',
        start_url: '/',
<<<<<<< HEAD
        scope: '/',
        icons: [
          { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' },
          { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
=======
        icons: [
          { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' }
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
        ]
      },
      workbox: {
        maximumFileSizeToCacheInBytes: 45000000,
<<<<<<< HEAD
        globPatterns: ['**/*.{js,css,html,ico,png,svg,webp}'],
        navigateFallback: null,
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/grupo-ortiz\.com\/.*/i,
            handler: 'NetworkFirst',
            options: {
              cacheName: 'pages-cache',
              expiration: { maxEntries: 50, maxAgeSeconds: 86400 }
            }
          }
        ]
=======
        globPatterns: ['**/*.{js,css,html,ico,png,svg,webp}']
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
      }
    })
  ],

<<<<<<< HEAD
vite: {
  envPrefix: ['TURSO_', 'JWT_', 'OPENAI_', 'NOTIFY_'],
  ssr: {
    noExternal: ['three', 'cesium']
  },
    define: {
      CESIUM_BASE_URL: JSON.stringify('/cesium')
    },
    // Permite que Vite no bloquee recursos externos en build
    server: {
      headers: {
        'Content-Security-Policy': [
          "default-src 'self'",
          "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://cdnjs.cloudflare.com https://cdn.jsdelivr.net https://www.googletagmanager.com https://t.contentsquare.net https://www.google-analytics.com",
          "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://cdn.jsdelivr.net",
          "font-src 'self' data: https://fonts.gstatic.com https://cdn.jsdelivr.net",
          "img-src 'self' data: https:",
          "connect-src 'self' https://www.google-analytics.com https://analytics.google.com https://t.contentsquare.net",
          "frame-src 'self' https://my.matterport.com",
          "media-src 'self' blob:",
          "worker-src 'self' blob:"
        ].join('; ')
      }
    }
  }
});
=======
  vite: {
    plugins: [
      process.env.NODE_ENV === 'development' && basicSsl()
    ].filter(Boolean),

    server: {
      host: true,
      allowedHosts: 'all',
      strictPort: true
    },

    define: {
      CESIUM_BASE_URL: JSON.stringify('/cesium')
    }
  }
});
>>>>>>> 60fbf85cc13a520b07e5c4b095387f3f26b713dc
