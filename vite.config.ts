import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import { malProfileApiMiddleware } from './vite/mal-profile-api.js'
import { spotifyPlaylistApiMiddleware } from './vite/spotify-playlist-api.js'

// https://vite.dev/config/ — pure dark & light theme reload
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const malOptions = {
    malClientId: env.MAL_CLIENT_ID || undefined,
    malWarmUsername: env.MAL_USERNAME || 'notreza',
  }
  const spotifyOptions = {
    spotifyClientId: env.SPOTIFY_CLIENT_ID || undefined,
    spotifyClientSecret: env.SPOTIFY_CLIENT_SECRET || undefined,
  }

  return {
  plugins: [
    react(),
    {
      name: 'mal-profile-api',
      configureServer(server) {
        server.middlewares.use(malProfileApiMiddleware(malOptions))
        server.middlewares.use(spotifyPlaylistApiMiddleware(spotifyOptions))
      },
      configurePreviewServer(server) {
        server.middlewares.use(malProfileApiMiddleware(malOptions))
        server.middlewares.use(spotifyPlaylistApiMiddleware(spotifyOptions))
      },
    },
  ],
  server: {
    host: '127.0.0.1',
    port: 5175,
    strictPort: true,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('framer-motion')) return 'motion'
          if (
            id.includes('node_modules/react/') ||
            id.includes('node_modules/react-dom/') ||
            id.includes('node_modules/react-router-dom/')
          ) {
            return 'vendor'
          }
        },
      },
    },
  },
  }
})
