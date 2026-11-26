import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 7921,
    host: '0.0.0.0',
    allowedHosts: ['rof.cyberpunk.co.in', '.cyberpunk.co.in'],
  },
  preview: {
    port: 7921,
    host: '0.0.0.0',
    allowedHosts: ['rof.cyberpunk.co.in', '.cyberpunk.co.in'],
  },
});
