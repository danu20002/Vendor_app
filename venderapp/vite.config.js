import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const destHost = process.env.VITE_DEST_HOST || 'http://localhost:4000'
  return {
    plugins: [react()],
    server: {
      proxy: {
        // proxy any /api requests to the destination mock or configured host
        '/api': {
          target: destHost,
          changeOrigin: true,
          secure: false,
          rewrite: (path) => path.replace(/^\/api/, '/api'),
        },
      },
    },
  }
})
