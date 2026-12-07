import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// The deploy workflow passes GitHub Pages' detected origin, which is http:// whenever "Enforce HTTPS"
// is off for the custom domain (it can't be turned on while Cloudflare proxies the domain). The site is
// only served over HTTPS, so upgrade the scheme; otherwise canonicals, sitemap, robots.txt, OG tags and
// JSON-LD all point at http:// URLs that redirect.
const site = new URL(process.env.SITE_URL || 'https://mapchallengegallery.squidmaps.io');
if (site.protocol === 'http:' && !['localhost', '127.0.0.1', '[::1]'].includes(site.hostname)) site.protocol = 'https:';

export default defineConfig({
  site: site.href.replace(/\/$/, ''),
  base: process.env.BASE_PATH || '/',
  integrations: [react()],
  vite: { plugins: [tailwindcss()] },
});
