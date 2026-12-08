import { defineConfig } from 'astro/config';
import pdfjsAssets from './src/data/pdfjs-assets.mjs';
import { validateProjectThumbnails } from './src/data/validate-project-thumbnails.mjs';

export default defineConfig({
  site: 'https://ksr2001.github.io',
  output: 'static',
  integrations: [pdfjsAssets(), {
    name: 'project-thumbnails',
    hooks: { 'astro:config:done': ({ config }) => validateProjectThumbnails(config.publicDir) },
  }],
  server: { host: '127.0.0.1', port: 4321 },
  devToolbar: { enabled: false },
  vite: {
    server: {
      strictPort: true,
      watch: { ignored: ['**/.local/**'] },
      fs: {
        deny: ['.env', '.env.*', '*.{crt,pem,key,p12,pfx,cer,der}', '.npmrc', '.yarnrc.yml', '**/.git/**', '**/.local/**'],
      },
    },
    preview: { strictPort: true },
  },
});
