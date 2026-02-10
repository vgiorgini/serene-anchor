import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: 'dist',
  },
  define: {
    // This tells the app: "When you see process.env.API_KEY, replace it with the real key from Netlify"
    'process.env.API_KEY': JSON.stringify(process.env.API_KEY),
    // This stops the "process is not defined" crash
    'process.env': {} 
  }
});
