import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

// base './' so the build also works inside Capacitor (Android/iOS) and from any folder.
// Two pages: the app (index.html) and the admin panel (admin.html, web only).
export default defineConfig({
  plugins: [react()],
  base: './',
  build: { rollupOptions: { input: { main: resolve(__dirname, 'index.html'), admin: resolve(__dirname, 'admin.html') } } },
});
