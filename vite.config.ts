import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { malProfileApiMiddleware } from './vite/mal-profile-api.js'

// https://vite.dev/config/ — pure dark & light theme reload
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'mal-profile-api',
      configureServer(server) {
        server.middlewares.use(malProfileApiMiddleware())
      },
      configurePreviewServer(server) {
        server.middlewares.use(malProfileApiMiddleware())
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
})
