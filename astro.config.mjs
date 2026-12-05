// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';

// Pages are built statically. Only /preview/* runs on request (it opts out with `prerender = false`).
// https://astro.build/config
export default defineConfig({
  adapter: vercel(),
});
