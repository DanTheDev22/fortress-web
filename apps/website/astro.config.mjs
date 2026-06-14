import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

export default defineConfig({
  integrations: [react()],
  build: {
    inlineStylesheets: 'auto', // small CSS inlined, large files external
  },
  vite: {
    build: {
      cssMinify: true,
      minify: 'esbuild',
    }
  }
});