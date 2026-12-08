import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

// Relative base so the build works on GitHub Pages (/repo-name/) and on any other path (e.g. /skin/).
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        thankyou: fileURLToPath(new URL('./thankyou/index.html', import.meta.url)),
      },
    },
  },
});
