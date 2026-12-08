import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
// `vite build --mode hostinger` serves from /skin-clinic/; default stays GitHub Pages.
export default defineConfig(({ mode }) => ({
  plugins: [
    tailwindcss(),
    react()
  ],
  base: mode === 'hostinger' ? '/skin-clinic/' : '/Grohair-Mogappair-Skin/',
  build: {
    outDir: mode === 'hostinger' ? 'skin-clinic' : 'dist'
  }
}))
