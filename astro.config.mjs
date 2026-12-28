import cloudflare from '@astrojs/cloudflare';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

const SERVER_PORT = 8888;
const DEFAULT_SITE_URL = 'https://cunctae.com';

// Per-deployment canonical URL (sitemap, canonical tags). Falls back to prod.
const SITE_URL = process.env.SITE_URL ?? DEFAULT_SITE_URL;

/**
 * This are the current configurations for the project
 * More info: https://astro.build/config
 */
export default defineConfig({
	site: SITE_URL,
	adapter: cloudflare(),
	// keep whitespace between inline elements (Astro 7 defaults to JSX rules)
	compressHTML: true,
	server: {
		port: SERVER_PORT,
		host: true,
	},
	prefetch: {
		prefetchAll: true,
	},
	integrations: [mdx(), sitemap()],
	markdown: {
		shikiConfig: {
			theme: 'red',
		},
	},
});
