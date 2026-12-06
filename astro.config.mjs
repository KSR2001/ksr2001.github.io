import { defineConfig } from 'astro/config';
import { validateProjectThumbnails } from './src/data/validate-project-thumbnails.mjs';

export default defineConfig({
  site: 'https://ksr2001.github.io',
  output: 'static',
  integrations: [{
    name: 'project-thumbnails',
    hooks: { 'astro:config:done': ({ config }) => validateProjectThumbnails(config.publicDir) },
  }],
  server: { host: '127.0.0.1', port: 4321 },
  devToolbar: { enabled: false },
  vite: { server: { strictPort: true }, preview: { strictPort: true } },
});
