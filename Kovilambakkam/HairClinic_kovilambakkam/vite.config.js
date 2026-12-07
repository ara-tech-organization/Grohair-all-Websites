import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Plugin to inject preload for LCP hero image
function preloadHeroImage() {
  return {
    name: 'preload-hero-image',
    transformIndexHtml(html, { bundle }) {
      if (!bundle) return html
      const heroAsset = Object.keys(bundle).find(
        (key) => key.includes('background') && key.endsWith('.webp')
      )
      if (heroAsset) {
        return html.replace(
          '</head>',
          `<link rel="preload" href="/hairClinic/${heroAsset}" as="image" type="image/webp" fetchpriority="high" />\n</head>`
        )
      }
      return html
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), preloadHeroImage()],
  base: '/hairClinic/',
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) return 'vendor'
        },
      },
    },
    cssMinify: true,
    minify: 'esbuild',
    assetsInlineLimit: 4096,
    target: 'es2020',
  },
})
