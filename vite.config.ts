import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // Native fs events aren't firing reliably for this folder on macOS
    watch: { usePolling: true, interval: 200 },
  },
});
