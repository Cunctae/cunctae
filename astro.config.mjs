import cloudflare from '@astrojs/cloudflare';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

const SERVER_PORT = 8888;
const PROD_URL = 'https://cunctae.com';

/**
 * This are the current configurations for the project
 * More info: https://astro.build/config
 */
export default defineConfig({
	site: PROD_URL,
	adapter: cloudflare(),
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
