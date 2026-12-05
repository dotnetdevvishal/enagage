import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' makes every asset path relative, so the build works on Vercel,
// on a GitHub Pages project URL (user.github.io/repo/) and on any static host.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    target: 'es2019',
    chunkSizeWarningLimit: 700,
  },
});
