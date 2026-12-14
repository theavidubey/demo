import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // GitHub Pages publishes this repository under /demo/.
  // Local development continues to use the root path.
  base: process.env.GITHUB_ACTIONS === 'true' ? '/demo/' : '/',
});
