import { defineConfig } from 'astro/config';
import svelte from '@astrojs/svelte';

export default defineConfig({
  output: 'static',
  base: process.env.HUB_BASE_PATH || '/',
  trailingSlash: 'always',
  integrations: [svelte()],
});
