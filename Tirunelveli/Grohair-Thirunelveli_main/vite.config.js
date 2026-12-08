import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { copyFileSync } from 'fs'

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'copy-htaccess',
      closeBundle() {
        copyFileSync('public/.htaccess', 'dist/.htaccess')
      },
    },
  ],
  base: '/',
})
