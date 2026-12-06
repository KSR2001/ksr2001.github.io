import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://ksr2001.github.io',
  output: 'static',
  server: { host: '127.0.0.1', port: 4321 },
  devToolbar: { enabled: false },
  vite: { server: { strictPort: true }, preview: { strictPort: true } },
});
