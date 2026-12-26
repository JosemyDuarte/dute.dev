import adapter from '@sveltejs/adapter-cloudflare';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vitest/config';

export default defineConfig({
	plugins: [
		sveltekit({
			// Version 8 is the last one that supports Cloudflare Pages, where this site is deployed
			adapter: adapter()
		})
	],

	test: {
		include: ['src/**/*.{test,spec}.{js,ts}']
	}
});
