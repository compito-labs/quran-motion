import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// base './' keeps assets working on GitHub Pages sub-paths and in Capacitor.
export default defineConfig({ base: './', plugins: [react()], test: { environment: 'node' } });
