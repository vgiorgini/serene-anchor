import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: './', // Ensures relative paths work for static hosting
  build: {
    outDir: 'dist',
  },
  define: {
    'process.env': process.env
  }
});