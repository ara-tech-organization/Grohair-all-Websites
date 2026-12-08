import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/skin/',
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        thankYou: resolve(import.meta.dirname, 'thank-you.html'),
        privacyPolicy: resolve(import.meta.dirname, 'privacy-policy.html'),
      },
    },
  },
})
