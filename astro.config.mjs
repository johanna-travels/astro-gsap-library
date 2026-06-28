// @ts-check
import { defineConfig } from 'astro/config';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  site: 'https://johanna-travels.github.io',
  base: '/astro-gsap-library',
  server: {
    host: '127.0.0.1',
    port: 4321,
    strictPort: true,
  },
  preview: {
    host: '127.0.0.1',
    port: 4321,
    strictPort: true,
  },
  vite: {
    resolve: {
      alias: {
        '@library': root,
      },
    },
  },
});
