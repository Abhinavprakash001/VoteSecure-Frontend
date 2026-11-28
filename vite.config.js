
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  server: {
    // Proxy API calls during local dev so CORS is never an issue.
    // The browser talks to localhost:5173 and Vite forwards to the backend.
    proxy: {
      '/user': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      },
      '/candidate': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      },
    },
  },
})
