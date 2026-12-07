import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' so the build also works inside Capacitor (Android/iOS) and from any folder.
export default defineConfig({ plugins: [react()], base: './' });
