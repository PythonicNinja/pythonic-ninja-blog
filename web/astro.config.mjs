import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://pythonic.ninja',
  output: 'static',
  vite: {
    // Prepare Mermaid's lazy diagram chunks before the first article loads.
    optimizeDeps: { include: ['mermaid'] }
  }
});
