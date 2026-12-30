import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  site: 'https://www.recocoind.com.mx',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
