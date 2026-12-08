import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // email.php lives only on the live Hostinger server (not in this repo),
    // so local dev proxies /api/* straight to production. Local test
    // submissions send real emails and write real rows to the Google Sheet.
    proxy: {
      '/api': {
        target: 'https://adgrohairgloskinnellore.com',
        changeOrigin: true,
      },
    },
  },
})
