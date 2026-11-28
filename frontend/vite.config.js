import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
  plugins: [vue()],
  resolve: {
    // lets us write '@/stores/students' instead of '../../stores/students'
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  server: {
    // for `npm run dev`: send /api requests to the Express server
    proxy: { '/api': 'http://localhost:3000' },
  },
});
