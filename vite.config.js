import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { travelStoriesPlugin } from './server/travelStoriesPlugin.js';

export default defineConfig({
  plugins: [react(), tailwindcss(), travelStoriesPlugin()],
});

