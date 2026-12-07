import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Default build is for https://adgrohairperambur.com/skin/ (GitHub Pages overrides base via build:gh)
  base: '/skin/',
  plugins: [react()],
})
